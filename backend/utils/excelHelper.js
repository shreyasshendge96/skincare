const XLSX = require('xlsx');
const fs = require('fs');
const path = require('path');

// Ensure data directory exists
const DATA_DIR = path.join(__dirname, '../../data');
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

/**
 * Read Excel file and return data as array of objects
 * @param {string} filePath - Path to Excel file
 * @returns {Promise<Array>} Array of objects
 */
async function readExcel(filePath) {
  try {
    // If file doesn't exist, return empty array
    if (!fs.existsSync(filePath)) {
      return [];
    }
    
    const workbook = XLSX.readFile(filePath);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const data = XLSX.utils.sheet_to_json(worksheet);
    
    return data;
  } catch (error) {
    console.error('Error reading Excel file:', error);
    // Return empty array if file doesn't exist or is corrupted
    return [];
  }
}

/**
 * Write data array to Excel file
 * @param {string} filePath - Path to Excel file
 * @param {Array} data - Array of objects to write
 * @returns {Promise<void>}
 */
async function writeExcel(filePath, data) {
  try {
    // Ensure directory exists
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    
    // If data is empty, create empty file with headers from first object (if available)
    if (data.length === 0) {
      const worksheet = XLSX.utils.json_to_sheet([]);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');
      XLSX.writeFile(workbook, filePath);
      return;
    }
    
    // Convert array of objects to worksheet
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');
    
    // Write file
    XLSX.writeFile(workbook, filePath);
  } catch (error) {
    console.error('Error writing Excel file:', error);
    throw error;
  }
}

/**
 * Get file size in MB
 * @param {string} filePath - Path to Excel file
 * @returns {number} File size in MB
 */
function getFileSize(filePath) {
  try {
    if (!fs.existsSync(filePath)) {
      return 0;
    }
    const stats = fs.statSync(filePath);
    return (stats.size / (1024 * 1024)).toFixed(2);
  } catch (error) {
    return 0;
  }
}

/**
 * Get row count in Excel file
 * @param {string} filePath - Path to Excel file
 * @returns {Promise<number>} Number of rows
 */
async function getRowCount(filePath) {
  try {
    const data = await readExcel(filePath);
    return data.length;
  } catch (error) {
    return 0;
  }
}

module.exports = {
  readExcel,
  writeExcel,
  getFileSize,
  getRowCount
};

