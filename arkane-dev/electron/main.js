import { app, BrowserWindow, ipcMain, dialog, clipboard } from 'electron';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import XLSX from 'xlsx';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Data storage directory with better permission handling
let dataDir;
try {
  // Try Documents folder first (usually has better permissions)
  const documentsPath = app.getPath('documents');
  dataDir = path.join(documentsPath, 'ArkaneData');
  console.log('Using Documents path:', dataDir);
} catch (error) {
  console.error('Error getting Documents path, trying userData:', error);
  try {
    dataDir = path.join(app.getPath('userData'), 'data');
    console.log('Using userData path:', dataDir);
  } catch (userDataError) {
    console.error('Error getting userData path, using fallback:', userDataError);
    dataDir = path.join(process.env.APPDATA || process.env.HOME || __dirname, 'arkane-data');
    console.log('Using fallback path:', dataDir);
  }
}
const recordsFile = path.join(dataDir, 'records.json');

// Category-based storage directories
const getCategoryDir = (category) => {
    return path.join(dataDir, category);
};

const getCategoryRecordsFile = (category) => {
    return path.join(getCategoryDir(category), 'records.json');
};

// Ensure data directory exists with better error handling
function ensureDataDirectory() {
  console.log('Data directory path:', dataDir);
  console.log('User data path:', app.getPath('userData'));
  
  if (!fs.existsSync(dataDir)) {
    console.log('Creating data directory:', dataDir);
    try {
      fs.mkdirSync(dataDir, { recursive: true, mode: 0o755 });
      console.log('Data directory created successfully');
    } catch (error) {
      console.error('Error creating data directory:', error);
      // Try alternative path if permission denied
      if (error.code === 'EACCES' || error.code === 'EPERM') {
        console.log('Permission denied, trying alternative path...');
        const altDataDir = path.join(__dirname, 'data');
        console.log('Trying alternative path:', altDataDir);
        try {
          fs.mkdirSync(altDataDir, { recursive: true, mode: 0o755 });
          console.log('Alternative data directory created successfully');
          // Update dataDir to use alternative path
          dataDir = altDataDir;
        } catch (altError) {
          console.error('Error creating alternative directory:', altError);
          throw new Error(`Cannot create data directory: ${error.message}`);
        }
      } else {
        throw error;
      }
    }
  } else {
    console.log('Data directory already exists');
  }
}

// Initialize data storage
function initializeDataStorage() {
  ensureDataDirectory();
  
  // Create main records file if it doesn't exist
  if (!fs.existsSync(recordsFile)) {
    fs.writeFileSync(recordsFile, JSON.stringify([], null, 2));
  }
  
  // Create category directories and files
  const categories = ['quick-entry-127', 'quick-entry-114', 'full-entry-114', 'full-entry-127', 'captive-production-750mt', 'captive-production-1100mt', 'final-rejection-qc', 'final-production-entry'];
  categories.forEach(category => {
    const categoryDir = getCategoryDir(category);
    const categoryRecordsFile = getCategoryRecordsFile(category);
    
    if (!fs.existsSync(categoryDir)) {
      fs.mkdirSync(categoryDir, { recursive: true });
    }
    
    if (!fs.existsSync(categoryRecordsFile)) {
      fs.writeFileSync(categoryRecordsFile, JSON.stringify([], null, 2));
    }
  });
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    icon: path.join(__dirname, '../public/icon.ico'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
      webSecurity: false, // Allow loading local files
    },
  });

  if (process.env.VITE_DEV_SERVER_URL) {
    win.loadURL(process.env.VITE_DEV_SERVER_URL);
    win.webContents.openDevTools();
  } else {
    // For production build, load the index.html file
    const indexPath = path.join(__dirname, '../dist/index.html');
    win.loadFile(indexPath);
    
    // Enable dev tools for debugging
    // win.webContents.openDevTools();
  }

  // Handle navigation to prevent 404 errors with React Router
  win.webContents.on('will-navigate', (event, navigationUrl) => {
    const parsedUrl = new URL(navigationUrl);
    
    // If it's a file:// URL and not the main index.html, prevent navigation
    if (parsedUrl.protocol === 'file:' && !parsedUrl.pathname.endsWith('index.html')) {
      event.preventDefault();
    }
  });

  // Handle new window creation
  win.webContents.setWindowOpenHandler(({ url }) => {
    return { action: 'deny' };
  });

  // Handle webContents navigation
  win.webContents.on('did-fail-load', (event, errorCode, errorDescription, validatedURL) => {
    console.log('Failed to load:', validatedURL, errorDescription);
  });
}

// ===== IPC HANDLERS FOR DATA OPERATIONS =====

// Save record
ipcMain.handle('save-record', async (event, recordData, category = 'quick-entry-127') => {
  try {
    console.log('=== SAVE RECORD HANDLER ===');
    console.log('Save record called with category:', category);
    console.log('Record data type:', typeof recordData);
    console.log('Record data keys:', Object.keys(recordData));
    console.log('Full record data:', JSON.stringify(recordData, null, 2));
    ensureDataDirectory();
    
    // Use the provided category directly, don't override it
    const targetCategory = category;
    const categoryDir = getCategoryDir(targetCategory);
    const categoryRecordsFile = getCategoryRecordsFile(targetCategory);
    
    console.log('Category directory:', categoryDir);
    console.log('Category records file:', categoryRecordsFile);
    
    // Ensure category directory exists
    if (!fs.existsSync(categoryDir)) {
      console.log('Creating category directory:', categoryDir);
      try {
        fs.mkdirSync(categoryDir, { recursive: true, mode: 0o755 });
        console.log('Category directory created successfully');
      } catch (error) {
        console.error('Error creating category directory:', error);
        if (error.code === 'EACCES' || error.code === 'EPERM') {
          console.log('Permission denied for category directory, trying with different permissions...');
          try {
            fs.mkdirSync(categoryDir, { recursive: true, mode: 0o777 });
            console.log('Category directory created with relaxed permissions');
          } catch (permError) {
            console.error('Still cannot create directory:', permError);
            throw new Error(`Permission denied: Cannot create directory ${categoryDir}. Please run as administrator or check folder permissions.`);
          }
        } else {
          throw new Error(`Failed to create directory: ${error.message}`);
        }
      }
    } else {
      console.log('Category directory already exists');
    }
    
    // Read existing records for this category
    let records = [];
    if (fs.existsSync(categoryRecordsFile)) {
      const data = fs.readFileSync(categoryRecordsFile, 'utf8');
      records = JSON.parse(data);
    }
    
    // Add timestamp and ID to record
    // Use provided ID if available, otherwise generate one
    const recordId = recordData.id || Date.now().toString();
    const record = {
      id: recordId,
      timestamp: new Date().toISOString(),
      category: targetCategory,
      ...recordData
    };
    
    // Add to records
    records.push(record);
    console.log(`Saving record to category file: ${categoryRecordsFile}`);
    console.log(`Record data:`, JSON.stringify(record, null, 2));
    
    // Save back to category file
    fs.writeFileSync(categoryRecordsFile, JSON.stringify(records, null, 2));
    console.log(`✓ Record saved to category file`);
    
    // Also save to main records file for backward compatibility
    let mainRecords = [];
    if (fs.existsSync(recordsFile)) {
      const data = fs.readFileSync(recordsFile, 'utf8');
      mainRecords = JSON.parse(data);
    }
    mainRecords.push(record);
    console.log(`Saving record to main records file: ${recordsFile}`);
    fs.writeFileSync(recordsFile, JSON.stringify(mainRecords, null, 2));
    console.log(`✓ Record saved to main records file`);
    
    return { success: true, recordId: record.id, category: targetCategory };
  } catch (error) {
    console.error('Error saving record:', error);
    return { success: false, error: error.message };
  }
});

// Load all records from all categories
ipcMain.handle('load-records', async () => {
  try {
    ensureDataDirectory();
    
    const categories = ['quick-entry-127', 'quick-entry-114', 'full-entry-114', 'full-entry-127', 'captive-production-750mt', 'captive-production-1100mt', 'final-rejection-qc', 'final-production-entry'];
    let allRecords = [];
    
    console.log('Loading records from categories:', categories);
    
    for (const category of categories) {
      const categoryRecordsFile = getCategoryRecordsFile(category);
      console.log(`Checking category: ${category}`);
      console.log(`Category records file path: ${categoryRecordsFile}`);
      console.log(`File exists: ${fs.existsSync(categoryRecordsFile)}`);
      
      if (fs.existsSync(categoryRecordsFile)) {
        const data = fs.readFileSync(categoryRecordsFile, 'utf8');
        const records = JSON.parse(data);
        console.log(`Loaded ${records.length} records from ${category}`);
        
        // Add category information to each record if not already present
        const recordsWithCategory = records.map(record => ({
          ...record,
          category: record.category || category
        }));
        allRecords = [...allRecords, ...recordsWithCategory];
      } else {
        console.log(`File not found for category: ${category}`);
      }
    }
    
    console.log(`Total records loaded: ${allRecords.length}`);
    console.log('All records:', JSON.stringify(allRecords, null, 2));
    
    // Sort records by timestamp (newest first)
    allRecords.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    
    return { success: true, records: allRecords };
  } catch (error) {
    console.error('Error loading records:', error);
    return { success: false, error: error.message };
  }
});

// Load records by category
ipcMain.handle('load-records-by-category', async (event, category) => {
  try {
    ensureDataDirectory();
    
    const categoryDir = getCategoryDir(category);
    const categoryRecordsFile = getCategoryRecordsFile(category);
    
    // Ensure category directory exists
    if (!fs.existsSync(categoryDir)) {
      fs.mkdirSync(categoryDir, { recursive: true });
    }
    
    if (!fs.existsSync(categoryRecordsFile)) {
      return { success: true, records: [] };
    }
    
    const data = fs.readFileSync(categoryRecordsFile, 'utf8');
    const records = JSON.parse(data);
    
    return { success: true, records };
  } catch (error) {
    console.error('Error loading records by category:', error);
    return { success: false, error: error.message };
  }
});

// Get all categories with record counts
ipcMain.handle('get-categories', async () => {
  try {
    ensureDataDirectory();
    
    const categories = ['quick-entry-127', 'quick-entry-114', 'full-entry-114', 'full-entry-127', 'captive-production-750mt', 'captive-production-1100mt', 'final-rejection-qc'];
    const categoryStats = [];
    
    for (const category of categories) {
      const categoryDir = getCategoryDir(category);
      const categoryRecordsFile = getCategoryRecordsFile(category);
      
      // Ensure category directory exists
      if (!fs.existsSync(categoryDir)) {
        fs.mkdirSync(categoryDir, { recursive: true });
      }
      
      let recordCount = 0;
      
      if (fs.existsSync(categoryRecordsFile)) {
        const data = fs.readFileSync(categoryRecordsFile, 'utf8');
        const records = JSON.parse(data);
        recordCount = records.length;
      }
      
      categoryStats.push({
        name: category,
        displayName: category.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
        recordCount
      });
    }
    
    return { success: true, categories: categoryStats };
  } catch (error) {
    console.error('Error getting categories:', error);
    return { success: false, error: error.message };
  }
});

// Delete record
ipcMain.handle('delete-record', async (event, recordId, category) => {
  try {
    ensureDataDirectory();
    
    // If category is provided, delete from that specific category file
    if (category) {
      const categoryRecordsFile = getCategoryRecordsFile(category);
      if (fs.existsSync(categoryRecordsFile)) {
        const data = fs.readFileSync(categoryRecordsFile, 'utf8');
        let records = JSON.parse(data);
        
        // Filter out the record to delete
        records = records.filter(record => record.id !== recordId);
        
        // Save back to category file
        fs.writeFileSync(categoryRecordsFile, JSON.stringify(records, null, 2));
      }
    } else {
      // Fallback: search in all categories for the record
      const categories = ['quick-entry-127', 'quick-entry-114', 'full-entry-114', 'full-entry-127', 'captive-production-750mt', 'captive-production-1100mt', 'final-rejection-qc'];
      
      for (const cat of categories) {
        const categoryRecordsFile = getCategoryRecordsFile(cat);
        if (fs.existsSync(categoryRecordsFile)) {
          const data = fs.readFileSync(categoryRecordsFile, 'utf8');
          let records = JSON.parse(data);
          
          const recordIndex = records.findIndex(record => record.id === recordId);
          if (recordIndex !== -1) {
            // Found the record, remove it
            records.splice(recordIndex, 1);
            fs.writeFileSync(categoryRecordsFile, JSON.stringify(records, null, 2));
            break;
          }
        }
      }
    }
    
    return { success: true };
  } catch (error) {
    console.error('Error deleting record:', error);
    return { success: false, error: error.message };
  }
});

// Update record
ipcMain.handle('update-record', async (event, recordId, updatedData, category) => {
  try {
    ensureDataDirectory();
    
    // If category is provided, update in that specific category file
    if (category) {
      const categoryRecordsFile = getCategoryRecordsFile(category);
      if (fs.existsSync(categoryRecordsFile)) {
        const data = fs.readFileSync(categoryRecordsFile, 'utf8');
        let records = JSON.parse(data);
        
        // Find and update the record
        const recordIndex = records.findIndex(record => record.id === recordId);
        if (recordIndex !== -1) {
          records[recordIndex] = {
            ...records[recordIndex],
            ...updatedData,
            lastModified: new Date().toISOString()
          };
          
          // Save back to category file
          fs.writeFileSync(categoryRecordsFile, JSON.stringify(records, null, 2));
          
          return { success: true, record: records[recordIndex] };
        }
      }
    } else {
      // Fallback: search in all categories for the record
      const categories = ['quick-entry-127', 'quick-entry-114', 'full-entry-114', 'full-entry-127', 'captive-production-750mt', 'captive-production-1100mt', 'final-rejection-qc'];
      
      for (const cat of categories) {
        const categoryRecordsFile = getCategoryRecordsFile(cat);
        if (fs.existsSync(categoryRecordsFile)) {
          const data = fs.readFileSync(categoryRecordsFile, 'utf8');
          let records = JSON.parse(data);
          
          const recordIndex = records.findIndex(record => record.id === recordId);
          if (recordIndex !== -1) {
            // Found the record, update it
            records[recordIndex] = {
              ...records[recordIndex],
              ...updatedData,
              lastModified: new Date().toISOString()
            };
            
            // Save back to category file
            fs.writeFileSync(categoryRecordsFile, JSON.stringify(records, null, 2));
            
            return { success: true, record: records[recordIndex] };
          }
        }
      }
    }
    
    return { success: false, error: 'Record not found' };
  } catch (error) {
    console.error('Error updating record:', error);
    return { success: false, error: error.message };
  }
});

// Export data to CSV
ipcMain.handle('export-to-csv', async (event, records) => {
  try {
    const { filePath } = await dialog.showSaveDialog({
      title: 'Export Records to CSV',
      defaultPath: `arkane-records-${new Date().toISOString().split('T')[0]}.csv`,
      filters: [
        { name: 'CSV Files', extensions: ['csv'] },
        { name: 'All Files', extensions: ['*'] }
      ]
    });
    
    if (!filePath) {
      return { success: false, error: 'No file path selected' };
    }
    
    // Convert records to CSV format
    const csvHeaders = [
      'ID', 'Batch Number', 'Timestamp', 'Fuel Oil', 'Aluminium Scrap', 
      'Silicon', 'Magnesium', 'Manganese', 'Copper', 'Log Length (Feet)', 
      'Log Length (Inches)', 'Number of Logs', 'Total Log Weight', 'Slag', 
      'Iron Waste', 'Weight Loss', 'Weight Loss Recovery (%)', 
      'Aluminium Recovery (%)', 'Slag Recovery (%)', 'Iron Recovery (%)', 
      'Fuel Consumption (Kg/Ton)', 'Additional Materials'
    ];
    
    const csvRows = records.map(record => [
      record.id,
      record.batchNumber,
      record.timestamp,
      record.fuelOil,
      record.aluminiumScrap,
      record.silicon,
      record.magnesium,
      record.manganese,
      record.copper,
      record.logLengthFeet,
      record.logLengthInches,
      record.numberOfLogs,
      record.totalLogWeight,
      record.slag,
      record.ironWaste,
      record.weightLoss,
      record.weightLossRecovery,
      record.aluminiumRecovery,
      record.slagRecovery,
      record.ironRecovery,
      record.fuelConsumption,
      record.additionalMaterials ? JSON.stringify(record.additionalMaterials) : ''
    ]);
    
    const csvContent = [csvHeaders, ...csvRows]
      .map(row => row.map(cell => `"${cell || ''}"`).join(','))
      .join('\n');
    
    fs.writeFileSync(filePath, csvContent);
    
    return { success: true, filePath };
  } catch (error) {
    console.error('Error exporting to CSV:', error);
    return { success: false, error: error.message };
  }
});

// Export data to Excel (XLSX)
ipcMain.handle('export-to-excel', async (event, records) => {
  try {
    const { filePath } = await dialog.showSaveDialog({
      title: 'Export Records to Excel',
      defaultPath: `arkane-records-${new Date().toISOString().split('T')[0]}.xlsx`,
      filters: [
        { name: 'Excel Files', extensions: ['xlsx'] },
        { name: 'All Files', extensions: ['*'] }
      ]
    });
    
    if (!filePath) {
      return { success: false, error: 'No file path selected' };
    }
    
    // Prepare data for Excel
    const excelData = records.map(record => ({
      'ID': record.id,
      'Batch Number': record.batchNumber,
      'Timestamp': new Date(record.timestamp).toLocaleString(),
      'Category': record.category ? record.category.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) : '',
      'Fuel Oil': record.fuelOil || '',
      'Aluminium Scrap': record.aluminiumScrap || '',
      'Silicon': record.silicon || '',
      'Magnesium': record.magnesium || '',
      'Manganese': record.manganese || '',
      'Copper': record.copper || '',
      'Log Length (Feet)': record.logLengthFeet || '',
      'Log Length (Inches)': record.logLengthInches || '',
      'Number of Logs': record.numberOfLogs || '',
      'Total Log Weight': record.totalLogWeight || '',
      'Slag': record.slag || '',
      'Iron Waste': record.ironWaste || '',
      'Weight Loss': record.weightLoss || '',
      'Weight Loss Recovery (%)': record.weightLossRecovery || '',
      'Aluminium Recovery (%)': record.aluminiumRecovery || '',
      'Slag Recovery (%)': record.slagRecovery || '',
      'Iron Recovery (%)': record.ironRecovery || '',
      'Fuel Consumption (Kg/Ton)': record.fuelConsumption || '',
      'Additional Materials': record.additionalMaterials ? JSON.stringify(record.additionalMaterials) : ''
    }));
    
    // Create workbook and worksheet
    const workbook = XLSX.utils.book_new();
    const worksheet = XLSX.utils.json_to_sheet(excelData);
    
    // Set column widths for better readability
    const columnWidths = [
      { wch: 15 }, // ID
      { wch: 20 }, // Batch Number
      { wch: 25 }, // Timestamp
      { wch: 20 }, // Category
      { wch: 15 }, // Fuel Oil
      { wch: 20 }, // Aluminium Scrap
      { wch: 12 }, // Silicon
      { wch: 15 }, // Magnesium
      { wch: 15 }, // Manganese
      { wch: 12 }, // Copper
      { wch: 18 }, // Log Length (Feet)
      { wch: 18 }, // Log Length (Inches)
      { wch: 15 }, // Number of Logs
      { wch: 18 }, // Total Log Weight
      { wch: 12 }, // Slag
      { wch: 15 }, // Iron Waste
      { wch: 15 }, // Weight Loss
      { wch: 22 }, // Weight Loss Recovery (%)
      { wch: 22 }, // Aluminium Recovery (%)
      { wch: 18 }, // Slag Recovery (%)
      { wch: 18 }, // Iron Recovery (%)
      { wch: 25 }, // Fuel Consumption (Kg/Ton)
      { wch: 30 }  // Additional Materials
    ];
    worksheet['!cols'] = columnWidths;
    
    // Add worksheet to workbook
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Records');
    
    // Write to file
    XLSX.writeFile(workbook, filePath);
    
    return { success: true, filePath };
  } catch (error) {
    console.error('Error exporting to Excel:', error);
    return { success: false, error: error.message };
  }
});

// Get data directory path
ipcMain.handle('get-data-directory', () => {
  return { success: true, directoryPath: dataDir };
});

// Force create all category directories with permission handling
ipcMain.handle('create-category-directories', () => {
  try {
    console.log('Force creating all category directories...');
    console.log('Current data directory:', dataDir);
    ensureDataDirectory();
    
    const categories = ['quick-entry-127', 'quick-entry-114', 'full-entry-114', 'full-entry-127', 'captive-production-750mt', 'captive-production-1100mt', 'final-rejection-qc'];
    const results = [];
    
    categories.forEach(category => {
      const categoryDir = getCategoryDir(category);
      const categoryRecordsFile = getCategoryRecordsFile(category);
      
      console.log(`Creating directory for category: ${category}`);
      console.log(`Directory path: ${categoryDir}`);
      
      try {
        if (!fs.existsSync(categoryDir)) {
          fs.mkdirSync(categoryDir, { recursive: true, mode: 0o755 });
          console.log(`✅ Created directory: ${categoryDir}`);
          results.push({ category, status: 'created', path: categoryDir });
        } else {
          console.log(`✅ Directory already exists: ${categoryDir}`);
          results.push({ category, status: 'exists', path: categoryDir });
        }
        
        if (!fs.existsSync(categoryRecordsFile)) {
          fs.writeFileSync(categoryRecordsFile, JSON.stringify([], null, 2));
          console.log(`✅ Created records file: ${categoryRecordsFile}`);
        } else {
          console.log(`✅ Records file already exists: ${categoryRecordsFile}`);
        }
      } catch (error) {
        console.error(`❌ Error creating directory for ${category}:`, error);
        if (error.code === 'EACCES' || error.code === 'EPERM') {
          console.log('Trying with relaxed permissions...');
          try {
            fs.mkdirSync(categoryDir, { recursive: true, mode: 0o777 });
            console.log(`✅ Created directory with relaxed permissions: ${categoryDir}`);
            results.push({ category, status: 'created_with_relaxed_perms', path: categoryDir });
          } catch (permError) {
            console.error(`❌ Still cannot create directory: ${permError.message}`);
            results.push({ category, status: 'failed', error: permError.message, path: categoryDir });
          }
        } else {
          results.push({ category, status: 'failed', error: error.message, path: categoryDir });
        }
      }
    });
    
    const failed = results.filter(r => r.status === 'failed');
    if (failed.length > 0) {
      return { 
        success: false, 
        error: `Failed to create ${failed.length} directories. Please run as administrator.`,
        results,
        failed
      };
    }
    
    return { success: true, message: 'All category directories created successfully', results };
  } catch (error) {
    console.error('Error creating category directories:', error);
    return { success: false, error: error.message };
  }
});

// Copy text to clipboard
ipcMain.handle('copy-to-clipboard', async (event, text) => {
  try {
    clipboard.writeText(text);
    return { success: true };
  } catch (error) {
    console.error('Error copying to clipboard:', error);
    return { success: false, error: error.message };
  }
});

// Settings management
const settingsFile = path.join(dataDir, 'settings.json');

// Get settings
ipcMain.handle('get-settings', async () => {
  try {
    ensureDataDirectory();
    
    if (!fs.existsSync(settingsFile)) {
      // Create default settings
      const defaultSettings = {
        deletePassword: 'admin123',
        autoBackup: false,
        backupInterval: 7, // days
        backupLocation: '',
        batchInfo: {
          'quick-entry-127': {
            diameter: 127,
            perFeetWeight: 10.42,
            perInchWeight: 0.87
          },
          'quick-entry-114': {
            diameter: 114,
            perFeetWeight: 8.4,
            perInchWeight: 0.7
          },
          'full-entry-114': {
            diameter: 114,
            perFeetWeight: 8.4,
            perInchWeight: 0.7
          },
          'full-entry-127': {
            diameter: 127,
            perFeetWeight: 10.42,
            perInchWeight: 0.87
          }
        }
      };
      fs.writeFileSync(settingsFile, JSON.stringify(defaultSettings, null, 2));
      return { success: true, settings: defaultSettings };
    }
    
    const data = fs.readFileSync(settingsFile, 'utf8');
    const settings = JSON.parse(data);
    
    // Check if batchInfo exists, if not add it
    if (!settings.batchInfo) {
      settings.batchInfo = {
        'quick-entry-127': { diameter: 127, perFeetWeight: 10.42, perInchWeight: 0.87 },
        'quick-entry-114': { diameter: 114, perFeetWeight: 8.4, perInchWeight: 0.7 },
        'full-entry-114': { diameter: 114, perFeetWeight: 8.4, perInchWeight: 0.7 },
        'full-entry-127': { diameter: 127, perFeetWeight: 10.42, perInchWeight: 0.87 }
      };
      // Save the updated settings
      fs.writeFileSync(settingsFile, JSON.stringify(settings, null, 2));
    }
    
    return { success: true, settings };
  } catch (error) {
    console.error('Error getting settings:', error);
    return { success: false, error: error.message };
  }
});

// Save settings
ipcMain.handle('save-settings', async (event, newSettings) => {
  try {
    ensureDataDirectory();
    
    // Read existing settings
    let settings = {};
    if (fs.existsSync(settingsFile)) {
      const data = fs.readFileSync(settingsFile, 'utf8');
      settings = JSON.parse(data);
    }
    
    // Merge with new settings
    const updatedSettings = { ...settings, ...newSettings };
    
    // Save back to file
    fs.writeFileSync(settingsFile, JSON.stringify(updatedSettings, null, 2));
    
    return { success: true, settings: updatedSettings };
  } catch (error) {
    console.error('Error saving settings:', error);
    return { success: false, error: error.message };
  }
});

// Update batch info with password protection
ipcMain.handle('update-batch-info', async (event, newBatchInfo, password) => {
  try {
    ensureDataDirectory();
    
    // Read existing settings
    let settings = {};
    if (fs.existsSync(settingsFile)) {
      const data = fs.readFileSync(settingsFile, 'utf8');
      settings = JSON.parse(data);
    }
    
    // Verify password
    const correctPassword = settings.deletePassword || 'admin123';
    if (password !== correctPassword) {
      return { success: false, error: 'Incorrect password' };
    }
    
    // Update batch info
    const updatedSettings = { 
      ...settings, 
      batchInfo: { ...settings.batchInfo, ...newBatchInfo } 
    };
    
    // Save back to file
    fs.writeFileSync(settingsFile, JSON.stringify(updatedSettings, null, 2));
    
    return { success: true, settings: updatedSettings };
  } catch (error) {
    console.error('Error updating batch info:', error);
    return { success: false, error: error.message };
  }
});

// Select backup directory
ipcMain.handle('select-backup-directory', async () => {
  try {
    const result = await dialog.showOpenDialog({
      title: 'Select Backup Directory',
      properties: ['openDirectory', 'createDirectory'],
      buttonLabel: 'Select Folder'
    });
    
    if (!result.canceled && result.filePaths.length > 0) {
      const selectedPath = result.filePaths[0];
      
      // Check if the selected path is on C drive
      if (selectedPath.toLowerCase().startsWith('c:')) {
        return { 
          success: false, 
          error: 'Backup location cannot be on C drive. Please select a different drive (D:, E:, etc.)' 
        };
      }
      
      return { success: true, directoryPath: selectedPath };
    } else {
      return { success: false, error: 'No directory selected' };
    }
  } catch (error) {
    console.error('Error selecting backup directory:', error);
    return { success: false, error: error.message };
  }
});

// Create backup
ipcMain.handle('create-backup', async (event, backupPath) => {
  try {
    // Validate backup path
    if (!backupPath || backupPath.toLowerCase().startsWith('c:')) {
      return { 
        success: false, 
        error: 'Invalid backup location. Cannot backup to C drive.' 
      };
    }
    
    // Create backup directory if it doesn't exist
    if (!fs.existsSync(backupPath)) {
      fs.mkdirSync(backupPath, { recursive: true });
    }
    
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const backupDir = path.join(backupPath, `arkane-backup-${timestamp}`);
    
    // Create backup directory
    fs.mkdirSync(backupDir, { recursive: true });
    
    // Copy all data files
    const categories = ['quick-entry-127', 'quick-entry-114', 'full-entry-114', 'full-entry-127', 'captive-production-750mt', 'captive-production-1100mt', 'final-rejection-qc'];
    
    for (const category of categories) {
      const categoryDir = getCategoryDir(category);
      const categoryBackupDir = path.join(backupDir, category);
      
      if (fs.existsSync(categoryDir)) {
        // Create category directory in backup
        fs.mkdirSync(categoryBackupDir, { recursive: true });
        
        // Copy category records file
        const categoryRecordsFile = getCategoryRecordsFile(category);
        if (fs.existsSync(categoryRecordsFile)) {
          const backupRecordsFile = path.join(categoryBackupDir, 'records.json');
          fs.copyFileSync(categoryRecordsFile, backupRecordsFile);
        }
      }
    }
    
    // Copy main records file
    if (fs.existsSync(recordsFile)) {
      const backupRecordsFile = path.join(backupDir, 'records.json');
      fs.copyFileSync(recordsFile, backupRecordsFile);
    }
    
    // Copy settings file
    if (fs.existsSync(settingsFile)) {
      const backupSettingsFile = path.join(backupDir, 'settings.json');
      fs.copyFileSync(settingsFile, backupSettingsFile);
    }
    
    // Create backup info file
    const backupInfo = {
      timestamp: new Date().toISOString(),
      version: '1.0.0',
      categories: categories,
      totalRecords: 0,
      backupLocation: backupDir
    };
    
    // Count total records
    let totalRecords = 0;
    if (fs.existsSync(recordsFile)) {
      const data = fs.readFileSync(recordsFile, 'utf8');
      const records = JSON.parse(data);
      totalRecords = records.length;
    }
    backupInfo.totalRecords = totalRecords;
    
    const backupInfoFile = path.join(backupDir, 'backup-info.json');
    fs.writeFileSync(backupInfoFile, JSON.stringify(backupInfo, null, 2));
    
    return { 
      success: true, 
      backupPath: backupDir,
      totalRecords,
      timestamp: backupInfo.timestamp
    };
  } catch (error) {
    console.error('Error creating backup:', error);
    return { success: false, error: error.message };
  }
});

// Restore backup
ipcMain.handle('restore-backup', async (event, backupPath) => {
  try {
    // Validate backup path
    if (!backupPath || !fs.existsSync(backupPath)) {
      return { success: false, error: 'Invalid backup path' };
    }
    
    // Check if it's a valid backup directory
    const backupInfoFile = path.join(backupPath, 'backup-info.json');
    if (!fs.existsSync(backupInfoFile)) {
      return { success: false, error: 'Invalid backup directory. Missing backup-info.json' };
    }
    
    // Read backup info
    const backupInfoData = fs.readFileSync(backupInfoFile, 'utf8');
    const backupInfo = JSON.parse(backupInfoData);
    
    // Create backup of current data before restoring
    const currentBackupDir = path.join(dataDir, `pre-restore-backup-${new Date().toISOString().replace(/[:.]/g, '-')}`);
    fs.mkdirSync(currentBackupDir, { recursive: true });
    
    // Backup current data
    if (fs.existsSync(recordsFile)) {
      fs.copyFileSync(recordsFile, path.join(currentBackupDir, 'records.json'));
    }
    if (fs.existsSync(settingsFile)) {
      fs.copyFileSync(settingsFile, path.join(currentBackupDir, 'settings.json'));
    }
    
    // Restore main records
    const backupRecordsFile = path.join(backupPath, 'records.json');
    if (fs.existsSync(backupRecordsFile)) {
      fs.copyFileSync(backupRecordsFile, recordsFile);
    }
    
    // Restore settings
    const backupSettingsFile = path.join(backupPath, 'settings.json');
    if (fs.existsSync(backupSettingsFile)) {
      fs.copyFileSync(backupSettingsFile, settingsFile);
    }
    
    // Restore category data
    const categories = ['quick-entry-127', 'quick-entry-114', 'full-entry-114', 'full-entry-127', 'captive-production-750mt', 'captive-production-1100mt', 'final-rejection-qc'];
    for (const category of categories) {
      const categoryBackupDir = path.join(backupPath, category);
      const categoryDir = getCategoryDir(category);
      const categoryRecordsFile = getCategoryRecordsFile(category);
      
      if (fs.existsSync(categoryBackupDir)) {
        // Create category directory if it doesn't exist
        if (!fs.existsSync(categoryDir)) {
          fs.mkdirSync(categoryDir, { recursive: true });
        }
        
        // Restore category records
        const backupCategoryRecordsFile = path.join(categoryBackupDir, 'records.json');
        if (fs.existsSync(backupCategoryRecordsFile)) {
          fs.copyFileSync(backupCategoryRecordsFile, categoryRecordsFile);
        }
      }
    }
    
    return { 
      success: true, 
      backupInfo,
      currentBackupPath: currentBackupDir
    };
  } catch (error) {
    console.error('Error restoring backup:', error);
    return { success: false, error: error.message };
  }
});

// Scan available backups
ipcMain.handle('scan-available-backups', async (event, backupLocation) => {
  try {
    if (!backupLocation) {
      return { success: true, backups: [] };
    }
    
    if (!fs.existsSync(backupLocation)) {
      return { success: true, backups: [] };
    }
    
    const backups = [];
    const items = fs.readdirSync(backupLocation);
    
    for (const item of items) {
      const itemPath = path.join(backupLocation, item);
      const stats = fs.statSync(itemPath);
      
      if (stats.isDirectory() && item.startsWith('arkane-backup-')) {
        const backupInfoFile = path.join(itemPath, 'backup-info.json');
        
        if (fs.existsSync(backupInfoFile)) {
          try {
            const backupInfoData = fs.readFileSync(backupInfoFile, 'utf8');
            const backupInfo = JSON.parse(backupInfoData);
            
            // Calculate total size of backup
            let totalSize = 0;
            const calculateDirSize = (dirPath) => {
              const items = fs.readdirSync(dirPath);
              for (const subItem of items) {
                const subItemPath = path.join(dirPath, subItem);
                const subStats = fs.statSync(subItemPath);
                if (subStats.isDirectory()) {
                  calculateDirSize(subItemPath);
                } else {
                  totalSize += subStats.size;
                }
              }
            };
            calculateDirSize(itemPath);
            
            backups.push({
              path: itemPath,
              timestamp: backupInfo.timestamp,
              totalRecords: backupInfo.totalRecords,
              categories: backupInfo.categories || [],
              size: totalSize,
              version: backupInfo.version
            });
          } catch (err) {
            console.error('Error reading backup info for', item, ':', err);
          }
        }
      }
    }
    
    // Sort backups by timestamp (newest first)
    backups.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    
    return { success: true, backups };
  } catch (error) {
    console.error('Error scanning backups:', error);
    return { success: false, error: error.message };
  }
});

// Delete backup
ipcMain.handle('delete-backup', async (event, backupPath) => {
  try {
    if (!backupPath || !fs.existsSync(backupPath)) {
      return { success: false, error: 'Backup path does not exist' };
    }
    
    // Check if it's a valid backup directory
    const backupInfoFile = path.join(backupPath, 'backup-info.json');
    if (!fs.existsSync(backupInfoFile)) {
      return { success: false, error: 'Invalid backup directory' };
    }
    
    // Delete the backup directory recursively
    const deleteRecursive = (dirPath) => {
      if (fs.existsSync(dirPath)) {
        const items = fs.readdirSync(dirPath);
        for (const item of items) {
          const itemPath = path.join(dirPath, item);
          const stats = fs.statSync(itemPath);
          if (stats.isDirectory()) {
            deleteRecursive(itemPath);
          } else {
            fs.unlinkSync(itemPath);
          }
        }
        fs.rmdirSync(dirPath);
      }
    };
    
    deleteRecursive(backupPath);
    
    return { success: true };
  } catch (error) {
    console.error('Error deleting backup:', error);
    return { success: false, error: error.message };
  }
});

app.whenReady().then(() => {
  console.log("User Data:", app.getPath("userData"));
  initializeDataStorage();
  createWindow();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
