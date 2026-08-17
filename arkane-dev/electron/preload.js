const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  // Basic test function
  sayHello: () => 'Hello from preload!',
  
  // Data management functions
  saveRecord: (recordData, category) => ipcRenderer.invoke('save-record', recordData, category),
  loadRecords: () => ipcRenderer.invoke('load-records'),
  loadRecordsByCategory: (category) => ipcRenderer.invoke('load-records-by-category', category),
  deleteRecord: (recordId, category) => ipcRenderer.invoke('delete-record', recordId, category),
  updateRecord: (recordId, updatedData, category) => ipcRenderer.invoke('update-record', recordId, updatedData, category),
  
  // Category management
  getCategories: () => ipcRenderer.invoke('get-categories'),
  
  // Settings management
  getSettings: () => ipcRenderer.invoke('get-settings'),
  saveSettings: (settings) => ipcRenderer.invoke('save-settings', settings),
  updateBatchInfo: (newBatchInfo, password) => ipcRenderer.invoke('update-batch-info', newBatchInfo, password),
  
  // Export functions
  exportToCSV: (records) => ipcRenderer.invoke('export-to-csv', records),
  exportToExcel: (records) => ipcRenderer.invoke('export-to-excel', records),
  
  // Utility functions
  getDataDirectory: () => ipcRenderer.invoke('get-data-directory'),
  copyToClipboard: (text) => ipcRenderer.invoke('copy-to-clipboard', text),
  createCategoryDirectories: () => ipcRenderer.invoke('create-category-directories'),
  
  // Backup functions
  selectBackupDirectory: () => ipcRenderer.invoke('select-backup-directory'),
  createBackup: (backupPath) => ipcRenderer.invoke('create-backup', backupPath),
  restoreBackup: (backupPath) => ipcRenderer.invoke('restore-backup', backupPath),
  scanAvailableBackups: (backupLocation) => ipcRenderer.invoke('scan-available-backups', backupLocation),
  deleteBackup: (backupPath) => ipcRenderer.invoke('delete-backup', backupPath),
});
