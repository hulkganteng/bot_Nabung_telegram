const sheetsService = require('./sheets.service');
const categoryService = require('./category.service');
const { generateTransactionId } = require('../utils/transaction-id');
const { formatDate, formatDateTime } = require('../utils/formatter');
const logger = require('../utils/logger');

const SHEET_NAME = 'Transactions';

/**
 * Buat transaksi baru (income atau expense)
 */
async function createTransaction({ telegramUserId, type, amount, description }) {
  try {
    const transactionId = generateTransactionId();
    const now = new Date();
    const date = formatDate(now);
    const category = categoryService.detectCategory(description, type);
    const desc = description || 'Tanpa deskripsi';
    const createdAt = formatDateTime(now);

    await sheetsService.appendRow(SHEET_NAME, [
      transactionId,
      String(telegramUserId),
      date,
      type,
      amount,
      category,
      desc,
      createdAt,
      '', // deleted_at (kosong)
    ]);

    logger.info(`Transaksi dibuat: ${transactionId} - ${type} ${amount} oleh ${telegramUserId}`);

    return {
      transactionId,
      date,
      type,
      amount,
      category,
      description: desc,
    };
  } catch (error) {
    logger.error(`Gagal membuat transaksi: ${error.message}`);
    throw error;
  }
}

/**
 * Ambil transaksi terakhir milik user
 */
async function getRecentTransactions(telegramUserId, limit = 5) {
  try {
    const rows = await sheetsService.readRows(SHEET_NAME);
    const userId = String(telegramUserId);

    // Filter: milik user, belum dihapus
    const userTransactions = [];
    for (let i = 1; i < rows.length; i++) {
      const row = rows[i];
      if (row[1] === userId && !row[8]) {
        userTransactions.push({
          transactionId: row[0],
          date: row[2],
          type: row[3],
          amount: parseFloat(row[4]),
          category: row[5],
          description: row[6],
        });
      }
    }

    // Urutkan dari terbaru (berdasarkan index, karena data append)
    userTransactions.reverse();

    return userTransactions.slice(0, limit);
  } catch (error) {
    logger.error(`Gagal mengambil transaksi terbaru: ${error.message}`);
    throw error;
  }
}

/**
 * Hapus transaksi (soft delete dengan mengisi deleted_at)
 */
async function deleteTransaction(telegramUserId, transactionId) {
  try {
    const rows = await sheetsService.readRows(SHEET_NAME);
    const userId = String(telegramUserId);

    // Cari transaksi
    for (let i = 1; i < rows.length; i++) {
      const row = rows[i];
      if (row[0] === transactionId && row[1] === userId && !row[8]) {
        // Tandai sebagai deleted
        const rowNumber = i + 1;
        const deletedAt = formatDateTime(new Date());
        await sheetsService.updateCell(SHEET_NAME, `I${rowNumber}`, deletedAt);

        logger.info(`Transaksi dihapus: ${transactionId} oleh ${userId}`);
        return {
          transactionId: row[0],
          type: row[3],
          amount: parseFloat(row[4]),
          description: row[6],
        };
      }
    }

    return null; // Tidak ditemukan
  } catch (error) {
    logger.error(`Gagal menghapus transaksi: ${error.message}`);
    throw error;
  }
}

/**
 * Ambil ringkasan transaksi berdasarkan periode
 */
async function getSummary(telegramUserId, period) {
  try {
    const rows = await sheetsService.readRows(SHEET_NAME);
    const userId = String(telegramUserId);
    const now = new Date();

    let startDate;
    switch (period) {
      case 'today':
        startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        break;
      case 'week':
        const dayOfWeek = now.getDay();
        const diff = dayOfWeek === 0 ? 6 : dayOfWeek - 1; // Senin sebagai awal minggu
        startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() - diff);
        break;
      case 'month':
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        break;
      default:
        return null;
    }

    let totalIncome = 0;
    let totalExpense = 0;
    const categoryExpense = {};

    for (let i = 1; i < rows.length; i++) {
      const row = rows[i];
      // Filter: milik user, belum dihapus
      if (row[1] !== userId || row[8]) continue;

      // Parse tanggal (format DD/MM/YYYY)
      const dateParts = row[2].split('/');
      const transactionDate = new Date(
        parseInt(dateParts[2]),
        parseInt(dateParts[1]) - 1,
        parseInt(dateParts[0])
      );

      if (transactionDate < startDate) continue;

      const amount = parseFloat(row[4]);
      const type = row[3];
      const category = row[5];

      if (type === 'income') {
        totalIncome += amount;
      } else if (type === 'expense') {
        totalExpense += amount;
        categoryExpense[category] = (categoryExpense[category] || 0) + amount;
      }
    }

    // Sort kategori pengeluaran dari terbesar
    const topCategories = Object.entries(categoryExpense)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);

    return {
      period,
      totalIncome,
      totalExpense,
      balance: totalIncome - totalExpense,
      topCategories,
    };
  } catch (error) {
    logger.error(`Gagal mengambil ringkasan: ${error.message}`);
    throw error;
  }
}

module.exports = {
  createTransaction,
  getRecentTransactions,
  deleteTransaction,
  getSummary,
};
