const telegramService = require('../services/telegram.service');
const transactionService = require('../services/transaction.service');
const { formatRupiah } = require('../utils/formatter');
const logger = require('../utils/logger');

const PERIOD_LABELS = {
  today: 'Hari Ini',
  week: 'Minggu Ini',
  month: 'Bulan Ini',
};

async function handleSummary(message, args) {
  const chatId = message.chat.id;
  const userId = message.from.id;

  try {
    const period = args[0] || 'month';

    if (!['today', 'week', 'month'].includes(period)) {
      await telegramService.sendMessage(
        chatId,
        '❌ Periode tidak dikenal. Gunakan <code>today</code>, <code>week</code>, atau <code>month</code>.\n\nContoh: /summary month'
      );
      return;
    }

    const summary = await transactionService.getSummary(userId, period);

    if (summary.totalIncome === 0 && summary.totalExpense === 0) {
      await telegramService.sendMessage(chatId, `📊 Tidak ada transaksi untuk periode ${PERIOD_LABELS[period]}.`);
      return;
    }

    let text = `📊 <b>Ringkasan ${PERIOD_LABELS[period]}</b>\n\n`;
    text += `Pemasukan: ${formatRupiah(summary.totalIncome)}\n`;
    text += `Pengeluaran: ${formatRupiah(summary.totalExpense)}\n`;
    text += `Saldo: ${formatRupiah(summary.balance)}\n`;

    if (summary.topCategories.length > 0) {
      text += `\n<b>Top kategori pengeluaran:</b>\n`;
      summary.topCategories.forEach((cat, index) => {
        text += `${index + 1}. ${cat[0]} — ${formatRupiah(cat[1])}\n`;
      });
    }

    await telegramService.sendMessage(chatId, text);
  } catch (error) {
    logger.error(`Error di /summary: ${error.message}`);
    await telegramService.sendMessage(chatId, '❌ Maaf, gagal mengambil ringkasan. Coba lagi sebentar lagi.');
  }
}

module.exports = { handleSummary };
