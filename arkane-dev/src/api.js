// Thin wrapper around the preload-exposed window.electronAPI bridge.
// Mirrors electron/preload.js exactly. Import from here in components so the
// IPC surface lives in one place and is easy to mock during web-only dev.

const api = (typeof window !== 'undefined' && window.electronAPI) || {};

export const electronAPI = api;

// Data
export const saveRecord = (recordData, category) => api.saveRecord(recordData, category);
export const loadRecords = () => api.loadRecords();
export const loadRecordsByCategory = (category) => api.loadRecordsByCategory(category);
export const deleteRecord = (recordId, category) => api.deleteRecord(recordId, category);
export const updateRecord = (recordId, updatedData, category) =>
  api.updateRecord(recordId, updatedData, category);

// Categories
export const getCategories = () => api.getCategories();

// Settings
export const getSettings = () => api.getSettings();
export const saveSettings = (settings) => api.saveSettings(settings);
export const updateBatchInfo = (newBatchInfo, password) => api.updateBatchInfo(newBatchInfo, password);

// Export
export const exportToCSV = (records) => api.exportToCSV(records);
export const exportToExcel = (records) => api.exportToExcel(records);

// Utilities
export const getDataDirectory = () => api.getDataDirectory();
export const copyToClipboard = (text) => api.copyToClipboard(text);
export const createCategoryDirectories = () => api.createCategoryDirectories();

// Backup
export const selectBackupDirectory = () => api.selectBackupDirectory();
export const createBackup = (backupPath) => api.createBackup(backupPath);
export const restoreBackup = (backupPath) => api.restoreBackup(backupPath);
export const scanAvailableBackups = (backupLocation) => api.scanAvailableBackups(backupLocation);
export const deleteBackup = (backupPath) => api.deleteBackup(backupPath);

export default api;
