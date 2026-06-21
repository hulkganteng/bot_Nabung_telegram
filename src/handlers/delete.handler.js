const telegramService = require('../services/telegram.service');
const transactionService = require('../services/transaction.service');
const { formatRupiah } = require('../utils/formatter');
const logger = require('../utils/logger');

async function handleDelete(message, args) {
  const chatId = message.chat.id;
  const userId = message.from.id;

  try {
    if (!args[0]) {
      await telegramService.sendMessage(
        chatId,
        '❌ Transaction ID belum diisi.\nContoh: /delete TRX-20260620-131914-4821\n\nGunakan /list untuk melihat ID transaksi.'
      );
      return;
    }

    const transactionId = args[0];
    const result = await transactionService.deleteTransaction(userId, transactionId);

    if (!result) {
      await telegramService.sendMessage(chatId, '❌ Transaksi tidak ditemukan.');
      return;
    }

    const emoji = result.type === 'income' ? '💰' : '💸';
    const confirmText = `🗑️ Transaksi berhasil dihapus.\n\n${emoji} ${formatRupiah(result.amount)} — ${result.description}\nID: <code>${result.transactionId}</code>`;

    await telegramService.sendMessage(chatId, confirmText);
  } catch (error) {
    logger.error(`Error di /delete: ${error.message}`);
    await telegramService.sendMessage(chatId, '❌ Maaf, gagal menghapus transaksi. Coba lagi sebentar lagi.');
  }
}

module.exports = { handleDelete };
