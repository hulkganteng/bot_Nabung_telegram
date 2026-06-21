const telegramService = require('../services/telegram.service');

async function handleHelp(message) {
  const chatId = message.chat.id;

  const helpText = `📖 <b>Panduan Penggunaan Bot</b>

<b>Mencatat Pengeluaran:</b>
/out [nominal] [deskripsi]
Contoh: /out 25000 makan siang
Contoh: /out 25k kopi
Contoh: /out 1.5jt bayar kost

<b>Mencatat Pemasukan:</b>
/in [nominal] [deskripsi]
Contoh: /in 1000000 gaji
Contoh: /in 500k bonus project

<b>Melihat Ringkasan:</b>
/summary today — Hari ini
/summary week — Minggu ini
/summary month — Bulan ini

<b>Daftar Transaksi Terakhir:</b>
/list — 5 transaksi terakhir
/list 10 — 10 transaksi terakhir

<b>Hapus Transaksi:</b>
/delete [transaction_id]
Contoh: /delete TRX-20260620-131914-4821

<b>Format Nominal yang Didukung:</b>
• 25000 (angka biasa)
• 25.000 (pakai titik)
• 25k (ribu)
• 1.5jt (juta)

Kategori akan ditentukan otomatis dari deskripsi. 🎯`;

  await telegramService.sendMessage(chatId, helpText);
}

module.exports = { handleHelp };
