import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import Breadcrumb from '../components/Breadcrumb.jsx';
// Toastify styles are already bundled into ./index.css (imported in main.jsx)

// Final Production Entry: creates bundles from captive-production output and manages
// remaining final-output inventory. Reconstructed from the shipped bundle (behavior-preserving).
export default function FinalProduction() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    bundleSerialNumber: '',
    category: '',
    dieNo: '',
    cutLength: '',
    weight: '',
    pcs: '',
    average: '',
  });
  const [categories, setCategories] = useState([]);
  const [history, setHistory] = useState([]);
  const [inventory, setInventory] = useState([]);
  const [dieNumbers, setDieNumbers] = useState([]);
  const [cutLengths, setCutLengths] = useState([]);
  const [availableStock, setAvailableStock] = useState(0);

  useEffect(() => {
    (async () => {
      await generateSerialNumber();
      await loadData();
    })();
  }, []);

  const generateSerialNumber = async () => {
    const now = new Date();
    const dd = now.getDate().toString().padStart(2, '0');
    const mm = (now.getMonth() + 1).toString().padStart(2, '0');
    const yy = now.getFullYear().toString().slice(-2);
    try {
      const res = await window.electronAPI.loadRecords();
      let nextNumber = 1;
      if (res.success) {
        const datePrefix = `${dd}/${mm}/${yy}`;
        const todaysBundles = res.records.filter(
          (rec) =>
            rec.type === 'final-production-entry' &&
            rec.bundleSerialNumber &&
            rec.bundleSerialNumber.includes(datePrefix),
        );
        let maxNumber = 0;
        todaysBundles.forEach((rec) => {
          const match = rec.bundleSerialNumber.match(/BND\/\d{2}\/\d{2}\/\d{2}\/(\d+)$/);
          if (match) {
            const num = parseInt(match[1]);
            if (num > maxNumber) maxNumber = num;
          }
        });
        nextNumber = maxNumber + 1;
      }
      setFormData((prev) => ({
        ...prev,
        bundleSerialNumber: `BND/${dd}/${mm}/${yy}/${nextNumber}`,
      }));
    } catch (err) {
      console.error('Serial gen error', err);
    }
  };

  const loadData = async () => {
    try {
      const res = await window.electronAPI.loadRecords();
      if (!res.success) return;
      const records = res.records;

      // Categories live in their own 'category-management' store, which load-records
      // does not include — fetch them directly so newly added categories appear here.
      const catRes = await window.electronAPI.loadRecordsByCategory('category-management');
      setCategories(catRes.success ? catRes.records : []);

      const entries = records.filter((rec) => rec.type === 'final-production-entry');
      entries.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
      setHistory(entries);

      const captiveRecords = records.filter(
        (rec) =>
          rec.type === 'captive-production-750mt' ||
          rec.type === 'captive-production-1100mt',
      );
      const finalRecords = records.filter((rec) => rec.type === 'final-production-entry');
      const inventoryMap = {};

      captiveRecords.forEach((rec) => {
        if (rec.pressOperations && Array.isArray(rec.pressOperations)) {
          rec.pressOperations.forEach((op) => {
            if (op.dieNo && op.outputQuality && op.outputQuality.lengthPerPiece) {
              const cutLen = parseFloat(op.outputQuality.lengthPerPiece).toFixed(2);
              const produced = parseFloat(op.outputQuality.totalWeight || 0);
              const key = `${op.dieNo}-${cutLen}`;
              if (!inventoryMap[key]) {
                inventoryMap[key] = {
                  dieNo: op.dieNo,
                  cutLength: cutLen,
                  totalProduced: 0,
                  totalUsed: 0,
                };
              }
              inventoryMap[key].totalProduced += produced;
            }
          });
        }
      });

      finalRecords.forEach((rec) => {
        if (rec.dieNo && rec.cutLength) {
          const cutLen = parseFloat(rec.cutLength).toFixed(2);
          const key = `${rec.dieNo}-${cutLen}`;
          if (inventoryMap[key]) {
            inventoryMap[key].totalUsed += parseFloat(rec.weight || 0);
          }
        }
      });

      const availableInventory = Object.values(inventoryMap)
        .map((item) => ({ ...item, remaining: item.totalProduced - item.totalUsed }))
        .filter((item) => item.remaining > 0.01);
      setInventory(availableInventory);

      const uniqueDies = [...new Set(availableInventory.map((item) => item.dieNo))];
      setDieNumbers(uniqueDies);
    } catch (err) {
      console.error('Error loading data', err);
      toast.error('Failed to load inventory data');
    }
  };

  const handleDieChange = (e) => {
    const dieNo = e.target.value;
    setFormData((prev) => ({
      ...prev,
      dieNo,
      cutLength: '',
      weight: '',
      pcs: '',
      average: '',
    }));
    const lengths = inventory
      .filter((item) => item.dieNo === dieNo)
      .map((item) => item.cutLength);
    setCutLengths(lengths);
    setAvailableStock(0);
  };

  const handleCutLengthChange = (e) => {
    const cutLength = e.target.value;
    setFormData((prev) => ({ ...prev, cutLength, weight: '', pcs: '', average: '' }));
    const item = inventory.find(
      (it) => it.dieNo === formData.dieNo && it.cutLength === cutLength,
    );
    if (item) {
      setAvailableStock(item.remaining);
      toast.info(`Available Weight: ${item.remaining.toFixed(2)} kg`);
    } else {
      setAvailableStock(0);
    }
  };

  const handleFieldChange = (field, value) => {
    setFormData((prev) => {
      const next = { ...prev, [field]: value };
      const weight = parseFloat(next.weight) || 0;
      const pcs = parseFloat(next.pcs) || 0;
      if (weight > 0 && pcs > 0) {
        next.average = (weight / pcs).toFixed(2);
      } else {
        next.average = '';
      }
      return next;
    });
  };

  const handleSave = async () => {
    if (!formData.category) return toast.error('Please select a Category');
    if (!formData.dieNo) return toast.error('Please select a Die Number');
    if (!formData.cutLength) return toast.error('Please select a Cut Length');
    if (!formData.weight || parseFloat(formData.weight) <= 0)
      return toast.error('Please enter Weight');
    if (!formData.pcs || parseFloat(formData.pcs) <= 0) return toast.error('Please enter PCS');
    if (parseFloat(formData.weight) > availableStock)
      return toast.error(
        `Weight cannot exceed available stock (${availableStock.toFixed(2)} kg)`,
      );

    const record = {
      type: 'final-production-entry',
      ...formData,
      timestamp: new Date().toISOString(),
    };
    try {
      const result = await window.electronAPI.saveRecord(record, 'final-production-entry');
      if (result.success) {
        toast.success('Bundle Entry Saved!');
        setTimeout(() => window.location.reload(), 1500);
      } else {
        toast.error('Failed to save');
      }
    } catch (err) {
      console.error(err);
      toast.error('Error saving record');
    }
  };

  return (
    <div className="main-container">
      {/* NOTE: the bundle passes an `items` array to Breadcrumb, but the Breadcrumb
          component only reads `currentPage`/`showBackButton` and ignores `items`.
          Preserved verbatim to keep behavior identical to the shipped app. */}
      <Breadcrumb
        items={[
          { label: 'Home', path: '/' },
          { label: 'Final Production Entry', path: '/final-production' },
        ]}
      />

      <div className="form-container">
        <div
          className="form-header"
          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
        >
          <div>
            <h1>Final Production Entry</h1>
            <p>Create bundles from production output</p>
          </div>
          <button
            className="btn btn-primary"
            onClick={() => navigate('/category-manager')}
            style={{ fontSize: '14px', padding: '8px 16px' }}
          >
            + Manage Categories
          </button>
        </div>

        <div className="form-section">
          <div className="press-operations-table">
            <div className="table-row">
              <div className="table-cell" style={{ gridColumn: 'span 2' }}>
                <label>Bundle Number</label>
                <input
                  type="text"
                  className="form-input"
                  disabled={true}
                  value={formData.bundleSerialNumber}
                />
              </div>
              <div className="table-cell" style={{ gridColumn: 'span 4' }}>
                <label>Category</label>
                <select
                  className="form-input"
                  value={formData.category}
                  onChange={(e) => setFormData((prev) => ({ ...prev, category: e.target.value }))}
                >
                  <option value="">Select Category</option>
                  {categories.map((cat) => (
                    <option value={cat.name} key={cat.id || cat.timestamp}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="table-row">
              <div className="table-cell" style={{ gridColumn: 'span 3' }}>
                <label>Die Number</label>
                <select className="form-input" value={formData.dieNo} onChange={handleDieChange}>
                  <option value="">Select Die</option>
                  {dieNumbers.map((die) => (
                    <option value={die} key={die}>
                      {die}
                    </option>
                  ))}
                </select>
              </div>
              <div className="table-cell" style={{ gridColumn: 'span 3' }}>
                <label>Cut Length</label>
                <select
                  className="form-input"
                  value={formData.cutLength}
                  onChange={handleCutLengthChange}
                  disabled={!formData.dieNo}
                >
                  <option value="">Select Length</option>
                  {cutLengths.map((len, idx) => (
                    <option value={len} key={idx}>
                      {len}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="table-row">
              <div className="table-cell" style={{ gridColumn: 'span 2' }}>
                <label>Weight (kg)</label>
                <input
                  type="number"
                  className="form-input orange-input"
                  value={formData.weight}
                  onChange={(e) => handleFieldChange('weight', e.target.value)}
                  placeholder="0.00"
                  disabled={!formData.cutLength}
                />
                <small
                  style={{
                    color: '#666',
                    fontSize: '10px',
                    display: 'block',
                    marginTop: '2px',
                  }}
                >
                  Available: {availableStock.toFixed(2)} kg
                </small>
              </div>
              <div className="table-cell" style={{ gridColumn: 'span 2' }}>
                <label>PCS (Nos)</label>
                <input
                  type="number"
                  className="form-input"
                  value={formData.pcs}
                  onChange={(e) => handleFieldChange('pcs', e.target.value)}
                  placeholder="0"
                />
              </div>
              <div className="table-cell" style={{ gridColumn: 'span 2' }}>
                <label>Average (kg/pc)</label>
                <input
                  type="text"
                  className="form-input"
                  disabled={true}
                  value={formData.average}
                  placeholder="Auto-calculated"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="form-actions">
          <button className="btn btn-primary" onClick={handleSave}>
            Save Bundle
          </button>
          <button className="btn btn-secondary" onClick={() => navigate('/')}>
            Cancel
          </button>
        </div>
      </div>

      {history.length > 0 && (
        <div className="form-container" style={{ marginTop: '30px' }}>
          <div className="section-header">
            <h2>Entry History</h2>
          </div>
          <div className="press-operations-table">
            <div className="excel-header">
              <div
                className="excel-header-row"
                style={{
                  backgroundColor: '#2c3e50',
                  color: 'white',
                  fontWeight: 'bold',
                  textAlign: 'center',
                  padding: '12px 0',
                }}
              >
                <div className="excel-header-cell" style={{ flex: 1.5 }}>
                  Bundle Number
                </div>
                <div className="excel-header-cell" style={{ flex: 1 }}>
                  Category
                </div>
                <div className="excel-header-cell" style={{ flex: 1 }}>
                  Die Number
                </div>
                <div className="excel-header-cell" style={{ flex: 1 }}>
                  Cut Length
                </div>
                <div className="excel-header-cell" style={{ flex: 1 }}>
                  Weight (kg)
                </div>
                <div className="excel-header-cell" style={{ flex: 1 }}>
                  PCS
                </div>
                <div className="excel-header-cell" style={{ flex: 1 }}>
                  Average
                </div>
              </div>
            </div>
            {history.map((entry, idx) => (
              <div
                className="table-row"
                style={{ display: 'flex', borderBottom: '1px solid #eee' }}
                key={entry.id || idx}
              >
                <div style={{ padding: '10px', flex: 1.5 }}>{entry.bundleSerialNumber}</div>
                <div style={{ padding: '10px', flex: 1 }}>{entry.category}</div>
                <div style={{ padding: '10px', flex: 1 }}>{entry.dieNo}</div>
                <div style={{ padding: '10px', flex: 1 }}>{entry.cutLength}</div>
                <div style={{ padding: '10px', flex: 1 }}>{entry.weight}</div>
                <div style={{ padding: '10px', flex: 1 }}>{entry.pcs}</div>
                <div style={{ padding: '10px', flex: 1 }}>{entry.average}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <ToastContainer />
    </div>
  );
}
