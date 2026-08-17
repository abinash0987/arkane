import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import Breadcrumb from '../components/Breadcrumb.jsx';
// Toastify styles are already bundled into ./index.css (imported in main.jsx)

// Settings page: delete password, backup configuration, and password-protected
// per-category batch information (diameter / per-foot / per-inch weights).
// Reconstructed from the shipped bundle (behavior-preserving).

export default function Settings() {
  const navigate = useNavigate();
  const [settings, setSettings] = useState({
    deletePassword: '',
    autoBackup: false,
    backupInterval: 7,
    backupLocation: '',
    batchInfo: {
      'quick-entry-127': {
        diameter: 127,
        perFeetWeight: 10.42,
        perInchWeight: 0.87,
      },
      'quick-entry-114': {
        diameter: 114,
        perFeetWeight: 8.4,
        perInchWeight: 0.7,
      },
      'full-entry-114': {
        diameter: 114,
        perFeetWeight: 8.4,
        perInchWeight: 0.7,
      },
      'full-entry-127': {
        diameter: 127,
        perFeetWeight: 10.42,
        perInchWeight: 0.87,
      },
    },
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [creatingBackup, setCreatingBackup] = useState(false);
  const [restoring, setRestoring] = useState(false);
  const [showBatchModal, setShowBatchModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState('');
  const [batchData, setBatchData] = useState({});
  const [batchPassword, setBatchPassword] = useState('');
  const [batchError, setBatchError] = useState('');

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      setLoading(true);
      const res = await window.electronAPI.getSettings();
      if (res.success) {
        const next = {
          ...res.settings,
          batchInfo: res.settings.batchInfo || {
            'quick-entry-127': {
              diameter: 127,
              perFeetWeight: 10.42,
              perInchWeight: 0.87,
            },
            'quick-entry-114': {
              diameter: 114,
              perFeetWeight: 8.4,
              perInchWeight: 0.7,
            },
            'full-entry-114': {
              diameter: 114,
              perFeetWeight: 8.4,
              perInchWeight: 0.7,
            },
            'full-entry-127': {
              diameter: 127,
              perFeetWeight: 10.42,
              perInchWeight: 0.87,
            },
          },
        };
        setSettings(next);
      } else {
        toast.error('Failed to load settings: ' + res.error);
      }
    } catch (err) {
      toast.error('Error loading settings');
      console.error('Error loading settings:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveSettings = async () => {
    try {
      setSaving(true);
      const res = await window.electronAPI.saveSettings(settings);
      if (res.success) {
        toast.success('✅ Settings saved successfully!');
      } else {
        toast.error('❌ Failed to save settings: ' + res.error);
      }
    } catch (err) {
      toast.error('❌ Error saving settings');
      console.error('Error saving settings:', err);
    } finally {
      setSaving(false);
    }
  };

  const updateSetting = (field, value) => {
    setSettings((prev) => ({ ...prev, [field]: value }));
  };

  const openBatchEdit = (category) => {
    setEditingCategory(category);
    setBatchData(settings.batchInfo[category]);
    setBatchPassword('');
    setBatchError('');
    setShowBatchModal(true);
  };

  const updateBatchData = (field, value) => {
    setBatchData((prev) => ({ ...prev, [field]: value }));
  };

  const saveBatchInfo = async () => {
    if (!batchPassword) {
      setBatchError('Password is required');
      return;
    }
    try {
      const res = await window.electronAPI.updateBatchInfo(
        { [editingCategory]: batchData },
        batchPassword,
      );
      if (res.success) {
        setSettings((prev) => ({ ...prev, batchInfo: res.settings.batchInfo }));
        setShowBatchModal(false);
        toast.success('✅ Batch information updated successfully!');
      } else {
        setBatchError(res.error);
      }
    } catch (err) {
      setBatchError('Error updating batch information');
      console.error('Error updating batch info:', err);
    }
  };

  const closeBatchModal = () => {
    setShowBatchModal(false);
    setEditingCategory('');
    setBatchData({});
    setBatchPassword('');
    setBatchError('');
  };

  const selectBackupLocation = async () => {
    try {
      const res = await window.electronAPI.selectBackupDirectory();
      if (res.success) {
        setSettings((prev) => ({ ...prev, backupLocation: res.directoryPath }));
        toast.success('✅ Backup location selected: ' + res.directoryPath);
      } else {
        toast.error('❌ ' + res.error);
      }
    } catch (err) {
      toast.error('❌ Error selecting backup location');
      console.error('Error selecting backup location:', err);
    }
  };

  const handleCreateBackup = async () => {
    if (!settings.backupLocation) {
      toast.error('❌ Please select a backup location first');
      return;
    }
    try {
      setCreatingBackup(true);
      const res = await window.electronAPI.createBackup(settings.backupLocation);
      if (res.success) {
        toast.success(`✅ Backup created successfully!

Location: ${res.backupPath}
Records: ${res.totalRecords}
Time: ${new Date(res.timestamp).toLocaleString()}`);
      } else {
        toast.error('❌ ' + res.error);
      }
    } catch (err) {
      toast.error('❌ Error creating backup');
      console.error('Error creating backup:', err);
    } finally {
      setCreatingBackup(false);
    }
  };

  const handleRestoreBackup = async () => {
    try {
      setRestoring(true);
      const res = await window.electronAPI.selectBackupDirectory();
      if (res.success) {
        const restore = await window.electronAPI.restoreBackup(res.directoryPath);
        if (restore.success) {
          toast.success(`✅ Backup restored successfully!

Backup from: ${new Date(restore.backupInfo.timestamp).toLocaleString()}
Records: ${restore.backupInfo.totalRecords}
Current data backed up to: ${restore.currentBackupPath}`);
          await loadSettings();
        } else {
          toast.error('❌ ' + restore.error);
        }
      } else {
        toast.error('❌ ' + res.error);
      }
    } catch (err) {
      toast.error('❌ Error restoring backup');
      console.error('Error restoring backup:', err);
    } finally {
      setRestoring(false);
    }
  };

  if (loading) {
    return (
      <div className="main-container">
        <Breadcrumb currentPage="Settings" />
        <div className="content">
          <div className="loading">Loading settings...</div>
        </div>
        <ToastContainer />
      </div>
    );
  }

  return (
    <div className="main-container">
      <Breadcrumb currentPage="Settings" />
      <div className="content">
        <div className="section-title">Application Settings</div>

        <div className="form-section">
          <div className="section-subtitle">🔒 Security Settings</div>
          <div className="form-grid">
            <div className="form-label">Delete Password</div>
            <input
              type="password"
              className="form-input"
              placeholder="Enter password for deleting records"
              value={settings.deletePassword}
              onChange={(e) => updateSetting('deletePassword', e.target.value)}
            />
            <div className="form-unit">Required to delete records</div>
          </div>
          <div className="form-note">
            <strong>Note:</strong>
            {' This password is required to delete any records from the system. Keep it secure and remember it, as there\'s no way to recover deleted records.'}
          </div>
        </div>

        <div className="form-section">
          <div className="section-subtitle">💾 Backup & Restore</div>
          <div className="form-grid">
            <div className="form-label">Backup Location</div>
            <input
              type="text"
              className="form-input"
              placeholder="Select backup location (D:, E:, etc.)"
              value={settings.backupLocation}
              readOnly={true}
            />
            <button className="btn btn-secondary" onClick={selectBackupLocation}>
              📁 Select Location
            </button>
          </div>
          <div className="form-note">
            <strong>Important:</strong>
            {' Backup location cannot be on C drive. Please select a different drive (D:, E:, etc.) for data safety.'}
          </div>
          <div className="form-grid">
            <div className="form-label">Auto Backup</div>
            <div className="checkbox-container">
              <input
                type="checkbox"
                id="autoBackup"
                checked={settings.autoBackup}
                onChange={(e) => updateSetting('autoBackup', e.target.checked)}
                className="checkbox-input"
              />
              <label htmlFor="autoBackup" className="checkbox-label">
                Enable automatic backups
              </label>
            </div>
            <div className="form-unit" />
          </div>
          <div className="form-grid">
            <div className="form-label">Backup Interval</div>
            <select
              className="form-input"
              value={settings.backupInterval}
              onChange={(e) => updateSetting('backupInterval', parseInt(e.target.value))}
              disabled={!settings.autoBackup}
            >
              <option value={1}>Daily</option>
              <option value={7}>Weekly</option>
              <option value={30}>Monthly</option>
            </select>
            <div className="form-unit">days</div>
          </div>
          <div className="backup-actions">
            <button
              className="btn btn-primary"
              onClick={handleCreateBackup}
              disabled={creatingBackup || !settings.backupLocation}
            >
              {creatingBackup ? 'Creating Backup...' : '💾 Create Backup Now'}
            </button>
            <button className="btn btn-warning" onClick={handleRestoreBackup} disabled={restoring}>
              {restoring ? 'Restoring...' : '🔄 Restore from Backup'}
            </button>
          </div>
          <div className="form-note">
            <strong>Backup Info:</strong>
            {' Creates a complete backup of all records and settings. Restore will replace current data with backup data (current data will be backed up first).'}
          </div>
        </div>

        <div className="form-section">
          <div className="section-subtitle">📏 Batch Information Settings</div>
          <div className="form-note">
            <strong>⚠️ Password Required:</strong>
            {' You need the delete password to edit batch information.'}
          </div>
          <div className="batch-info-grid">
            {Object.entries(settings.batchInfo || {}).map(([category, info]) => (
              <div className="batch-info-card" key={category}>
                <div className="batch-info-header">
                  <h4>
                    {category.replace(/-/g, ' ').replace(/\b\w/g, (ch) => ch.toUpperCase())}
                  </h4>
                  <button
                    className="btn btn-sm btn-primary"
                    onClick={() => openBatchEdit(category)}
                  >
                    ✏️ Edit
                  </button>
                </div>
                <div className="batch-info-content">
                  <div>
                    <strong>Diameter:</strong>
                    {' Ø'}
                    {info.diameter}
                    {' mm'}
                  </div>
                  <div>
                    <strong>Per Feet Weight:</strong>
                    {' '}
                    {info.perFeetWeight}
                    {' kg'}
                  </div>
                  <div>
                    <strong>Per Inch Weight:</strong>
                    {' '}
                    {info.perInchWeight}
                    {' kg'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="form-actions">
          <button className="btn btn-secondary" onClick={() => navigate('/')}>
            Cancel
          </button>
          <button className="btn btn-info" onClick={() => navigate('/backup-manager')}>
            💾 Backup Manager
          </button>
          <button className="btn btn-primary" onClick={handleSaveSettings} disabled={saving}>
            {saving ? 'Saving...' : 'Save Settings'}
          </button>
        </div>

        <div className="info-box">
          <div className="info-icon">ℹ️</div>
          <div className="info-content">
            <h4>Default Delete Password</h4>
            <p>
              The default delete password is <strong>admin123</strong>. Please change it to a
              secure password for production use.
            </p>
          </div>
        </div>
      </div>

      {showBatchModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>
                ✏️ Edit Batch Information -{' '}
                {editingCategory.replace(/-/g, ' ').replace(/\b\w/g, (ch) => ch.toUpperCase())}
              </h3>
              <button className="modal-close" onClick={closeBatchModal}>
                ×
              </button>
            </div>
            <div className="modal-body">
              <div className="form-grid">
                <div className="form-label">Diameter (mm)</div>
                <input
                  type="number"
                  className="form-input"
                  value={batchData.diameter || ''}
                  onChange={(e) => updateBatchData('diameter', parseFloat(e.target.value))}
                  min="1"
                  step="0.1"
                />
                <div className="form-unit">mm</div>
              </div>
              <div className="form-grid">
                <div className="form-label">Per Feet Weight</div>
                <input
                  type="number"
                  className="form-input"
                  value={batchData.perFeetWeight || ''}
                  onChange={(e) => updateBatchData('perFeetWeight', parseFloat(e.target.value))}
                  min="0.1"
                  step="0.01"
                />
                <div className="form-unit">kg</div>
              </div>
              <div className="form-grid">
                <div className="form-label">Per Inch Weight</div>
                <input
                  type="number"
                  className="form-input"
                  value={batchData.perInchWeight || ''}
                  onChange={(e) => updateBatchData('perInchWeight', parseFloat(e.target.value))}
                  min="0.01"
                  step="0.01"
                />
                <div className="form-unit">kg</div>
              </div>
              <div className="form-grid">
                <div className="form-label">Password</div>
                <input
                  type="password"
                  className="form-input"
                  value={batchPassword}
                  onChange={(e) => setBatchPassword(e.target.value)}
                  placeholder="Enter delete password"
                />
                <div className="form-unit" />
              </div>
              {batchError && <div className="error-message">❌ {batchError}</div>}
            </div>
            <div className="modal-actions">
              <button className="btn btn-secondary" onClick={closeBatchModal}>
                Cancel
              </button>
              <button className="btn btn-primary" onClick={saveBatchInfo}>
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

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
