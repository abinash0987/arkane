import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import Breadcrumb from '../components/Breadcrumb.jsx';
// Toastify styles are already bundled into ./index.css (imported in main.jsx)

// Backup & Restore Manager: select a backup directory (must not be on C:),
// create/scan/restore/delete backups, and manage auto-backup settings.
// Reconstructed from the shipped bundle (behavior-preserving).
export default function Backup() {
  useNavigate();

  const [settings, setSettings] = useState({
    deletePassword: '',
    autoBackup: false,
    backupInterval: 7,
    backupLocation: '',
  });
  const [backups, setBackups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [restoring, setRestoring] = useState(false);
  const [scanning, setScanning] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  useEffect(() => {
    if (settings.backupLocation && settings.backupLocation.trim() !== '' && !loading) {
      scanBackups();
    }
  }, [settings.backupLocation, loading]);

  const loadSettings = async () => {
    try {
      setLoading(true);
      const res = await window.electronAPI.getSettings();
      if (res.success) {
        setSettings(res.settings);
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

  const scanBackups = async () => {
    if (settings.backupLocation) {
      if (!window.electronAPI?.scanAvailableBackups) {
        toast.error('❌ Backup scanning function not available');
        return;
      }
      try {
        setScanning(true);
        const res = await window.electronAPI.scanAvailableBackups(settings.backupLocation);
        if (res.success) {
          setBackups(res.backups);
        } else {
          toast.error('❌ ' + (res.error || 'Unknown error scanning backups'));
        }
      } catch (err) {
        toast.error('❌ Error scanning backups: ' + err.message);
        console.error('Error scanning backups:', err);
      } finally {
        setScanning(false);
      }
    }
  };

  const createBackup = async () => {
    if (!settings.backupLocation) {
      toast.error('❌ Please select a backup location first');
      return;
    }
    try {
      setCreating(true);
      const res = await window.electronAPI.createBackup(settings.backupLocation);
      if (res.success) {
        toast.success(`✅ Backup created successfully!

Location: ${res.backupPath}
Records: ${res.totalRecords}
Time: ${new Date(res.timestamp).toLocaleString()}`);
        await scanBackups();
      } else {
        toast.error('❌ ' + res.error);
      }
    } catch (err) {
      toast.error('❌ Error creating backup');
      console.error('Error creating backup:', err);
    } finally {
      setCreating(false);
    }
  };

  const restoreBackup = async (backupPath) => {
    try {
      setRestoring(true);
      const res = await window.electronAPI.restoreBackup(backupPath);
      if (res.success) {
        toast.success(`✅ Backup restored successfully!

Backup from: ${new Date(res.backupInfo.timestamp).toLocaleString()}
Records: ${res.backupInfo.totalRecords}
Current data backed up to: ${res.currentBackupPath}`);
        await scanBackups();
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

  const deleteBackup = async (backupPath) => {
    if (
      confirm('Are you sure you want to delete this backup? This action cannot be undone.')
    ) {
      try {
        const res = await window.electronAPI.deleteBackup(backupPath);
        if (res.success) {
          toast.success('✅ Backup deleted successfully!');
          await scanBackups();
        } else {
          toast.error('❌ ' + res.error);
        }
      } catch (err) {
        toast.error('❌ Error deleting backup');
        console.error('Error deleting backup:', err);
      }
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  if (loading) {
    return (
      <div className="main-container">
        <Breadcrumb currentPage="Backup Manager" />
        <div className="content">
          <div className="loading">Loading backup manager...</div>
        </div>
        <ToastContainer />
      </div>
    );
  }

  return (
    <div className="main-container">
      <Breadcrumb currentPage="Backup Manager" />
      <div className="content">
        <div className="section-title">Backup & Restore Management</div>

        <div className="form-section">
          <div className="section-subtitle">📁 Backup Location</div>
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
            <strong>Important:</strong> Backup location cannot be on C drive. Please select a
            different drive (D:, E:, etc.) for data safety.
          </div>
        </div>

        <div className="form-section">
          <div className="section-subtitle">💾 Create New Backup</div>
          <div className="backup-actions">
            <button
              className="btn btn-primary"
              onClick={createBackup}
              disabled={creating || !settings.backupLocation}
            >
              {creating ? 'Creating Backup...' : '💾 Create Backup Now'}
            </button>
            <button
              className="btn btn-secondary"
              onClick={scanBackups}
              disabled={scanning || !settings.backupLocation}
            >
              {scanning ? 'Scanning...' : '🔄 Refresh Backup List'}
            </button>
          </div>
        </div>

        <div className="form-section">
          <div className="section-subtitle">📋 Available Backups</div>
          {settings.backupLocation ? (
            backups.length === 0 ? (
              <div className="info-box">
                <div className="info-icon">📁</div>
                <div className="info-content">
                  <h4>No Backups Found</h4>
                  <p>
                    No backups found in the selected location. Create your first backup to get
                    started.
                  </p>
                </div>
              </div>
            ) : (
              <div className="backups-list">
                {backups.map((backup, index) => (
                  <div className="backup-item" key={index}>
                    <div className="backup-info">
                      <div className="backup-header">
                        <h4>Backup from {new Date(backup.timestamp).toLocaleString()}</h4>
                        <span className="backup-size">{formatFileSize(backup.size)}</span>
                      </div>
                      <div className="backup-details">
                        <p>
                          <strong>Records:</strong> {backup.totalRecords}
                        </p>
                        <p>
                          <strong>Location:</strong> {backup.path}
                        </p>
                        <p>
                          <strong>Categories:</strong> {backup.categories.join(', ')}
                        </p>
                      </div>
                    </div>
                    <div className="backup-actions">
                      <button
                        className="btn btn-warning btn-small"
                        onClick={() => restoreBackup(backup.path)}
                        disabled={restoring}
                      >
                        {restoring ? 'Restoring...' : '🔄 Restore'}
                      </button>
                      <button
                        className="btn btn-danger btn-small"
                        onClick={() => deleteBackup(backup.path)}
                      >
                        🗑️ Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )
          ) : (
            <div className="info-box">
              <div className="info-icon">ℹ️</div>
              <div className="info-content">
                <h4>No Backup Location Set</h4>
                <p>Please select a backup location to view available backups.</p>
              </div>
            </div>
          )}
        </div>

        <div className="form-section">
          <div className="section-subtitle">⚙️ Auto Backup Settings</div>
          <div className="form-grid">
            <div className="form-label">Auto Backup</div>
            <div className="checkbox-container">
              <input
                type="checkbox"
                id="autoBackup"
                checked={settings.autoBackup}
                onChange={(e) =>
                  setSettings((prev) => ({ ...prev, autoBackup: e.target.checked }))
                }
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
              onChange={(e) =>
                setSettings((prev) => ({ ...prev, backupInterval: parseInt(e.target.value) }))
              }
              disabled={!settings.autoBackup}
            >
              <option value={1}>Daily</option>
              <option value={7}>Weekly</option>
              <option value={30}>Monthly</option>
            </select>
            <div className="form-unit">days</div>
          </div>
          <div className="form-actions">
            <button
              className="btn btn-primary"
              onClick={async () => {
                try {
                  const res = await window.electronAPI.saveSettings(settings);
                  if (res.success) {
                    toast.success('✅ Auto backup settings saved!');
                  } else {
                    toast.error('❌ Failed to save settings: ' + res.error);
                  }
                } catch {
                  toast.error('❌ Error saving settings');
                }
              }}
            >
              Save Auto Backup Settings
            </button>
          </div>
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
