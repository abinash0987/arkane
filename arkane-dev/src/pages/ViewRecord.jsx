import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import Breadcrumb from '../components/Breadcrumb.jsx';

// Views a single saved record (by :id) and displays all of its stored/calculated
// fields. Records come in three shapes: captive-production-750mt, final-rejection-qc,
// and the default batch record. Reconstructed from the shipped bundle (behavior-preserving).
export default function ViewRecord() {
  const navigate = useNavigate();
  const params = useParams();
  const { id } = params;
  const [record, setRecord] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (id) {
      loadRecord();
    } else {
      setError('No record ID provided');
      setLoading(false);
    }
  }, [id, params]);

  const loadRecord = async () => {
    try {
      setLoading(true);
      setError(null);
      const timeoutPromise = new Promise((resolve, reject) =>
        setTimeout(() => reject(new Error('Loading timeout')), 10000),
      );
      const loadPromise = window.electronAPI.loadRecords();
      const result = await Promise.race([loadPromise, timeoutPromise]);
      if (result.success) {
        const decodedId = decodeURIComponent(id);
        let found = result.records.find((r) => r.id === id);
        if (!found) {
          found = result.records.find((r) => r.id === decodedId);
        }
        if (!found) {
          found = result.records.find(
            (r) =>
              r.captiveSerialNumber === id ||
              r.batchNumber === id ||
              r.rejectionSerialNumber === id ||
              r.captiveSerialNumber === decodedId ||
              r.batchNumber === decodedId ||
              r.rejectionSerialNumber === decodedId,
          );
        }
        if (!found) {
          found = result.records.find(
            (r) =>
              (r.captiveSerialNumber && r.captiveSerialNumber.includes(id)) ||
              (r.batchNumber && r.batchNumber.includes(id)) ||
              (r.rejectionSerialNumber && r.rejectionSerialNumber.includes(id)) ||
              (r.id && r.id.includes(id)),
          );
        }
        if (found) {
          if (!found.id) {
            found.id = found.captiveSerialNumber || found.batchNumber || `record_${Date.now()}`;
          }
          setRecord(found);
        } else {
          setError('Record not found');
          toast.error('Record not found');
        }
      } else {
        setError(result.error);
        toast.error('Failed to load record: ' + result.error);
      }
    } catch {
      setError('Failed to load record');
      toast.error('Failed to load record');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (value) => new Date(value).toLocaleString();

  const formatCategory = (value) =>
    value ? value.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) : '-';

  if (loading)
    return (
      <div className="main-container">
        <div className="header-nav">
          <h1>View Record</h1>
          <button onClick={() => navigate('/records')} className="back-btn">
            ← Back to Records
          </button>
        </div>
        <div className="content">
          <div className="loading">Loading record...</div>
        </div>
        <ToastContainer />
      </div>
    );

  if (error || !record)
    return (
      <div className="main-container">
        <div className="header-nav">
          <h1>View Record</h1>
          <button onClick={() => navigate('/records')} className="back-btn">
            ← Back to Records
          </button>
        </div>
        <div className="content">
          <div className="error-message">
            <div className="error-icon">❌</div>
            <h3>Record Not Found</h3>
            <p>The record you're looking for doesn't exist or has been deleted.</p>
            <button onClick={() => navigate('/records')} className="btn btn-primary">
              Back to Records Manager
            </button>
          </div>
        </div>
        <ToastContainer />
      </div>
    );

  // Captive-production (750MT) record details.
  function renderCaptiveDetails() {
    return (
      <>
        <div className="detail-section">
          <h3 className="section-title">📋 General Information</h3>
          <div className="detail-grid">
            <div className="detail-item">
              <span className="detail-label">Captive Serial Number:</span>
              <span className="detail-value">{record.captiveSerialNumber || '-'}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Shift:</span>
              <span className="detail-value">{record.shift || '-'}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Operator Name:</span>
              <span className="detail-value">{record.operatorName || '-'}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Category:</span>
              <span className="detail-value">{formatCategory(record.category)}</span>
            </div>
          </div>
        </div>

        {record.multiLogEntries && record.multiLogEntries.length > 0 && (
          <div className="detail-section">
            <h3 className="section-title">🔥 Multi Log Heater Input</h3>
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Batch Number</th>
                    <th>Weight of Log (kg)</th>
                    <th>No of Logs Used</th>
                    <th>Total Weight (kg)</th>
                  </tr>
                </thead>
                <tbody>
                  {record.multiLogEntries.map((entry, idx) => (
                    <tr key={idx}>
                      <td>{entry.batchNumber || '-'}</td>
                      <td>{entry.weightOfLog || '0'}</td>
                      <td>{entry.numberOfLogsUsed || '0'}</td>
                      <td>{entry.totalWeight || '0'}</td>
                    </tr>
                  ))}
                </tbody>
                {record.totals && record.totals.totalMultiLogWeight && (
                  <tfoot>
                    <tr>
                      <td colSpan="3">
                        <strong>Total:</strong>
                      </td>
                      <td>
                        <strong>{record.totals.totalMultiLogWeight} kg</strong>
                      </td>
                    </tr>
                  </tfoot>
                )}
              </table>
            </div>
          </div>
        )}

        {record.pressOperations && record.pressOperations.length > 0 && (
          <div className="detail-section">
            <h3 className="section-title">⚙️ Press Operations</h3>
            {record.pressOperations.map((op, idx) => (
              <div className="press-operation" key={idx}>
                <h4>
                  Operation {idx + 1}: {op.dieNo || 'Unnamed'}
                </h4>
                <div className="detail-grid">
                  <div className="detail-item">
                    <span className="detail-label">Start Time:</span>
                    <span className="detail-value">{op.timeIn || '-'}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">End Time:</span>
                    <span className="detail-value">{op.timeOut || '-'}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Time Taken:</span>
                    <span className="detail-value">{op.timeTaken || '-'} minutes</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Input Size:</span>
                    <span className="detail-value">{op.inputBillet?.size || '-'} mm</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Input Weight/Piece:</span>
                    <span className="detail-value">{op.inputBillet?.weightPerPiece || '-'} kg</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Input Pieces:</span>
                    <span className="detail-value">{op.inputBillet?.numberOfPieces || '-'}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Input Total Weight:</span>
                    <span className="detail-value">{op.inputBillet?.totalWeight || '-'} kg</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Output Length/Piece:</span>
                    <span className="detail-value">{op.outputQuality?.lengthPerPiece || '-'} mm</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Output Weight/Piece:</span>
                    <span className="detail-value">{op.outputQuality?.weightPerPiece || '-'} kg</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Output Pieces:</span>
                    <span className="detail-value">{op.outputQuality?.numberOfPieces || '-'}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Output Total Weight:</span>
                    <span className="detail-value">{op.outputQuality?.totalWeight || '-'} kg</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Recovery:</span>
                    <span className="detail-value">{op.recovery || '-'}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {record.backEndWork && (
          <div className="detail-section">
            <h3 className="section-title">🔧 Back End Work</h3>
            <div className="detail-grid">
              <div className="detail-item">
                <span className="detail-label">Thickness:</span>
                <span className="detail-value">{record.backEndWork.thickness || '-'}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Factor:</span>
                <span className="detail-value">{record.backEndWork.factor || '-'}</span>
              </div>
            </div>
          </div>
        )}

        {record.totals && (
          <div className="detail-section">
            <h3 className="section-title">📊 Totals</h3>
            <div className="detail-grid">
              <div className="detail-item">
                <span className="detail-label">Total Multi Log Weight:</span>
                <span className="detail-value">{record.totals.totalMultiLogWeight || '-'} kg</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Total Input Weight:</span>
                <span className="detail-value">{record.totals.totalInputWeight || '-'} kg</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Total Output Weight:</span>
                <span className="detail-value">{record.totals.totalOutputWeight || '-'} kg</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Total Input Pieces:</span>
                <span className="detail-value">{record.totals.totalInputPieces || '-'}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Average Recovery:</span>
                <span className="detail-value">{record.totals.averageRecovery || '-'}%</span>
              </div>
            </div>
          </div>
        )}
      </>
    );
  }

  // Final-rejection-at-QC record details.
  function renderRejectionDetails() {
    return (
      <>
        <div className="detail-section">
          <h3 className="section-title">❌ Rejection Summary</h3>
          <div className="detail-grid">
            <div className="detail-item">
              <span className="detail-label">Serial Number:</span>
              <span className="detail-value">{record.rejectionSerialNumber || '-'}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Total Pieces from Production:</span>
              <span className="detail-value">{record.totalNumberOfPieces || 0}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Total Rejected Pieces:</span>
              <span className="detail-value" style={{ color: 'red', fontWeight: 'bold' }}>
                {record.totalRejectedPieces || 0}
              </span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Total Remaining Pieces:</span>
              <span className="detail-value" style={{ color: 'green', fontWeight: 'bold' }}>
                {record.totalRemainingPieces || 0}
              </span>
            </div>
          </div>
        </div>

        {record.rejectionEntries && record.rejectionEntries.length > 0 && (
          <div className="detail-section">
            <h3 className="section-title">📊 Rejection Details</h3>
            <div className="table-responsive">
              <table className="detail-table">
                <thead>
                  <tr>
                    <th>DIE No/Name</th>
                    <th>Total PCS</th>
                    <th>LENGTH/PCS</th>
                    <th>Rejected PCS</th>
                    <th>Remaining</th>
                  </tr>
                </thead>
                <tbody>
                  {record.rejectionEntries.map((entry, idx) => {
                    const remaining =
                      (parseInt(entry.numberOfPieces) || 0) - (parseInt(entry.rejectedPieces) || 0);
                    return (
                      <tr key={idx}>
                        <td>{entry.dieNo || '-'}</td>
                        <td>{entry.numberOfPieces || 0}</td>
                        <td>{entry.lengthPerPiece || '-'}</td>
                        <td style={{ color: 'red', fontWeight: 'bold' }}>
                          {entry.rejectedPieces || 0}
                        </td>
                        <td style={{ color: remaining > 0 ? 'green' : 'red', fontWeight: 'bold' }}>
                          {remaining}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </>
    );
  }

  // Default batch record details (quick/full entry records).
  function renderBatchDetails() {
    return (
      <>
        <div className="detail-section">
          <h3 className="section-title">📋 Basic Information</h3>
          <div className="detail-grid">
            <div className="detail-item">
              <span className="detail-label">Batch Number:</span>
              <span className="detail-value">{record.batchNumber || '-'}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Fuel Oil:</span>
              <span className="detail-value">{record.fuelOil || '-'}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Category:</span>
              <span className="detail-value">{formatCategory(record.category)}</span>
            </div>
          </div>
        </div>

        <div className="detail-section">
          <h3 className="section-title">🧪 Material Composition</h3>
          <div className="detail-grid">
            <div className="detail-item">
              <span className="detail-label">Aluminium Scrap:</span>
              <span className="detail-value">{record.aluminiumScrap || '-'} kg</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Silicon:</span>
              <span className="detail-value">{record.silicon || '-'} kg</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Magnesium:</span>
              <span className="detail-value">{record.magnesium || '-'} kg</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Manganese:</span>
              <span className="detail-value">{record.manganese || '-'} kg</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Copper:</span>
              <span className="detail-value">{record.copper || '-'} kg</span>
            </div>
          </div>
        </div>

        <div className="detail-section">
          <h3 className="section-title">📏 Log Specifications</h3>
          <div className="detail-grid">
            <div className="detail-item">
              <span className="detail-label">Log Length (Feet):</span>
              <span className="detail-value">{record.logLengthFeet || '-'}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Log Length (Inches):</span>
              <span className="detail-value">{record.logLengthInches || '-'}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Number of Logs:</span>
              <span className="detail-value">{record.numberOfLogs || '-'}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Total Log Weight:</span>
              <span className="detail-value">{record.totalLogWeight || '-'} kg</span>
            </div>
          </div>
        </div>

        <div className="detail-section">
          <h3 className="section-title">♻️ Waste & Recovery</h3>
          <div className="detail-grid">
            <div className="detail-item">
              <span className="detail-label">Slag:</span>
              <span className="detail-value">{record.slag || '-'} kg</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Iron Waste:</span>
              <span className="detail-value">{record.ironWaste || '-'} kg</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Weight Loss:</span>
              <span className="detail-value">{record.weightLoss || '-'} kg</span>
            </div>
          </div>
        </div>

        <div className="detail-section">
          <h3 className="section-title">📊 Recovery Percentages</h3>
          <div className="detail-grid">
            <div className="detail-item">
              <span className="detail-label">Weight Loss Recovery:</span>
              <span className="detail-value">{record.weightLossRecovery || '-'}%</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Aluminium Recovery:</span>
              <span className="detail-value">{record.aluminiumRecovery || '-'}%</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Slag Recovery:</span>
              <span className="detail-value">{record.slagRecovery || '-'}%</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Iron Recovery:</span>
              <span className="detail-value">{record.ironRecovery || '-'}%</span>
            </div>
          </div>
        </div>

        <div className="detail-section">
          <h3 className="section-title">📝 Additional Information</h3>
          <div className="detail-grid">
            <div className="detail-item">
              <span className="detail-label">Fuel Consumption:</span>
              <span className="detail-value">{record.fuelConsumption || '-'} Kg/Ton</span>
            </div>
            {record.additionalMaterials && record.additionalMaterials.length > 0 && (
              <div className="detail-item full-width">
                <span className="detail-label">Additional Materials:</span>
                <div className="additional-materials-list">
                  {record.additionalMaterials.map((material, idx) => (
                    <div className="material-item" key={idx}>
                      <span className="material-name">{material.name}:</span>
                      <span className="material-weight">{material.weight} kg</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </>
    );
  }

  return (
    <div className="main-container">
      <Breadcrumb currentPage="View Record" />
      <div className="content">
        <div className="record-header">
          <div className="record-title">
            <h2>
              {record.type === 'captive-production-750mt'
                ? `Captive Serial: ${record.captiveSerialNumber || 'N/A'}`
                : record.type === 'final-rejection-qc'
                  ? `Rejection Serial: ${record.rejectionSerialNumber || 'N/A'}`
                  : `Batch: ${record.batchNumber || 'N/A'}`}
            </h2>
            <span className="record-category">{formatCategory(record.category)}</span>
          </div>
          <div className="record-meta">
            <div className="meta-item">
              <span className="meta-label">Created:</span>
              <span className="meta-value">{formatDate(record.timestamp)}</span>
            </div>
            {record.lastModified && (
              <div className="meta-item">
                <span className="meta-label">Modified:</span>
                <span className="meta-value">{formatDate(record.lastModified)}</span>
              </div>
            )}
          </div>
        </div>

        <div className="record-details-grid">
          {record.type === 'captive-production-750mt'
            ? renderCaptiveDetails()
            : record.type === 'final-rejection-qc'
              ? renderRejectionDetails()
              : renderBatchDetails()}
        </div>

        <div className="record-actions">
          <button onClick={() => navigate('/records')} className="btn btn-secondary">
            ← Back to Records
          </button>
          <button
            onClick={() => {
              const details =
                record.type === 'captive-production-750mt'
                  ? `Captive Serial: ${record.captiveSerialNumber || 'N/A'}
Shift: ${record.shift || 'N/A'}
Operator: ${record.operatorName || 'N/A'}
Date: ${formatDate(record.timestamp)}
Category: ${formatCategory(record.category)}`
                  : record.type === 'final-rejection-qc'
                    ? `Rejection Serial: ${record.rejectionSerialNumber || 'N/A'}
Total Rejected: ${record.totalRejectedPieces || 0}
Total Remaining: ${record.totalRemainingPieces || 0}
Date: ${formatDate(record.timestamp)}`
                    : `Batch: ${record.batchNumber || 'N/A'}
Date: ${formatDate(record.timestamp)}
Category: ${formatCategory(record.category)}`;
              navigator.clipboard.writeText(details);
              toast.success('Record details copied to clipboard!');
            }}
            className="btn btn-info"
          >
            📋 Copy Details
          </button>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
}
