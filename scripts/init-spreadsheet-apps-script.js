/**
 * Inisialisasi header spreadsheet lewat Google Apps Script.
 * Jalankan: node scripts/init-spreadsheet-apps-script.js
 */

require('dotenv').config();
const axios = require('axios');

const APPS_SCRIPT_URL = process.env.GOOGLE_APPS_SCRIPT_URL;
const APPS_SCRIPT_SECRET = process.env.GOOGLE_APPS_SCRIPT_SECRET;
const SPREADSHEET_ID = process.env.GOOGLE_SPREADSHEET_ID;

if (!APPS_SCRIPT_URL) {
  console.error('GOOGLE_APPS_SCRIPT_URL belum diisi di file .env');
  process.exit(1);
}

if (!APPS_SCRIPT_SECRET) {
  console.error('GOOGLE_APPS_SCRIPT_SECRET belum diisi di file .env');
  process.exit(1);
}

async function initSpreadsheet() {
  try {
    const response = await axios.post(APPS_SCRIPT_URL, {
      action: 'initSpreadsheet',
      secret: APPS_SCRIPT_SECRET,
      spreadsheetId: SPREADSHEET_ID,
    });

    if (!response.data || response.data.ok !== true) {
      throw new Error(response.data?.error || 'Respons Apps Script tidak valid');
    }

    console.log('Spreadsheet berhasil diinisialisasi lewat Apps Script');
    console.log(`Sheet: ${response.data.data.initializedSheets.join(', ')}`);
  } catch (error) {
    console.error('Gagal inisialisasi spreadsheet:', error.message);
    process.exit(1);
  }
}

initSpreadsheet();
