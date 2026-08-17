import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import Breadcrumb from '../components/Breadcrumb.jsx';

// Captive Production 1100MT: Multi Log Heater Input + Press Operations entry form.
// Reconstructed from the shipped bundle (behavior-preserving).
export default function CaptiveProduction1100mt() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    shift: 'Day Shift',
    operatorName: '',
    captiveSerialNumber: '',
    multiLogEntries: [],
    pressOperations: [],
    backEndWork: { thickness: '1MM', factor: 0.034 },
  });
  const [batchOptions, setBatchOptions] = useState([]);
  const [searchTerms, setSearchTerms] = useState({});
  const [dropdownOpen, setDropdownOpen] = useState({});

  useEffect(() => {
    (async () => {
      await generateSerialNumber();
      initializePressOperations();
      await loadBatchOptions();
      initializeMultiLogEntries();
    })();
  }, []);

  useEffect(() => {
    const handleMouseDown = (e) => {
      if (!e.target.closest('.batch-dropdown-container')) {
        setDropdownOpen({});
      }
    };
    document.addEventListener('mousedown', handleMouseDown);
    return () => {
      document.removeEventListener('mousedown', handleMouseDown);
    };
  }, []);

  const loadBatchOptions = async () => {
    try {
      const quick114 = await window.electronAPI.loadRecordsByCategory('quick-entry-114');
      const full114 = await window.electronAPI.loadRecordsByCategory('full-entry-114');
      const quick127 = await window.electronAPI.loadRecordsByCategory('quick-entry-127');
      const full127 = await window.electronAPI.loadRecordsByCategory('full-entry-127');
      let allRecords = [];
      if (quick114.success && quick114.records) allRecords = [...allRecords, ...quick114.records];
      if (full114.success && full114.records) allRecords = [...allRecords, ...full114.records];
      if (quick127.success && quick127.records) allRecords = [...allRecords, ...quick127.records];
      if (full127.success && full127.records) allRecords = [...allRecords, ...full127.records];
      const options = allRecords.map((rec) => {
        let typeLabel = 'Unknown';
        if (rec.type === 'quick-entry-114') typeLabel = 'Quick Ø114';
        else if (rec.type === 'full-entry-114') typeLabel = 'Full Ø114';
        else if (rec.type === 'quick-entry-127') typeLabel = 'Quick Ø127';
        else if (rec.type === 'full-entry-127') typeLabel = 'Full Ø127';
        return {
          value: rec.batchNumber,
          label: `${rec.batchNumber} (${typeLabel})`,
          type: rec.type,
          timestamp: rec.timestamp,
        };
      });
      options.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
      setBatchOptions(options);
    } catch {}
  };

  const generateSerialNumber = async () => {
    const now = new Date();
    const day = now.getDate().toString().padStart(2, '0');
    const month = (now.getMonth() + 1).toString().padStart(2, '0');
    const year = now.getFullYear().toString().slice(-2);
    try {
      const res = await window.electronAPI.loadRecords();
      let nextSerial = 1;
      if (res.success) {
        const records = res.records;
        const datePart = `${day}/${month}/${year}`;
        const matching = records.filter(
          (rec) =>
            rec.type === 'captive-production-1100mt' &&
            rec.captiveSerialNumber &&
            rec.captiveSerialNumber.includes(datePart),
        );
        let maxSerial = 0;
        matching.forEach((rec) => {
          const match = rec.captiveSerialNumber.match(/Ø1100\/\d{2}\/\d{2}\/\d{2}\/(\d+)$/);
          if (match) {
            const parsed = parseInt(match[1]);
            if (parsed > maxSerial) maxSerial = parsed;
          }
        });
        nextSerial = maxSerial + 1;
      }
      const serial = `Ø1100/${day}/${month}/${year}/${nextSerial}`;
      setFormData((prev) => ({ ...prev, captiveSerialNumber: serial }));
    } catch {
      const fallback = now.getTime().toString().slice(-4);
      const serial = `Ø1100/${day}/${month}/${year}/${fallback}`;
      setFormData((prev) => ({ ...prev, captiveSerialNumber: serial }));
    }
  };

  const initializePressOperations = () => {
    const rows = Array.from({ length: 8 }, (_, index) => ({
      id: index + 1,
      dieNo: '',
      timeIn: '',
      timeOut: '',
      timeTaken: '',
      inputBillet: {
        size: '',
        weightPerPiece: '',
        numberOfPieces: '',
        totalWeight: '',
      },
      outputQuality: {
        lengthPerPiece: '',
        weightPerPiece: '',
        numberOfPieces: '',
        totalWeight: '',
      },
      recovery: '',
    }));
    setFormData((prev) => ({ ...prev, pressOperations: rows }));
  };

  const initializeMultiLogEntries = () => {
    const rows = Array.from({ length: 6 }, (_, index) => ({
      id: index + 1,
      batchNumber: 'Ø1100/DD/MM/Sr',
      weightOfLog: '',
      numberOfLogsUsed: '',
      totalWeight: 0,
    }));
    setFormData((prev) => ({ ...prev, multiLogEntries: rows }));
  };

  const addLogEntry = () => {
    const newEntry = {
      id: Math.max(...formData.multiLogEntries.map((entry) => entry.id)) + 1,
      batchNumber: 'Ø1100/DD/MM/Sr',
      weightOfLog: '',
      numberOfLogsUsed: '',
      totalWeight: 0,
    };
    setFormData((prev) => ({ ...prev, multiLogEntries: [...prev.multiLogEntries, newEntry] }));
    toast.success('New log entry added successfully!');
  };

  const removeLogEntry = (removeIndex) => {
    if (formData.multiLogEntries.length <= 1) {
      toast.warning('At least one log entry is required!');
      return;
    }
    setFormData((prev) => ({
      ...prev,
      multiLogEntries: prev.multiLogEntries.filter((entry, i) => i !== removeIndex),
    }));
    setSearchTerms((prev) => {
      const copy = { ...prev };
      delete copy[removeIndex];
      const remapped = {};
      Object.keys(copy).forEach((key) => {
        const idx = parseInt(key);
        if (idx > removeIndex) remapped[idx - 1] = copy[key];
        else if (idx < removeIndex) remapped[idx] = copy[key];
      });
      return remapped;
    });
    setDropdownOpen((prev) => {
      const copy = { ...prev };
      delete copy[removeIndex];
      const remapped = {};
      Object.keys(copy).forEach((key) => {
        const idx = parseInt(key);
        if (idx > removeIndex) remapped[idx - 1] = copy[key];
        else if (idx < removeIndex) remapped[idx] = copy[key];
      });
      return remapped;
    });
    toast.success('Log entry removed successfully!');
  };

  const addPressOperation = () => {
    const newRow = {
      id: Date.now(),
      dieNo: '',
      timeIn: '',
      timeOut: '',
      timeTaken: '',
      inputBillet: {
        size: '',
        weightPerPiece: '',
        numberOfPieces: '',
        totalWeight: '',
      },
      outputQuality: {
        lengthPerPiece: '',
        weightPerPiece: '',
        numberOfPieces: '',
        totalWeight: '',
      },
      recovery: '',
    };
    setFormData((prev) => ({ ...prev, pressOperations: [...prev.pressOperations, newRow] }));
    toast.success('New press operation row added!');
  };

  const removePressOperation = (removeIndex) => {
    if (formData.pressOperations.length <= 1) {
      toast.warning('At least one press operation is required!');
      return;
    }
    setFormData((prev) => ({
      ...prev,
      pressOperations: prev.pressOperations.filter((op, i) => i !== removeIndex),
    }));
    toast.success('Press operation row removed successfully!');
  };

  const calculateTimeTaken = (timeIn, timeOut) => {
    if (!timeIn || !timeOut) return '';
    const [inHours, inMinutes] = timeIn.split(':').map(Number);
    const [outHours, outMinutes] = timeOut.split(':').map(Number);
    const startTotal = inHours * 60 + inMinutes;
    let diff = outHours * 60 + outMinutes - startTotal;
    if (diff < 0) diff += 24 * 60;
    const hours = Math.floor(diff / 60);
    const minutes = diff % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
  };

  const calculateBilletWeight = (size) => {
    const value = parseFloat(size) || 0;
    return parseFloat((value * 0.027).toFixed(3));
  };

  const calculateRecovery = (inputWeight, outputWeight) => {
    const input = parseFloat(inputWeight) || 0;
    const output = parseFloat(outputWeight) || 0;
    if (input === 0) return '';
    return parseFloat(((output / input) * 100).toFixed(2)).toFixed(2);
  };

  const calculateTotalLogWeight = () => {
    const total = formData.multiLogEntries.reduce(
      (sum, entry) => sum + (parseFloat(entry.totalWeight) || 0),
      0,
    );
    return parseFloat(total.toFixed(2)).toFixed(2);
  };

  const calculatePressTotals = () => {
    const totalInputWeight = formData.pressOperations.reduce(
      (sum, op) => sum + (parseFloat(op.inputBillet.totalWeight) || 0),
      0,
    );
    const totalInputPieces = formData.pressOperations.reduce(
      (sum, op) => sum + (parseFloat(op.inputBillet.numberOfPieces) || 0),
      0,
    );
    const totalOutputWeight = formData.pressOperations.reduce(
      (sum, op) => sum + (parseFloat(op.outputQuality.totalWeight) || 0),
      0,
    );
    const recoveries = formData.pressOperations
      .map((op) => parseFloat(op.recovery) || 0)
      .filter((value) => value > 0);
    const overallRecovery =
      recoveries.length > 0
        ? (recoveries.reduce((sum, value) => sum + value, 0) / recoveries.length).toFixed(2)
        : '0.00';
    return {
      totalInputWeight: totalInputWeight.toFixed(2),
      totalInputPieces,
      totalOutputWeight: totalOutputWeight.toFixed(2),
      overallRecovery,
    };
  };

  const handleGeneralChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleLogEntryChange = (index, field, value) => {
    setFormData((prev) => {
      const entries = [...prev.multiLogEntries];
      entries[index][field] = value;
      if (field === 'weightOfLog' || field === 'numberOfLogsUsed') {
        const weight = parseFloat(entries[index].weightOfLog) || 0;
        const count = parseFloat(entries[index].numberOfLogsUsed) || 0;
        const total = weight * count;
        entries[index].totalWeight = parseFloat(total.toFixed(2));
      }
      return { ...prev, multiLogEntries: entries };
    });
  };

  const handleBatchSearch = (index, value) => {
    setSearchTerms((prev) => ({ ...prev, [index]: value }));
    setDropdownOpen((prev) => ({ ...prev, [index]: true }));
  };

  const selectBatch = async (index, value) => {
    setSearchTerms((prev) => ({ ...prev, [index]: value }));
    setDropdownOpen((prev) => ({ ...prev, [index]: false }));
    handleLogEntryChange(index, 'batchNumber', value);
    await fetchLogWeightForBatch(index, value);
  };

  const fetchLogWeightForBatch = async (index, batchNumber) => {
    try {
      const quick114 = await window.electronAPI.loadRecordsByCategory('quick-entry-114');
      const full114 = await window.electronAPI.loadRecordsByCategory('full-entry-114');
      const quick127 = await window.electronAPI.loadRecordsByCategory('quick-entry-127');
      const full127 = await window.electronAPI.loadRecordsByCategory('full-entry-127');
      let found = null;
      const groups = [
        { result: quick114, category: 'quick-entry-114' },
        { result: full114, category: 'full-entry-114' },
        { result: quick127, category: 'quick-entry-127' },
        { result: full127, category: 'full-entry-127' },
      ];
      for (const { result, category } of groups) {
        if (result.success && result.records) {
          found = result.records.find((rec) => rec.batchNumber === batchNumber);
          if (found) break;
        }
      }
      if (found) {
        let logWeight = 0;
        if (found.totalLogWeight) {
          logWeight = parseFloat(found.totalLogWeight) || 0;
        } else if (found.logLengthFeet && found.logLengthInches && found.numberOfLogs) {
          const feet = parseFloat(found.logLengthFeet) || 0;
          const inches = parseFloat(found.logLengthInches) || 0;
          const numLogs = parseFloat(found.numberOfLogs) || 0;
          logWeight = (feet * 8.4 + inches * 0.7) * numLogs;
        }
        if (logWeight > 0) {
          const rounded = parseFloat(logWeight.toFixed(2));
          handleLogEntryChange(index, 'weightOfLog', rounded);
          toast.success(`Log weight auto-filled: ${rounded.toFixed(2)} kg`);
        } else {
          toast.warning('Log weight not found for this batch number');
        }
      } else {
        toast.warning('Batch number not found in records');
      }
    } catch {
      toast.error('Error fetching log weight for batch number');
    }
  };

  const getFilteredBatches = (index) => {
    const term = searchTerms[index] || '';
    return batchOptions.filter(
      (option) =>
        option.value.toLowerCase().includes(term.toLowerCase()) ||
        option.label.toLowerCase().includes(term.toLowerCase()),
    );
  };

  const handlePressChange = (index, field, value, subField = null) => {
    setFormData((prev) => {
      const operations = [...prev.pressOperations];
      if (subField) {
        operations[index][field][subField] = value;
        if (field === 'inputBillet') {
          if (subField === 'size') {
            const size = parseFloat(value) || 0;
            operations[index].inputBillet.weightPerPiece = calculateBilletWeight(size);
          }
          if (subField === 'weightPerPiece' || subField === 'numberOfPieces') {
            const weightPerPiece = parseFloat(operations[index].inputBillet.weightPerPiece) || 0;
            const numberOfPieces = parseFloat(operations[index].inputBillet.numberOfPieces) || 0;
            operations[index].inputBillet.totalWeight = parseFloat(
              (weightPerPiece * numberOfPieces).toFixed(2),
            );
          }
        }
        if (field === 'outputQuality' && (subField === 'weightPerPiece' || subField === 'numberOfPieces')) {
          const weightPerPiece = parseFloat(operations[index].outputQuality.weightPerPiece) || 0;
          const numberOfPieces = parseFloat(operations[index].outputQuality.numberOfPieces) || 0;
          operations[index].outputQuality.totalWeight = parseFloat(
            (weightPerPiece * numberOfPieces).toFixed(2),
          );
        }
        const inputTotal = parseFloat(operations[index].inputBillet.totalWeight) || 0;
        const outputTotal = parseFloat(operations[index].outputQuality.totalWeight) || 0;
        operations[index].recovery = calculateRecovery(inputTotal, outputTotal);
      } else if (field === 'timeIn' || field === 'timeOut') {
        operations[index][field] = value;
        if (operations[index].timeIn && operations[index].timeOut) {
          operations[index].timeTaken = calculateTimeTaken(
            operations[index].timeIn,
            operations[index].timeOut,
          );
        }
      } else {
        operations[index][field] = value;
      }
      return { ...prev, pressOperations: operations };
    });
  };

  const handleSave = async () => {
    try {
      if (!formData.shift || !formData.operatorName || !formData.captiveSerialNumber) {
        toast.error(
          'Please fill in all required fields (Shift, Operator Name, Captive Serial Number)',
        );
        return;
      }
      if (formData.operatorName.trim().length < 2) {
        toast.error('Operator name must be at least 2 characters long');
        return;
      }
      const totals = calculatePressTotals();
      const record = {
        ...formData,
        totals,
        timestamp: new Date().toISOString(),
        type: 'captive-production-1100mt',
        id: `captive_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        category: 'captive-production-1100mt',
      };
      const res = await window.electronAPI.saveRecord(record, 'captive-production-1100mt');
      if (res.success) {
        toast.success('Captive Production record saved successfully!');
        await generateSerialNumber();
        initializePressOperations();
        initializeMultiLogEntries();
        setSearchTerms({});
        setDropdownOpen({});
        setFormData((prev) => ({
          ...prev,
          operatorName: '',
          backEndWork: { thickness: '1MM', factor: 0.027 },
        }));
      } else {
        toast.error(res.error || 'Failed to save record');
      }
    } catch {
      toast.error('Failed to save record');
    }
  };

  const handleClear = async () => {
    await generateSerialNumber();
    initializePressOperations();
    initializeMultiLogEntries();
    setSearchTerms({});
    setDropdownOpen({});
    setFormData((prev) => ({
      ...prev,
      operatorName: '',
      backEndWork: { thickness: '1MM', factor: 0.027 },
    }));
    toast.info('Form cleared successfully');
  };

  const renderGeneralInfo = () => (
    <div className="form-section">
      <div className="general-info-table">
        <div className="table-header">
          <div className="header-cell">Shift</div>
          <div className="header-cell">Operator Name</div>
          <div className="header-cell">Captive Serial Number</div>
        </div>
        <div className="table-row">
          <div className="table-cell">
            <select
              className="form-input orange-input"
              value={formData.shift}
              onChange={(e) => handleGeneralChange('shift', e.target.value)}
            >
              <option value="Day Shift">Day Shift</option>
              <option value="Night Shift">Night Shift</option>
            </select>
          </div>
          <div className="table-cell">
            <input
              type="text"
              className="form-input orange-input"
              value={formData.operatorName}
              onChange={(e) => handleGeneralChange('operatorName', e.target.value)}
              placeholder="Enter operator name *"
              required={true}
              title="Operator name is required"
            />
          </div>
          <div className="table-cell">
            <input
              type="text"
              className="form-input"
              disabled={true}
              value={formData.captiveSerialNumber}
            />
          </div>
        </div>
      </div>
    </div>
  );

  const renderMultiLogInput = () => {
    const totalLogWeight = calculateTotalLogWeight();
    return (
      <div className="form-section">
        <div className="section-header">
          <h2>Multi Log Heater Input</h2>
        </div>
        <div className="multi-log-table">
          <div className="table-header">
            <div className="header-cell">Batch Number</div>
            <div className="header-cell">Weight of Log</div>
            <div className="header-cell">No of Logs Used</div>
            <div className="header-cell">Total Weight of Logs Used</div>
            <div className="header-cell">Actions</div>
          </div>
          {formData.multiLogEntries.map((entry, index) => (
            <div className="table-row" key={entry.id}>
              <div className="table-cell">
                <div className="batch-dropdown-container">
                  <input
                    type="text"
                    className="form-input orange-input batch-search-input"
                    value={searchTerms[index] || entry.batchNumber}
                    onChange={(e) => handleBatchSearch(index, e.target.value)}
                    onFocus={() => setDropdownOpen((prev) => ({ ...prev, [index]: true }))}
                    placeholder="Search or select batch number"
                  />
                  {dropdownOpen[index] && (
                    <div className="batch-dropdown">
                      {getFilteredBatches(index).length > 0 ? (
                        getFilteredBatches(index)
                          .slice(0, 8)
                          .map((option, optIndex) => (
                            <div
                              className="batch-option"
                              onClick={() => selectBatch(index, option.value)}
                              key={`${index}-${optIndex}-${option.value}`}
                            >
                              <div className="batch-number">{option.value}</div>
                              <div className="batch-type">
                                {option.type === 'quick-entry-114' ? 'Quick Entry' : 'Full Entry'}
                              </div>
                            </div>
                          ))
                      ) : (
                        <div className="batch-option no-results">
                          {batchOptions.length === 0
                            ? 'Loading batch numbers...'
                            : 'No batch numbers found'}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
              <div className="table-cell">
                <input
                  type="number"
                  className="form-input orange-input"
                  value={entry.weightOfLog || ''}
                  onChange={(e) => handleLogEntryChange(index, 'weightOfLog', e.target.value)}
                  placeholder="Enter weight"
                />
              </div>
              <div className="table-cell">
                <input
                  type="number"
                  className="form-input orange-input"
                  value={entry.numberOfLogsUsed || ''}
                  onChange={(e) => handleLogEntryChange(index, 'numberOfLogsUsed', e.target.value)}
                  placeholder="Enter number"
                />
              </div>
              <div className="table-cell">
                <input
                  type="number"
                  className="form-input"
                  disabled={true}
                  value={parseFloat(entry.totalWeight || 0).toFixed(2)}
                />
              </div>
              <div className="table-cell">
                <button
                  className="btn btn-danger btn-sm remove-btn"
                  onClick={() => removeLogEntry(index)}
                  title="Remove this row"
                  disabled={formData.multiLogEntries.length <= 1}
                >
                  ×
                </button>
              </div>
            </div>
          ))}
          <div className="table-total-row">
            <div className="total-cell" />
            <div className="total-cell">TOTAL</div>
            <div className="total-cell" />
            <div className="total-cell">{totalLogWeight}</div>
            <div className="total-cell">
              <button
                className="btn btn-success btn-sm add-btn"
                onClick={addLogEntry}
                title="Add new log entry"
              >
                +
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderPressInput = () => {
    const totals = calculatePressTotals();
    return (
      <div className="form-section">
        <div className="section-header">
          <h2>Press Input</h2>
        </div>
        <div className="press-operations-table">
          <div className="excel-header">
            <div className="excel-header-row">
              <div className="excel-header-cell excel-span-1 input-group">DIE No/Name</div>
              <div className="excel-header-cell excel-span-3 time-group">TIME</div>
              <div className="excel-header-cell excel-span-4 input-billet-group">
                INPUT BILLET (Raw Material)
              </div>
              <div className="excel-header-cell excel-span-4 output-group">
                OUTPUT QUALITY (Final Product)
              </div>
              <div className="excel-header-cell excel-span-1 recovery-group">RECOVERY</div>
              <div className="excel-header-cell excel-span-1 input-group">ACTION</div>
            </div>
            <div className="excel-header-row">
              <div className="excel-header-cell" />
              <div className="excel-header-cell time-sub">IN (Start)</div>
              <div className="excel-header-cell time-sub">OUT (End)</div>
              <div className="excel-header-cell time-sub">Time Taken</div>
              <div className="excel-header-cell input-sub">SIZE (mm)</div>
              <div className="excel-header-cell input-sub">WT/PCS</div>
              <div className="excel-header-cell input-sub">NO OF PCS</div>
              <div className="excel-header-cell input-sub">TOTAL WT</div>
              <div className="excel-header-cell output-sub">LENGTH/PCS</div>
              <div className="excel-header-cell output-sub">WT/PCS</div>
              <div className="excel-header-cell output-sub">NO OF PCS</div>
              <div className="excel-header-cell output-sub">TOTAL WT</div>
              <div className="excel-header-cell recovery-sub">%</div>
              <div className="excel-header-cell" />
            </div>
            <div className="excel-header-row">
              <div className="excel-header-cell" />
              <div className="excel-header-cell">HR:MM</div>
              <div className="excel-header-cell">HR:MM</div>
              <div className="excel-header-cell">HR:MM</div>
              <div className="excel-header-cell" />
              <div className="excel-header-cell">Kg</div>
              <div className="excel-header-cell">Pieces</div>
              <div className="excel-header-cell">Kg</div>
              <div className="excel-header-cell">FEET/INCH/MM</div>
              <div className="excel-header-cell">Kg</div>
              <div className="excel-header-cell">Pieces</div>
              <div className="excel-header-cell">Kg</div>
              <div className="excel-header-cell">%</div>
              <div className="excel-header-cell" />
            </div>
          </div>
          {formData.pressOperations.map((op, index) => (
            <div className="table-row" key={op.id}>
              <div className="table-cell">
                <input
                  type="text"
                  className="form-input orange-input"
                  value={op.dieNo || ''}
                  onChange={(e) => handlePressChange(index, 'dieNo', e.target.value)}
                  placeholder="Die No/Name"
                />
              </div>
              <div className="table-cell">
                <input
                  type="time"
                  className="form-input orange-input"
                  value={op.timeIn || ''}
                  onChange={(e) => handlePressChange(index, 'timeIn', e.target.value)}
                />
              </div>
              <div className="table-cell">
                <input
                  type="time"
                  className="form-input orange-input"
                  value={op.timeOut || ''}
                  onChange={(e) => handlePressChange(index, 'timeOut', e.target.value)}
                />
              </div>
              <div className="table-cell">
                <input type="text" className="form-input" disabled={true} value={op.timeTaken} />
              </div>
              <div className="table-cell">
                <input
                  type="number"
                  className="form-input orange-input"
                  value={op.inputBillet.size || ''}
                  onChange={(e) => handlePressChange(index, 'inputBillet', e.target.value, 'size')}
                  placeholder="Size (mm)"
                  title="Enter size in mm - weight will auto-calculate"
                />
              </div>
              <div className="table-cell">
                <input
                  type="number"
                  disabled={true}
                  className="form-input"
                  value={op.inputBillet.weightPerPiece}
                  onChange={(e) =>
                    handlePressChange(index, 'inputBillet', e.target.value, 'weightPerPiece')
                  }
                  placeholder="Weight/Piece (Kg)"
                  title="Auto-calculated from Size × 0.027"
                />
              </div>
              <div className="table-cell">
                <input
                  type="number"
                  className="form-input orange-input"
                  value={op.inputBillet.numberOfPieces || ''}
                  onChange={(e) =>
                    handlePressChange(index, 'inputBillet', e.target.value, 'numberOfPieces')
                  }
                  placeholder="No of Pcs"
                />
              </div>
              <div className="table-cell">
                <input
                  type="number"
                  className="form-input"
                  disabled={true}
                  value={parseFloat(op.inputBillet.totalWeight || 0).toFixed(2)}
                />
              </div>
              <div className="table-cell">
                <input
                  type="number"
                  className="form-input orange-input"
                  value={op.outputQuality.lengthPerPiece || ''}
                  onChange={(e) =>
                    handlePressChange(index, 'outputQuality', e.target.value, 'lengthPerPiece')
                  }
                  placeholder="Length/Piece"
                />
              </div>
              <div className="table-cell">
                <input
                  type="number"
                  className="form-input orange-input"
                  value={op.outputQuality.weightPerPiece || ''}
                  onChange={(e) =>
                    handlePressChange(index, 'outputQuality', e.target.value, 'weightPerPiece')
                  }
                  placeholder="Weight/Piece"
                />
              </div>
              <div className="table-cell">
                <input
                  type="number"
                  className="form-input orange-input"
                  value={op.outputQuality.numberOfPieces || ''}
                  onChange={(e) =>
                    handlePressChange(index, 'outputQuality', e.target.value, 'numberOfPieces')
                  }
                  placeholder="No of Pcs"
                />
              </div>
              <div className="table-cell">
                <input
                  type="number"
                  className="form-input"
                  disabled={true}
                  value={parseFloat(op.outputQuality.totalWeight || 0).toFixed(2)}
                />
              </div>
              <div className="table-cell">
                <input type="number" className="form-input" disabled={true} value={op.recovery} />
              </div>
              <div className="table-cell">
                <button
                  className="btn btn-danger btn-sm remove-btn"
                  onClick={() => removePressOperation(index)}
                  disabled={formData.pressOperations.length <= 1}
                  title="Remove this press operation row"
                >
                  ×
                </button>
              </div>
            </div>
          ))}
          <div className="table-total-row">
            <div className="total-cell">TOTAL</div>
            <div className="total-cell" />
            <div className="total-cell" />
            <div className="total-cell" />
            <div className="total-cell" />
            <div className="total-cell" />
            <div className="total-cell">{totals.totalInputPieces}</div>
            <div className="total-cell">{totals.totalInputWeight}Kg</div>
            <div className="total-cell">Total</div>
            <div className="total-cell" />
            <div className="total-cell" />
            <div className="total-cell">{totals.totalOutputWeight}Kg</div>
            <div className="total-cell">{totals.overallRecovery}%</div>
            <div className="total-cell" />
          </div>
          <div className="table-add-row">
            <div className="add-row-cell">
              <button
                className="press-add-btn"
                onClick={addPressOperation}
                title="Add new press operation row"
              >
                + Add Row
              </button>
            </div>
          </div>
        </div>
        <div className="press-summary-grid">
          <div className="summary-item">
            <div className="summary-label">Total Weight of log used</div>
            <div className="summary-value">{totals.totalInputPieces}</div>
          </div>
        </div>
      </div>
    );
  };

  const renderBackEndWork = () => (
    <div className="backend-work-display">
      <div className="backend-header">
        <h3>BACK END WORK (JUST FOR CALCULATION)</h3>
      </div>
      <div className="backend-info">
        <div className="backend-item">
          <span className="backend-label">Thickness:</span>
          <span className="backend-value">1MM</span>
        </div>
        <div className="backend-item">
          <span className="backend-label">Factor:</span>
          <span className="backend-value">0.027</span>
        </div>
      </div>
      <div className="backend-note">
        <strong>Note:</strong>
        {' Orange fields are for manual input. Gray fields are calculated automatically.'}
      </div>
    </div>
  );

  return (
    <div className="main-container">
      <Breadcrumb currentPage="Captive Production 1100MT" />
      <div className="content">
        {renderBackEndWork()}
        {renderGeneralInfo()}
        {renderMultiLogInput()}
        {renderPressInput()}
        <div className="form-actions">
          <button className="btn btn-primary" onClick={handleSave}>
            Save Entry
          </button>
          <button className="btn btn-secondary" onClick={handleClear}>
            Clear Form
          </button>
          <button
            className="btn btn-info"
            onClick={() => navigate('/records?filter=captive-production-1100mt')}
          >
            View Saved Records
          </button>
          <button className="btn btn-warning" onClick={() => navigate('/')}>
            Home
          </button>
        </div>
      </div>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={true}
        rtl={false}
        pauseOnFocusLoss={true}
        draggable={true}
        pauseOnHover={true}
        theme="light"
      />
    </div>
  );
}
