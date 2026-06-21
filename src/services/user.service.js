const sheetsService = require('./sheets.service');
const { formatDateTime } = require('../utils/formatter');
const logger = require('../utils/logger');

const SHEET_NAME = 'Users';

/**
 * Cek apakah user sudah terdaftar
 */
async function isRegistered(telegramUserId) {
  try {
    const rows = await sheetsService.readRows(SHEET_NAME);
    // Skip header (row 0)
    for (let i = 1; i < rows.length; i++) {
      if (rows[i][0] === String(telegramUserId)) {
        return true;
      }
    }
    return false;
  } catch (error) {
    logger.error(`Gagal cek registrasi user ${telegramUserId}: ${error.message}`);
    throw error;
  }
}

/**
 * Daftarkan user baru
 */
async function registerUser(telegramUser) {
  try {
    const userId = String(telegramUser.id);
    const username = telegramUser.username || '';
    const firstName = telegramUser.first_name || '';
    const createdAt = formatDateTime(new Date());

    await sheetsService.appendRow(SHEET_NAME, [
      userId,
      username,
      firstName,
      createdAt,
    ]);

    logger.info(`User baru terdaftar: ${userId} (${firstName})`);
    return true;
  } catch (error) {
    logger.error(`Gagal mendaftarkan user: ${error.message}`);
    throw error;
  }
}

module.exports = {
  isRegistered,
  registerUser,
};
