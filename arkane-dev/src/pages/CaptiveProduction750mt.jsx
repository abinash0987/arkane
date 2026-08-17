import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import Breadcrumb from '../components/Breadcrumb.jsx';
// Toastify styles are already bundled into ./index.css (imported in main.jsx)

// Captive Production 750MT: Multi Log Heater Input + Press Operations with
// live calculations (weight/piece, recovery, totals) and batch-number lookup.
// Reconstructed from the shipped bundle (behavior-preserving).
export default function CaptiveProduction750mt() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    shift: 'Day Shift',
    operatorName: '',
    captiveSerialNumber: '',
    multiLogEntries: [],
    pressOperations: [],
    backEndWork: { thickness: '1MM', factor: 0.027 },
  });
  const [batchNumbers, setBatchNumbers] = useState([]);
  const [searchTerms, setSearchTerms] = useState({});
  const [dropdownOpen, setDropdownOpen] = useState({});

  useEffect(() => {
    (async () => {
      await generateSerialNumber();
      initializePressOperations();
      await loadBatchNumbers();
      initializeMultiLogEntries();
    })();
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest('.batch-dropdown-container')) setDropdownOpen({});
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Sums up logs already used for a batch number across saved captive-production-750mt records.
  const getUsedLogs = async (batchNumber) => {
    try {
      const res = await window.electronAPI.loadRecordsByCategory('captive-production-750mt');
      if (!res.success || !res.records) return 0;
      let total = 0;
      res.records.forEach((record) => {
        if (record.multiLogEntries) {
          record.multiLogEntries.forEach((entry) => {
            if (entry.batchNumber === batchNumber) {
              total += parseFloat(entry.numberOfLogsUsed) || 0;
            }
          });
        }
      });
      return total;
    } catch {
      return 0;
    }
  };

  const loadBatchNumbers = async () => {
    try {
      const q114 = await window.electronAPI.loadRecordsByCategory('quick-entry-114');
      const f114 = await window.electronAPI.loadRecordsByCategory('full-entry-114');
      const q127 = await window.electronAPI.loadRecordsByCategory('quick-entry-127');
      const f127 = await window.electronAPI.loadRecordsByCategory('full-entry-127');
      let all = [];
      if (q114.success && q114.records) all = [...all, ...q114.records];
      if (f114.success && f114.records) all = [...all, ...f114.records];
      if (q127.success && q127.records) all = [...all, ...q127.records];
      if (f127.success && f127.records) all = [...all, ...f127.records];
      const options = (
        await Promise.all(
          all.map(async (record) => {
            let typeLabel = 'Unknown';
            if (record.type === 'quick-entry-114') typeLabel = 'Quick Ø114';
            else if (record.type === 'full-entry-114') typeLabel = 'Full Ø114';
            else if (record.type === 'quick-entry-127') typeLabel = 'Quick Ø127';
            else if (record.type === 'full-entry-127') typeLabel = 'Full Ø127';
            const totalLogs = parseFloat(record.numberOfLogs) || 0;
            const usedLogs = await getUsedLogs(record.batchNumber);
            const remainingLogs = totalLogs - usedLogs;
            return {
              value: record.batchNumber,
              label: `${record.batchNumber} (${typeLabel})`,
              type: record.type,
              timestamp: record.timestamp,
              totalLogs,
              usedLogs,
              remainingLogs,
            };
          }),
        )
      )
        .filter((o) => o.remainingLogs > 0)
        .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
      setBatchNumbers(options);
    } catch {}
  };

  const generateSerialNumber = async () => {
    const now = new Date();
    const dd = now.getDate().toString().padStart(2, '0');
    const mm = (now.getMonth() + 1).toString().padStart(2, '0');
    const yy = now.getFullYear().toString().slice(-2);
    try {
      const res = await window.electronAPI.loadRecords();
      let serial = 1;
      if (res.success) {
        const records = res.records;
        const datePart = `${dd}/${mm}/${yy}`;
        const matching = records.filter(
          (record) =>
            record.type === 'captive-production-750mt' &&
            record.captiveSerialNumber &&
            record.captiveSerialNumber.includes(datePart),
        );
        let maxSerial = 0;
        matching.forEach((record) => {
          const match = record.captiveSerialNumber.match(/Ø114\/\d{2}\/\d{2}\/\d{2}\/(\d+)$/);
          if (match) {
            const num = parseInt(match[1]);
            if (num > maxSerial) maxSerial = num;
          }
        });
        serial = maxSerial + 1;
      }
      const serialNumber = `Ø114/${dd}/${mm}/${yy}/${serial}`;
      setFormData((prev) => ({ ...prev, captiveSerialNumber: serialNumber }));
    } catch {
      const fallback = now.getTime().toString().slice(-4);
      const serialNumber = `Ø114/${dd}/${mm}/${yy}/${fallback}`;
      setFormData((prev) => ({ ...prev, captiveSerialNumber: serialNumber }));
    }
  };

  const initializePressOperations = () => {
    const ops = Array.from({ length: 8 }, (_, i) => ({
      id: i + 1,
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
    setFormData((prev) => ({ ...prev, pressOperations: ops }));
  };

  const initializeMultiLogEntries = () => {
    const entries = Array.from({ length: 6 }, (_, i) => ({
      id: i + 1,
      batchNumber: 'Ø114/DD/MM/Sr',
      weightOfLog: '',
      numberOfLogsUsed: '',
      totalWeight: 0,
    }));
    setFormData((prev) => ({ ...prev, multiLogEntries: entries }));
  };

  const addLogEntry = () => {
    const newEntry = {
      id: Math.max(...formData.multiLogEntries.map((e) => e.id)) + 1,
      batchNumber: 'Ø114/DD/MM/Sr',
      weightOfLog: '',
      numberOfLogsUsed: '',
      totalWeight: 0,
    };
    setFormData((prev) => ({ ...prev, multiLogEntries: [...prev.multiLogEntries, newEntry] }));
    toast.success('New log entry added successfully!');
  };

  const removeLogEntry = (index) => {
    if (formData.multiLogEntries.length <= 1) {
      toast.warning('At least one log entry is required!');
      return;
    }
    setFormData((prev) => ({
      ...prev,
      multiLogEntries: prev.multiLogEntries.filter((entry, i) => i !== index),
    }));
    setSearchTerms((prev) => {
      const copy = { ...prev };
      delete copy[index];
      const reindexed = {};
      Object.keys(copy).forEach((key) => {
        const k = parseInt(key);
        if (k > index) reindexed[k - 1] = copy[key];
        else if (k < index) reindexed[k] = copy[key];
      });
      return reindexed;
    });
    setDropdownOpen((prev) => {
      const copy = { ...prev };
      delete copy[index];
      const reindexed = {};
      Object.keys(copy).forEach((key) => {
        const k = parseInt(key);
        if (k > index) reindexed[k - 1] = copy[key];
        else if (k < index) reindexed[k] = copy[key];
      });
      return reindexed;
    });
    toast.success('Log entry removed successfully!');
  };

  const addPressOperation = () => {
    const newOp = {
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
    setFormData((prev) => ({ ...prev, pressOperations: [...prev.pressOperations, newOp] }));
    toast.success('New press operation row added!');
  };

  const removePressOperation = (index) => {
    if (formData.pressOperations.length <= 1) {
      toast.warning('At least one press operation is required!');
      return;
    }
    setFormData((prev) => ({
      ...prev,
      pressOperations: prev.pressOperations.filter((op, i) => i !== index),
    }));
    toast.success('Press operation row removed successfully!');
  };

  const calculateTimeTaken = (timeIn, timeOut) => {
    if (!timeIn || !timeOut) return '';
    const [h1, m1] = timeIn.split(':').map(Number);
    const [h2, m2] = timeOut.split(':').map(Number);
    const start = h1 * 60 + m1;
    let diff = h2 * 60 + m2 - start;
    if (diff < 0) diff += 24 * 60;
    const hours = Math.floor(diff / 60);
    const mins = diff % 60;
    return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`;
  };

  const calculateWeightPerPiece = (size) => {
    const s = parseFloat(size) || 0;
    return parseFloat((s * 0.027).toFixed(3));
  };

  const calculateRecovery = (input, output) => {
    const inp = parseFloat(input) || 0;
    const out = parseFloat(output) || 0;
    if (inp === 0) return '';
    return parseFloat(((out / inp) * 100).toFixed(2)).toFixed(2);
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
      .filter((r) => r > 0);
    const overallRecovery =
      recoveries.length > 0
        ? (recoveries.reduce((sum, r) => sum + r, 0) / recoveries.length).toFixed(2)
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

  const handleMultiLogChange = (index, field, value) => {
    setFormData((prev) => {
      const entries = [...prev.multiLogEntries];
      entries[index][field] = value;
      const batch = batchNumbers.find((b) => b.value === entries[index].batchNumber);
      if (
        field === 'numberOfLogsUsed' &&
        batch &&
        (parseFloat(value) || 0) > batch.remainingLogs
      ) {
        toast.error(`Only ${batch.remainingLogs} logs available`);
        entries[index].numberOfLogsUsed = batch.remainingLogs;
      }
      const weight = parseFloat(entries[index].weightOfLog) || 0;
      const logs = parseFloat(entries[index].numberOfLogsUsed) || 0;
      entries[index].totalWeight = parseFloat((weight * logs).toFixed(2));
      return { ...prev, multiLogEntries: entries };
    });
  };

  const handleBatchSearchChange = (index, value) => {
    setSearchTerms((prev) => ({ ...prev, [index]: value }));
    setDropdownOpen((prev) => ({ ...prev, [index]: true }));
  };

  const handleBatchSelect = async (index, value) => {
    setSearchTerms((prev) => ({ ...prev, [index]: value }));
    setDropdownOpen((prev) => ({ ...prev, [index]: false }));
    handleMultiLogChange(index, 'batchNumber', value);
    await fetchLogWeight(index, value);
  };

  const fetchLogWeight = async (index, batchNumber) => {
    try {
      const q114 = await window.electronAPI.loadRecordsByCategory('quick-entry-114');
      const f114 = await window.electronAPI.loadRecordsByCategory('full-entry-114');
      const q127 = await window.electronAPI.loadRecordsByCategory('quick-entry-127');
      const f127 = await window.electronAPI.loadRecordsByCategory('full-entry-127');
      let found = null;
      const sources = [
        { result: q114, category: 'quick-entry-114' },
        { result: f114, category: 'full-entry-114' },
        { result: q127, category: 'quick-entry-127' },
        { result: f127, category: 'full-entry-127' },
      ];
      for (const { result } of sources) {
        if (result.success && result.records) {
          found = result.records.find((rec) => rec.batchNumber === batchNumber);
          if (found) break;
        }
      }
      if (found) {
        let logWeight = 0;
        if (found.totalLogWeight && found.numberOfLogs) {
          const totalWeight = parseFloat(found.totalLogWeight) || 0;
          const numLogs = parseFloat(found.numberOfLogs) || 0;
          if (numLogs > 0) logWeight = totalWeight / numLogs;
        } else if (found.logLengthFeet && found.logLengthInches) {
          const feet = parseFloat(found.logLengthFeet) || 0;
          const inches = parseFloat(found.logLengthInches) || 0;
          logWeight = feet * 8.4 + inches * 0.7;
        } else if (found.logLengthFeet && found.logLengthInches && found.numberOfLogs) {
          const feet = parseFloat(found.logLengthFeet) || 0;
          const inches = parseFloat(found.logLengthInches) || 0;
          const numLogs = parseFloat(found.numberOfLogs) || 0;
          logWeight = (feet * 8.4 + inches * 0.7) * numLogs;
        }
        if (logWeight > 0) {
          const rounded = parseFloat(logWeight.toFixed(2));
          handleMultiLogChange(index, 'weightOfLog', rounded);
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
    return batchNumbers.filter(
      (b) =>
        b.value.toLowerCase().includes(term.toLowerCase()) ||
        b.label.toLowerCase().includes(term.toLowerCase()),
    );
  };

  const handlePressChange = (index, field, value, subField = null) => {
    setFormData((prev) => {
      const ops = [...prev.pressOperations];
      if (subField) {
        ops[index][field][subField] = value;
        if (field === 'inputBillet') {
          if (subField === 'size') {
            const size = parseFloat(value) || 0;
            ops[index].inputBillet.weightPerPiece = calculateWeightPerPiece(size);
          }
          if (subField === 'weightPerPiece' || subField === 'numberOfPieces') {
            const wpp = parseFloat(ops[index].inputBillet.weightPerPiece) || 0;
            const nop = parseFloat(ops[index].inputBillet.numberOfPieces) || 0;
            ops[index].inputBillet.totalWeight = parseFloat((wpp * nop).toFixed(2));
          }
        }
        if (
          field === 'outputQuality' &&
          (subField === 'weightPerPiece' || subField === 'numberOfPieces')
        ) {
          const wpp = parseFloat(ops[index].outputQuality.weightPerPiece) || 0;
          const nop = parseFloat(ops[index].outputQuality.numberOfPieces) || 0;
          ops[index].outputQuality.totalWeight = parseFloat((wpp * nop).toFixed(2));
        }
        const inputTotal = parseFloat(ops[index].inputBillet.totalWeight) || 0;
        const outputTotal = parseFloat(ops[index].outputQuality.totalWeight) || 0;
        ops[index].recovery = calculateRecovery(inputTotal, outputTotal);
      } else if (field === 'timeIn' || field === 'timeOut') {
        ops[index][field] = value;
        if (ops[index].timeIn && ops[index].timeOut) {
          ops[index].timeTaken = calculateTimeTaken(ops[index].timeIn, ops[index].timeOut);
        }
      } else {
        ops[index][field] = value;
      }
      return { ...prev, pressOperations: ops };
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
        type: 'captive-production-750mt',
        id: `captive_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        category: 'captive-production-750mt',
      };
      const res = await window.electronAPI.saveRecord(record, 'captive-production-750mt');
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

  const renderMultiLog = () => {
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
                    onChange={(e) => handleBatchSearchChange(index, e.target.value)}
                    onFocus={() => setDropdownOpen((prev) => ({ ...prev, [index]: true }))}
                    placeholder="Search or select batch number"
                  />
                  {dropdownOpen[index] && (
                    <div className="batch-dropdown">
                      {getFilteredBatches(index).length > 0 ? (
                        getFilteredBatches(index)
                          .slice(0, 8)
                          .map((option, optIdx) => (
                            <div
                              className="batch-option"
                              onClick={() => handleBatchSelect(index, option.value)}
                              key={optIdx}
                            >
                              <div className="batch-number">
                                {option.value}
                                {' (Remaining: '}
                                {option.remainingLogs}
                                {')'}
                              </div>
                              <div className="batch-type">
                                {option.type === 'quick-entry-114' ? 'Quick Entry' : 'Full Entry'}
                              </div>
                            </div>
                          ))
                      ) : (
                        <div className="batch-option no-results">
                          {batchNumbers.length === 0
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
                  value={entry.weightOfLog}
                  onChange={(e) => handleMultiLogChange(index, 'weightOfLog', e.target.value)}
                  placeholder="Enter weight"
                />
              </div>
              <div className="table-cell">
                <input
                  type="number"
                  className="form-input orange-input"
                  value={entry.numberOfLogsUsed}
                  onChange={(e) => handleMultiLogChange(index, 'numberOfLogsUsed', e.target.value)}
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
                  value={op.dieNo}
                  onChange={(e) => handlePressChange(index, 'dieNo', e.target.value)}
                  placeholder="Die No/Name"
                />
              </div>
              <div className="table-cell">
                <input
                  type="time"
                  className="form-input orange-input"
                  value={op.timeIn}
                  onChange={(e) => handlePressChange(index, 'timeIn', e.target.value)}
                />
              </div>
              <div className="table-cell">
                <input
                  type="time"
                  className="form-input orange-input"
                  value={op.timeOut}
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
                  value={op.inputBillet.size}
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
                  value={op.inputBillet.numberOfPieces}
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
                  value={op.outputQuality.lengthPerPiece}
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
                  value={op.outputQuality.weightPerPiece}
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
                  value={op.outputQuality.numberOfPieces}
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
            <div className="summary-value">{totals.totalInputWeight} Kgs</div>
          </div>
        </div>
      </div>
    );
  };

  const renderBackendWork = () => (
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
        <strong>Note:</strong> Orange fields are for manual input. Gray fields are calculated
        automatically.
      </div>
    </div>
  );

  return (
    <div className="main-container">
      <Breadcrumb currentPage="Captive Production 750MT" />
      <div className="content">
        {renderBackendWork()}
        {renderGeneralInfo()}
        {renderMultiLog()}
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
            onClick={() => navigate('/records?filter=captive-production-750mt')}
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
