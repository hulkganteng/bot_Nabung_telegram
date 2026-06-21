const { google } = require('googleapis');
const axios = require('axios');
const logger = require('../utils/logger');

let sheetsClient = null;
const APPS_SCRIPT_URL = process.env.GOOGLE_APPS_SCRIPT_URL;
const APPS_SCRIPT_SECRET = process.env.GOOGLE_APPS_SCRIPT_SECRET;
const SPREADSHEET_ID = process.env.GOOGLE_SPREADSHEET_ID;

async function callAppsScript(action, payload = {}) {
  try {
    const response = await axios.post(
      APPS_SCRIPT_URL,
      {
        action,
        secret: APPS_SCRIPT_SECRET,
        spreadsheetId: SPREADSHEET_ID,
        ...payload,
      },
      {
        timeout: 30000,
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );

    if (!response.data || response.data.ok !== true) {
      const message = response.data?.error || 'Respons Apps Script tidak valid';
      throw new Error(message);
    }

    return response.data.data;
  } catch (error) {
    logger.error(`Gagal panggil Apps Script (${action}): ${error.message}`);
    throw error;
  }
}

/**
 * Inisialisasi Google Sheets client
 */
function getClient() {
  if (sheetsClient) return sheetsClient;

  const auth = new google.auth.GoogleAuth({
    credentials: {
      client_email: process.env.GOOGLE_CLIENT_EMAIL,
      private_key: process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n'),
    },
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  });

  sheetsClient = google.sheets({ version: 'v4', auth });
  return sheetsClient;
}

/**
 * Tambah baris baru ke sheet
 */
async function appendRow(sheetName, values) {
  try {
    if (APPS_SCRIPT_URL) {
      return await callAppsScript('appendRow', { sheetName, values });
    }

    const sheets = getClient();
    const response = await sheets.spreadsheets.values.append({
      spreadsheetId: SPREADSHEET_ID,
      range: `${sheetName}!A:Z`,
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: [values],
      },
    });
    return response.data;
  } catch (error) {
    logger.error(`Gagal append row ke ${sheetName}: ${error.message}`);
    throw error;
  }
}

/**
 * Baca semua baris dari sheet
 */
async function readRows(sheetName) {
  try {
    if (APPS_SCRIPT_URL) {
      return await callAppsScript('readRows', { sheetName });
    }

    const sheets = getClient();
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: SPREADSHEET_ID,
      range: `${sheetName}!A:Z`,
    });
    return response.data.values || [];
  } catch (error) {
    logger.error(`Gagal baca data dari ${sheetName}: ${error.message}`);
    throw error;
  }
}

/**
 * Update cell tertentu di sheet
 */
async function updateCell(sheetName, range, value) {
  try {
    if (APPS_SCRIPT_URL) {
      return await callAppsScript('updateCell', { sheetName, range, value });
    }

    const sheets = getClient();
    const response = await sheets.spreadsheets.values.update({
      spreadsheetId: SPREADSHEET_ID,
      range: `${sheetName}!${range}`,
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: [[value]],
      },
    });
    return response.data;
  } catch (error) {
    logger.error(`Gagal update cell ${sheetName}!${range}: ${error.message}`);
    throw error;
  }
}

/**
 * Cari baris berdasarkan value di kolom tertentu
 * Mengembalikan index baris (1-based, termasuk header)
 */
async function findRowIndex(sheetName, columnIndex, searchValue) {
  const rows = await readRows(sheetName);
  for (let i = 1; i < rows.length; i++) {
    if (rows[i][columnIndex] === searchValue) {
      return i + 1; // 1-based row number di spreadsheet
    }
  }
  return null;
}

module.exports = {
  appendRow,
  readRows,
  updateCell,
  findRowIndex,
};
