import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import Breadcrumb from '../components/Breadcrumb.jsx';
// Toastify styles are already bundled into ./index.css (imported in main.jsx)

// Records Manager: table, search/type/category filtering, pagination, delete (password from
// settings.deletePassword), and CSV/Excel export. View navigates to /view-record/:id.
// Reconstructed from the shipped bundle (behavior-preserving).
export default function Records() {
  const navigate = useNavigate();
  const location = useLocation();

  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [recordToDelete, setRecordToDelete] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deletePassword, setDeletePassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [categories, setCategories] = useState([]);
  const [filterCategory, setFilterCategory] = useState('all');
  const [dataDirectory, setDataDirectory] = useState('');
  const [showDataPathModal, setShowDataPathModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [recordsPerPage] = useState(10);

  useEffect(() => {
    loadRecords();
    loadCategories();
    loadDataDirectory();
    const filterParam = new URLSearchParams(location.search).get('filter');
    if (filterParam) setFilterCategory(filterParam);
  }, [location.search]);

  const loadRecords = async () => {
    try {
      setLoading(true);
      const res = await window.electronAPI.loadRecords();
      if (res.success) {
        setRecords(res.records);
      } else {
        setError(res.error);
        toast.error('Failed to load records: ' + res.error);
      }
    } catch {
      setError('Failed to load records');
      toast.error('Failed to load records');
    } finally {
      setLoading(false);
    }
  };

  const loadCategories = async () => {
    try {
      const res = await window.electronAPI.getCategories();
      if (res.success) setCategories(res.categories);
    } catch {}
  };

  const loadDataDirectory = async () => {
    try {
      const res = await window.electronAPI.getDataDirectory();
      setDataDirectory(res.directoryPath);
    } catch {}
  };

  const openDeleteModal = (record) => {
    setRecordToDelete(record);
    setShowDeleteModal(true);
    setDeletePassword('');
    setShowPassword(false);
  };

  const confirmDelete = async () => {
    try {
      const settingsRes = await window.electronAPI.getSettings();
      if (!settingsRes.success) {
        toast.error('Failed to load settings: ' + settingsRes.error);
        return;
      }
      const requiredPassword = settingsRes.settings.deletePassword || 'admin123';
      if (deletePassword !== requiredPassword) {
        toast.error('❌ Incorrect password. Please try again.');
        setDeletePassword('');
        return;
      }
      const res = await window.electronAPI.deleteRecord(recordToDelete.id, recordToDelete.category);
      if (res.success) {
        setRecords((prev) => prev.filter((rec) => rec.id !== recordToDelete.id));
        setShowDeleteModal(false);
        setRecordToDelete(null);
        setDeletePassword('');
        setShowPassword(false);
        toast.success('✅ Record deleted successfully!');
      } else {
        toast.error('❌ Failed to delete record: ' + res.error);
      }
    } catch {
      toast.error('❌ Error deleting record');
    }
  };

  const exportCSV = async () => {
    try {
      const res = await window.electronAPI.exportToCSV(records);
      if (res.success) {
        toast.success(`✅ Records exported to CSV successfully!
File saved at: ${res.filePath}`);
      } else {
        toast.error('❌ Failed to export CSV: ' + res.error);
      }
    } catch {
      toast.error('❌ Error exporting CSV');
    }
  };

  const exportExcel = async () => {
    try {
      const res = await window.electronAPI.exportToExcel(records);
      if (res.success) {
        toast.success(`✅ Records exported to Excel successfully!
File saved at: ${res.filePath}`);
      } else {
        toast.error('❌ Failed to export Excel: ' + res.error);
      }
    } catch {
      toast.error('❌ Error exporting Excel');
    }
  };

  const filteredRecords = records.filter((record) => {
    const matchesSearch =
      record.batchNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.rejectionSerialNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.captiveSerialNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.timestamp?.includes(searchTerm) ||
      record.fuelOil?.includes(searchTerm);
    const matchesType =
      filterType === 'all' ||
      record.type === 'final-rejection-qc' ||
      record.type === 'captive-production-750mt' ||
      record.type === 'captive-production-1100mt' ||
      (filterType === '127' && record.batchNumber?.includes('127')) ||
      (filterType === '114' && record.batchNumber?.includes('114'));
    const matchesCategory = filterCategory === 'all' || record.category === filterCategory;
    return matchesSearch && matchesType && matchesCategory;
  });

  const indexOfLastRecord = currentPage * recordsPerPage;
  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  const currentRecords = filteredRecords.slice(indexOfFirstRecord, indexOfLastRecord);
  const totalPages = Math.ceil(filteredRecords.length / recordsPerPage);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, filterType, filterCategory]);

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const formatDate = (timestamp) => new Date(timestamp).toLocaleString();

  if (loading) {
    return (
      <div className="main-container">
        <div className="header-nav">
          <h1>Records Manager</h1>
          <button onClick={() => navigate('/')} className="back-btn">
            ← Back to Home
          </button>
        </div>
        <div className="content">
          <div className="loading">Loading records...</div>
        </div>
        <ToastContainer />
      </div>
    );
  }

  return (
    <div className="main-container">
      <Breadcrumb currentPage="Records Manager" />
      <div className="content">
        <div className="controls-section">
          <div className="search-filter">
            <input
              type="text"
              placeholder="Search by batch number, date, or fuel oil..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Records</option>
              <option value="127">Ø127 Records</option>
              <option value="114">Ø114 Records</option>
            </select>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Categories</option>
              {categories.map((cat) => (
                <option value={cat.name} key={cat.name}>
                  {cat.displayName} ({cat.recordCount})
                </option>
              ))}
            </select>
          </div>
          <div className="export-buttons">
            <button onClick={exportCSV} className="btn btn-secondary">
              📊 Export to CSV
            </button>
            <button onClick={exportExcel} className="btn btn-secondary">
              📈 Export to Excel
            </button>
            <button onClick={loadRecords} className="btn btn-primary">
              🔄 Refresh
            </button>
            {false}
          </div>
        </div>

        <div className="records-count">
          Showing {indexOfFirstRecord + 1}-{Math.min(indexOfLastRecord, filteredRecords.length)} of{' '}
          {filteredRecords.length} records (Page {currentPage} of {totalPages})
        </div>

        <div className="records-table-container">
          <table className="records-table">
            <thead>
              <tr>
                <th>Serial/Batch</th>
                <th>Category</th>
                <th>Date</th>
                <th>Details</th>
                <th>Total Weight</th>
                <th>Recovery</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentRecords.length === 0 ? (
                <tr>
                  <td colSpan="7" className="no-records">
                    {records.length === 0
                      ? 'No records found. Create your first record!'
                      : 'No records match your search criteria.'}
                  </td>
                </tr>
              ) : (
                currentRecords.map((record) => (
                  <tr key={record.id}>
                    <td>
                      {record.type === 'captive-production-750mt'
                        ? record.captiveSerialNumber || '-'
                        : record.type === 'final-rejection-qc'
                          ? record.rejectionSerialNumber || '-'
                          : record.batchNumber || '-'}
                    </td>
                    <td>
                      {record.category
                        ? record.category
                            .replace(/-/g, ' ')
                            .replace(/\b\w/g, (ch) => ch.toUpperCase())
                        : '-'}
                    </td>
                    <td>{formatDate(record.timestamp)}</td>
                    <td>
                      {record.type === 'captive-production-750mt'
                        ? record.shift || '-'
                        : record.type === 'final-rejection-qc'
                          ? `Rej: ${record.totalRejectedPieces || 0}`
                          : record.fuelOil || '-'}
                    </td>
                    <td>
                      {record.type === 'captive-production-750mt'
                        ? record.totals?.totalMultiLogWeight
                          ? `${record.totals.totalMultiLogWeight} kg`
                          : '-'
                        : record.type === 'final-rejection-qc'
                          ? '-'
                          : record.totalLogWeight
                            ? `${record.totalLogWeight} kg`
                            : '-'}
                    </td>
                    <td>
                      {record.type === 'captive-production-750mt'
                        ? record.totals?.averageRecovery
                          ? `${record.totals.averageRecovery}%`
                          : '-'
                        : record.type === 'final-rejection-qc'
                          ? `Rem: ${record.totalRemainingPieces || 0}`
                          : record.aluminiumRecovery
                            ? `${record.aluminiumRecovery}%`
                            : '-'}
                    </td>
                    <td className="actions">
                      <button
                        onClick={() => navigate(`/view-record/${encodeURIComponent(record.id)}`)}
                        className="btn btn-small btn-info"
                        title="View record details"
                      >
                        👁️ View
                      </button>
                      <button
                        onClick={() => openDeleteModal(record)}
                        className="btn btn-small btn-danger"
                        title="Delete record"
                      >
                        🗑️ Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="pagination">
            <button
              onClick={() => paginate(currentPage - 1)}
              disabled={currentPage === 1}
              className="btn btn-secondary pagination-btn"
            >
              ← Previous
            </button>
            <div className="page-numbers">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNumber) => (
                <button
                  key={pageNumber}
                  onClick={() => paginate(pageNumber)}
                  className={`btn pagination-btn ${
                    currentPage === pageNumber ? 'btn-primary' : 'btn-secondary'
                  }`}
                >
                  {pageNumber}
                </button>
              ))}
            </div>
            <button
              onClick={() => paginate(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="btn btn-secondary pagination-btn"
            >
              Next →
            </button>
          </div>
        )}

        {showDeleteModal && recordToDelete && (
          <DeleteModal
            record={recordToDelete}
            password={deletePassword}
            showPassword={showPassword}
            onPasswordChange={setDeletePassword}
            onShowPasswordChange={setShowPassword}
            onConfirm={confirmDelete}
            onCancel={() => {
              setShowDeleteModal(false);
              setRecordToDelete(null);
              setDeletePassword('');
              setShowPassword(false);
            }}
          />
        )}

        {showDataPathModal && (
          <DataPathModal dataDirectory={dataDirectory} onClose={() => setShowDataPathModal(false)} />
        )}
      </div>

      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </div>
  );
}

// Delete confirmation modal with password entry (source fn `Ly`).
function DeleteModal({
  record,
  password,
  showPassword,
  onPasswordChange,
  onShowPasswordChange,
  onConfirm,
  onCancel,
}) {
  return (
    <div className="modal-overlay">
      <div className="modal delete-modal">
        <div className="modal-header">
          <h2>🗑️ Delete Record</h2>
          <button onClick={onCancel} className="modal-close">
            ×
          </button>
        </div>
        <div className="modal-body">
          <div className="delete-warning">
            <div className="warning-icon">⚠️</div>
            <p>
              <strong>Are you sure you want to delete this record?</strong>
            </p>
            <p>This action cannot be undone.</p>
          </div>
          <div className="record-details">
            <p>
              <strong>Batch Number:</strong> {record.batchNumber}
            </p>
            <p>
              <strong>Date:</strong> {new Date(record.timestamp).toLocaleString()}
            </p>
            <p>
              <strong>Category:</strong>{' '}
              {record.category
                ? record.category.replace(/-/g, ' ').replace(/\b\w/g, (ch) => ch.toUpperCase())
                : '-'}
            </p>
          </div>
          <div className="password-section">
            <label htmlFor="delete-password">Enter Delete Password:</label>
            <div className="password-input-container">
              <input
                id="delete-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => onPasswordChange(e.target.value)}
                placeholder="Enter password to confirm deletion"
                className="form-input"
                autoFocus
              />
              <button
                type="button"
                onClick={() => onShowPasswordChange(!showPassword)}
                className="password-toggle-btn"
                title={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? '👁️' : '👁️‍🗨️'}
              </button>
            </div>
          </div>
        </div>
        <div className="modal-footer">
          <button onClick={onCancel} className="btn btn-secondary">
            Cancel
          </button>
          <button onClick={onConfirm} className="btn btn-danger" disabled={!password.trim()}>
            Delete Record
          </button>
        </div>
      </div>
    </div>
  );
}

// Data storage location modal with copy-to-clipboard (source fn `My`).
function DataPathModal({ dataDirectory, onClose }) {
  const copyPath = async () => {
    try {
      const res = await window.electronAPI.copyToClipboard(dataDirectory);
      if (res.success) {
        toast.success('✅ Data path copied to clipboard!');
      } else {
        toast.error('❌ Failed to copy path to clipboard');
      }
    } catch {
      toast.error('❌ Error copying path to clipboard');
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal data-path-modal">
        <div className="modal-header">
          <h2>📁 Data Storage Location</h2>
          <button onClick={onClose} className="modal-close">
            ×
          </button>
        </div>
        <div className="modal-body">
          <div className="data-path-info">
            <p>
              <strong>Your data is stored in the following directory:</strong>
            </p>
            <div className="path-display">
              <code>{dataDirectory}</code>
            </div>
            <p className="path-instructions">
              You can copy this path and paste it in File Explorer to view your saved files. The
              directory contains separate folders for each category of records.
            </p>
          </div>
        </div>
        <div className="modal-footer">
          <button onClick={onClose} className="btn btn-secondary">
            Close
          </button>
          <button onClick={copyPath} className="btn btn-primary">
            📋 Copy Path
          </button>
        </div>
      </div>
    </div>
  );
}
