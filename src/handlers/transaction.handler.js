const telegramService = require('../services/telegram.service');
const transactionService = require('../services/transaction.service');
const { parseNominal, formatRupiah } = require('../utils/formatter');
const logger = require('../utils/logger');

/**
 * Handle /out - Mencatat pengeluaran
 */
async function handleOut(message, args) {
  const chatId = message.chat.id;
  const userId = message.from.id;

  try {
    if (!args || args.length === 0) {
      await telegramService.sendMessage(chatId, '❌ Nominal belum diisi.\nContoh: /out 25000 makan siang');
      return;
    }

    const nominalStr = args[0];
    const amount = parseNominal(nominalStr);

    if (!amount) {
      await telegramService.sendMessage(chatId, '❌ Nominal tidak valid. Gunakan angka seperti 25000 atau 25k.');
      return;
    }

    const description = args.slice(1).join(' ') || 'Tanpa deskripsi';

    const result = await transactionService.createTransaction({
      telegramUserId: userId,
      type: 'expense',
      amount,
      description,
    });

    const confirmText = `✅ Pengeluaran ${formatRupiah(amount)} berhasil dicatat.
Kategori: ${result.category}
Catatan: ${result.description}
ID: <code>${result.transactionId}</code>`;

    await telegramService.sendMessage(chatId, confirmText);
  } catch (error) {
    logger.error(`Error di /out: ${error.message}`);
    await telegramService.sendMessage(chatId, '❌ Maaf, data belum bisa disimpan. Coba lagi sebentar lagi.');
  }
}

/**
 * Handle /in - Mencatat pemasukan
 */
async function handleIn(message, args) {
  const chatId = message.chat.id;
  const userId = message.from.id;

  try {
    if (!args || args.length === 0) {
      await telegramService.sendMessage(chatId, '❌ Nominal belum diisi.\nContoh: /in 1000000 gaji');
      return;
    }

    const nominalStr = args[0];
    const amount = parseNominal(nominalStr);

    if (!amount) {
      await telegramService.sendMessage(chatId, '❌ Nominal tidak valid. Gunakan angka seperti 25000 atau 25k.');
      return;
    }

    const description = args.slice(1).join(' ') || 'Tanpa deskripsi';

    const result = await transactionService.createTransaction({
      telegramUserId: userId,
      type: 'income',
      amount,
      description,
    });

    const confirmText = `✅ Pemasukan ${formatRupiah(amount)} berhasil dicatat.
Kategori: ${result.category}
Catatan: ${result.description}
ID: <code>${result.transactionId}</code>`;

    await telegramService.sendMessage(chatId, confirmText);
  } catch (error) {
    logger.error(`Error di /in: ${error.message}`);
    await telegramService.sendMessage(chatId, '❌ Maaf, data belum bisa disimpan. Coba lagi sebentar lagi.');
  }
}

module.exports = { handleOut, handleIn };
