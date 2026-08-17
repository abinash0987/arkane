import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import Breadcrumb from '../components/Breadcrumb.jsx';

// Final Rejection at QC: pulls today's press operations from captive production,
// lets the user enter rejected piece counts, and saves a rejection record.
// Reconstructed from the shipped bundle (behavior-preserving).
export default function FinalRejectionQC() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    rejectionSerialNumber: '',
    rejectionEntries: [],
    timestamp: new Date().toISOString(),
  });
  const [pressOperations, setPressOperations] = useState([]);

  useEffect(() => {
    (async () => {
      await generateSerialNumber();
      await loadPressOperationsData();
    })();
  }, []);

  const generateSerialNumber = async () => {
    const now = new Date();
    const day = now.getDate().toString().padStart(2, '0');
    const month = (now.getMonth() + 1).toString().padStart(2, '0');
    const year = now.getFullYear().toString().slice(-2);
    try {
      const res = await window.electronAPI.loadRecords();
      let counter = 1;
      if (res.success) {
        const records = res.records;
        const datePattern = `${day}/${month}/${year}`;
        const todayRejections = records.filter(
          (rec) =>
            rec.type === 'final-rejection-qc' &&
            rec.rejectionSerialNumber &&
            rec.rejectionSerialNumber.includes(datePattern),
        );
        let maxSerial = 0;
        todayRejections.forEach((rec) => {
          const match = rec.rejectionSerialNumber.match(/FRQ\/\d{2}\/\d{2}\/\d{2}\/(\d+)$/);
          if (match) {
            const num = parseInt(match[1]);
            if (num > maxSerial) maxSerial = num;
          }
        });
        counter = maxSerial + 1;
      }
      const serial = `FRQ/${day}/${month}/${year}/${counter}`;
      setFormData((prev) => ({ ...prev, rejectionSerialNumber: serial }));
    } catch (err) {
      console.error('Error generating serial number:', err);
    }
  };

  const loadPressOperationsData = async () => {
    try {
      const res = await window.electronAPI.loadRecords();
      if (res.success) {
        const today = new Date().toDateString();
        const todayCaptive = res.records.filter(
          (rec) =>
            (rec.type === 'captive-production-750mt' ||
              rec.type === 'captive-production-1100mt') &&
            new Date(rec.timestamp).toDateString() === today,
        );
        let operations = [];
        todayCaptive.forEach((rec) => {
          if (rec.pressOperations && Array.isArray(rec.pressOperations)) {
            rec.pressOperations.forEach((op) => {
              if (op.dieNo && op.outputQuality && op.outputQuality.lengthPerPiece) {
                operations.push({
                  dieNo: op.dieNo,
                  lengthPerPiece: op.outputQuality.lengthPerPiece,
                  numberOfPieces: op.outputQuality.numberOfPieces || 0,
                });
              }
            });
          }
        });
        setPressOperations(operations);
        const entries = operations.map((op, index) => ({
          id: index + 1,
          dieNo: op.dieNo,
          numberOfPieces: parseInt(op.numberOfPieces) || 0,
          lengthPerPiece: parseFloat(op.lengthPerPiece).toFixed(2),
          rejectedPieces: 0,
        }));
        setFormData((prev) => ({
          ...prev,
          rejectionEntries: entries.length > 0 ? entries : [],
        }));
      }
    } catch (err) {
      console.error('Error loading press operations data:', err);
      toast.error('Failed to load press operations data');
    }
  };

  const handleRejectedPiecesChange = (index, field, value) => {
    setFormData((prev) => {
      const entries = [...prev.rejectionEntries];
      const rejected = parseInt(value) || 0;
      if (rejected > entries[index].numberOfPieces) {
        toast.error(
          `Rejected pieces cannot exceed total (${entries[index].numberOfPieces})`,
        );
        return prev;
      }
      entries[index][field] = rejected;
      return { ...prev, rejectionEntries: entries };
    });
  };

  const totals = formData.rejectionEntries.reduce(
    (acc, entry) => {
      acc.totalNumberOfPieces += parseInt(entry.numberOfPieces) || 0;
      acc.totalRejectedPieces += parseInt(entry.rejectedPieces) || 0;
      acc.totalRemainingPieces +=
        (parseInt(entry.numberOfPieces) || 0) - (parseInt(entry.rejectedPieces) || 0);
      return acc;
    },
    {
      totalNumberOfPieces: 0,
      totalRejectedPieces: 0,
      totalRemainingPieces: 0,
    },
  );

  const handleSave = async () => {
    if (!formData.rejectionSerialNumber) {
      toast.error('Serial number is required');
      return;
    }
    if (
      formData.rejectionEntries.length === 0 ||
      formData.rejectionEntries.every((entry) => entry.rejectedPieces === 0)
    ) {
      toast.error('Please add at least one rejection entry');
      return;
    }
    if (formData.rejectionEntries.filter((entry) => entry.rejectedPieces > 0).length === 0) {
      toast.error('Please fill in at least one rejection entry');
      return;
    }
    const record = {
      type: 'final-rejection-qc',
      rejectionSerialNumber: formData.rejectionSerialNumber,
      rejectionEntries: formData.rejectionEntries,
      totalNumberOfPieces: totals.totalNumberOfPieces,
      totalRejectedPieces: totals.totalRejectedPieces,
      totalRemainingPieces: totals.totalRemainingPieces,
      timestamp: new Date().toISOString(),
    };
    console.log('=== SAVING FINAL REJECTION RECORD ===');
    console.log('Record data:', record);
    console.log('Category: final-rejection-qc');
    try {
      console.log('Calling saveRecord with:', record, 'final-rejection-qc');
      const result = await window.electronAPI.saveRecord(record, 'final-rejection-qc');
      console.log('Save result:', result);
      if (result.success) {
        toast.success('Record saved successfully!');
        setTimeout(() => {
          window.location.reload();
        }, 1500);
      } else {
        toast.error(result.error || 'Failed to save record');
      }
    } catch (err) {
      console.error('Error saving record:', err);
      toast.error('Error saving record');
    }
  };

  const handleCancel = () => {
    navigate('/');
  };

  const renderRejectionForm = () => (
    <div className="form-section">
      <div className="section-header">
        <h2>Final Rejection at QC</h2>
        <div className="serial-number">
          <label>Serial Number:</label>
          <span className="serial-value">{formData.rejectionSerialNumber}</span>
        </div>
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
            <div className="excel-header-cell excel-span-2 input-group">DIE No/Name</div>
            <div className="excel-header-cell excel-span-2 input-group">NO OF PCS</div>
            <div className="excel-header-cell excel-span-2 input-group">LENGTH/PCS</div>
            <div className="excel-header-cell excel-span-2 input-group">Rejected PCS</div>
            <div className="excel-header-cell excel-span-1 input-group">Remaining</div>
          </div>
        </div>
        {formData.rejectionEntries.map((entry, index) => {
          const remaining =
            (parseInt(entry.numberOfPieces) || 0) - (parseInt(entry.rejectedPieces) || 0);
          return (
            <div className="table-row" key={entry.id}>
              <div className="table-cell" style={{ gridColumn: 'span 2' }}>
                <input
                  type="text"
                  className="form-input"
                  disabled={true}
                  value={entry.dieNo || ''}
                />
              </div>
              <div className="table-cell" style={{ gridColumn: 'span 2' }}>
                <input
                  type="text"
                  className="form-input"
                  disabled={true}
                  value={entry.numberOfPieces || 0}
                />
              </div>
              <div className="table-cell" style={{ gridColumn: 'span 2' }}>
                <input
                  type="text"
                  className="form-input"
                  disabled={true}
                  value={entry.lengthPerPiece || ''}
                />
              </div>
              <div className="table-cell" style={{ gridColumn: 'span 2' }}>
                <input
                  type="number"
                  className="form-input orange-input"
                  value={entry.rejectedPieces || 0}
                  onChange={(e) => handleRejectedPiecesChange(index, 'rejectedPieces', e.target.value)}
                  placeholder="0"
                  min="0"
                  max={entry.numberOfPieces || 0}
                />
              </div>
              <div className="table-cell" style={{ gridColumn: 'span 1' }}>
                <span
                  className="remaining-value"
                  style={{
                    fontWeight: 'bold',
                    color: remaining > 0 ? 'green' : 'red',
                  }}
                >
                  {remaining}
                </span>
              </div>
            </div>
          );
        })}
        <div className="table-total-row">
          <div className="total-cell" style={{ gridColumn: 'span 2' }}>
            TOTAL
          </div>
          <div className="total-cell" style={{ gridColumn: 'span 2' }}>
            {totals.totalNumberOfPieces}
          </div>
          <div className="total-cell" style={{ gridColumn: 'span 2' }}>
            -
          </div>
          <div className="total-cell" style={{ gridColumn: 'span 2' }}>
            {totals.totalRejectedPieces}
          </div>
          <div
            className="total-cell"
            style={{
              gridColumn: 'span 1',
              fontWeight: 'bold',
              color: totals.totalRemainingPieces > 0 ? 'green' : 'red',
            }}
          >
            {totals.totalRemainingPieces}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="main-container">
      {/* Breadcrumb ignores the `items` prop (it derives its trail from the route);
          reproduced verbatim from the bundle. */}
      <Breadcrumb
        items={[
          { label: 'Home', path: '/' },
          { label: 'Final Rejection at QC', path: '/final-rejection-qc' },
        ]}
      />
      <div className="form-container">
        <div className="form-header">
          <h1>Final Rejection at QC</h1>
          <p>Track rejected pieces from production - Today's Data</p>
        </div>
        {formData.rejectionEntries.length > 0 ? (
          <>
            {renderRejectionForm()}
            <div className="form-actions">
              <button
                className="btn btn-primary"
                onClick={handleSave}
                title="Save the rejection record"
              >
                💾 Save Record
              </button>
              <button
                className="btn btn-secondary"
                onClick={handleCancel}
                title="Cancel and go back to home"
              >
                ← Cancel
              </button>
            </div>
          </>
        ) : (
          <div className="empty-state">
            <p>
              No production data found for today. Please add data in Captive Production first.
            </p>
            <button
              className="btn btn-primary"
              onClick={() => navigate('/captive-production-750mt')}
            >
              Go to Captive Production 750MT
            </button>
          </div>
        )}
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
