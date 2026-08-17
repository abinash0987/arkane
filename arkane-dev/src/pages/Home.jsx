import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
// Toastify styles are already bundled into ./index.css (imported in main.jsx)

// Home dashboard: entry shortcuts, data-management cards, system actions, and live stats.
// Reconstructed from the shipped bundle (behavior-preserving).
export default function Home() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalRecords: 0,
    todayRecords: 0,
    totalWeight: 0,
    averageRecovery: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      setLoading(true);
      const res = await window.electronAPI.loadRecords();
      if (res.success) {
        const records = res.records;
        const today = new Date().toDateString();
        const total = records.length;
        const todayCount = records.filter(
          (r) => new Date(r.timestamp).toDateString() === today,
        ).length;
        const weight = records.reduce((sum, r) => sum + (parseFloat(r.totalLogWeight) || 0), 0);
        const avgRecovery =
          records.length > 0
            ? records.reduce((sum, r) => sum + (parseFloat(r.aluminiumRecovery) || 0), 0) /
              records.length
            : 0;
        setStats({
          totalRecords: total,
          todayRecords: todayCount,
          totalWeight: Math.round(weight * 100) / 100,
          averageRecovery: Math.round(avgRecovery * 100) / 100,
        });
      }
    } catch (err) {
      console.error('Error loading stats:', err);
      toast.error('Failed to load statistics');
    } finally {
      setLoading(false);
    }
  };

  const handleEntryClick = (type, diameter) => {
    console.log(`${type} entry with diameter ${diameter} clicked`);
    if (type === 'quick' && diameter === '127') navigate('/quick-entry-127');
    else if (type === 'quick' && diameter === '114') navigate('/quick-entry-114');
    else if (type === 'full' && diameter === '114') navigate('/full-entry-114');
    else if (type === 'full' && diameter === '127') navigate('/full-entry-127');
    else toast.info(`Opening ${type} entry form for Ø${diameter} material`);
  };

  const handleAction = (action) => {
    console.log(`${action} action clicked`);
    switch (action) {
      case 'reports':
        navigate('/records');
        break;
      case 'settings':
        navigate('/settings');
        break;
      case 'backup':
        navigate('/backup');
        break;
      default:
        break;
    }
  };

  return (
    <div className="main-container">
      <div className="header">
        <div className="header-content">
          <div className="logo-container">
            <img src="./logo.svg" alt="Arkane Logo" className="app-logo" />
          </div>
          <div className="header-text">
            <h1>Raw Material Management</h1>
            <p>Material tracking and inventory control system</p>
          </div>
        </div>
      </div>

      <div className="content">
        <div className="section-title">Raw Material Input</div>
        <div className="entry-grid">
          <div className="entry-card">
            <div className="entry-header">
              <div className="entry-icon">⚡</div>
              <div className="entry-title">Quick Entry</div>
            </div>
            <div className="entry-description">Fast data entry for quick calculations</div>
            <div className="diameter-buttons">
              <button className="diameter-btn" onClick={() => handleEntryClick('quick', '127')}>
                Ø127
              </button>
              <button className="diameter-btn" onClick={() => handleEntryClick('quick', '114')}>
                Ø114
              </button>
            </div>
          </div>

          <div className="entry-card">
            <div className="entry-header">
              <div className="entry-icon">📝</div>
              <div className="entry-title">Full Entry</div>
            </div>
            <div className="entry-description">Complete data entry with detailed calculations</div>
            <div className="diameter-buttons">
              <button className="diameter-btn" onClick={() => handleEntryClick('full', '114')}>
                Ø114
              </button>
              <button className="diameter-btn" onClick={() => handleEntryClick('full', '127')}>
                Ø127
              </button>
            </div>
          </div>

          <div className="entry-card">
            <div className="entry-header">
              <div className="entry-icon">🏭</div>
              <div className="entry-title">Captive Production</div>
            </div>
            <div className="entry-description">
              Production tracking with Multi Log Heater Input and Press Operations
            </div>
            <div className="diameter-buttons">
              <button className="diameter-btn" onClick={() => navigate('/captive-production-750mt')}>
                750MT
              </button>
              <button className="diameter-btn" onClick={() => navigate('/captive-production-1100mt')}>
                1100MT
              </button>
            </div>
          </div>

          <div className="entry-card">
            <div className="entry-header">
              <div className="entry-icon">❌</div>
              <div className="entry-title">Final Rejection at QC</div>
            </div>
            <div className="entry-description">
              Track rejected pieces from production quality checks
            </div>
            <div className="diameter-buttons">
              <button
                className="diameter-btn"
                onClick={() => navigate('/final-rejection-qc')}
                style={{ width: '100%' }}
              >
                Open Rejection Form
              </button>
            </div>
          </div>

          <div className="entry-card">
            <div className="entry-header">
              <div className="entry-icon">📦</div>
              <div className="entry-title">Final Production Entry</div>
            </div>
            <div className="entry-description">Create bundles and manage final output inventory</div>
            <div className="diameter-buttons">
              <button
                className="diameter-btn"
                onClick={() => navigate('/final-production')}
                style={{ width: '100%' }}
              >
                Open Final Production
              </button>
            </div>
          </div>
        </div>

        <div className="section-title">Data Management</div>
        <div className="entry-grid">
          <div className="entry-card" onClick={() => navigate('/records')}>
            <div className="entry-title">
              <span className="entry-icon">📊</span>
              Manage Records
            </div>
            <div className="entry-description">View, edit, delete, and export all saved records</div>
          </div>
          <div className="entry-card" onClick={() => handleAction('backup')}>
            <div className="entry-title">
              <span className="entry-icon">💾</span>
              Backup & Restore
            </div>
            <div className="entry-description">Create backups and restore data from files</div>
          </div>
        </div>

        <div className="section-title">System Actions</div>
        <div className="action-grid">
          <button className="action-btn" onClick={() => handleAction('reports')}>
            <span className="action-icon">📈</span>
            Reports & Analytics
          </button>
          <button className="action-btn" onClick={() => handleAction('settings')}>
            <span className="action-icon">⚙️</span>
            Settings
          </button>
        </div>

        <div className="section-title">System Overview</div>
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number">{loading ? '...' : stats.totalRecords}</div>
            <div className="stat-label">Total Records</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{loading ? '...' : stats.todayRecords}</div>
            <div className="stat-label">Today's Entries</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{loading ? '...' : stats.totalWeight}</div>
            <div className="stat-label">Total Weight (Kg)</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{loading ? '...' : stats.averageRecovery}</div>
            <div className="stat-label">Avg Recovery (%)</div>
          </div>
        </div>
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
