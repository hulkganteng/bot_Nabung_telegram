const telegramService = require('../services/telegram.service');
const transactionService = require('../services/transaction.service');
const { formatRupiah } = require('../utils/formatter');
const logger = require('../utils/logger');

async function handleList(message, args) {
  const chatId = message.chat.id;
  const userId = message.from.id;

  try {
    let limit = 5;

    if (args[0]) {
      const parsed = parseInt(args[0], 10);
      if (!isNaN(parsed) && parsed > 0) {
        limit = Math.min(parsed, 20); // Maksimal 20
      }
    }

    const transactions = await transactionService.getRecentTransactions(userId, limit);

    if (transactions.length === 0) {
      await telegramService.sendMessage(chatId, '📋 Belum ada transaksi yang tercatat.');
      return;
    }

    let text = `📋 <b>${transactions.length} Transaksi Terakhir</b>\n\n`;

    transactions.forEach((trx, index) => {
      const emoji = trx.type === 'income' ? '💰' : '💸';
      const sign = trx.type === 'income' ? '+' : '-';
      text += `${index + 1}. ${emoji} ${sign}${formatRupiah(trx.amount)}\n`;
      text += `   ${trx.description} (${trx.category})\n`;
      text += `   ${trx.date} | <code>${trx.transactionId}</code>\n\n`;
    });

    await telegramService.sendMessage(chatId, text);
  } catch (error) {
    logger.error(`Error di /list: ${error.message}`);
    await telegramService.sendMessage(chatId, '❌ Maaf, gagal mengambil daftar transaksi. Coba lagi sebentar lagi.');
  }
}

module.exports = { handleList };
