/**
 * Format angka ke format Rupiah (Rp1.000.000)
 */
function formatRupiah(amount) {
  return 'Rp' + amount.toLocaleString('id-ID');
}

/**
 * Parse nominal dari berbagai format input
 * Mendukung: 25000, 25.000, 25k, 1.5jt, 1500000
 */
function parseNominal(input) {
  if (!input || typeof input !== 'string') return null;

  let cleaned = input.trim().toLowerCase();

  // Hapus "rp" di awal jika ada
  cleaned = cleaned.replace(/^rp\.?\s?/, '');

  // Handle format "k" (ribu) - contoh: 25k = 25000
  if (cleaned.endsWith('k')) {
    const num = parseFloat(cleaned.replace(/k$/, '').replace(/\./g, '').replace(/,/g, '.'));
    if (isNaN(num) || num <= 0) return null;
    return Math.round(num * 1000);
  }

  // Handle format "jt" (juta) - contoh: 1.5jt = 1500000
  if (cleaned.endsWith('jt')) {
    const num = parseFloat(cleaned.replace(/jt$/, '').replace(/,/g, '.'));
    if (isNaN(num) || num <= 0) return null;
    return Math.round(num * 1000000);
  }

  // Handle format titik sebagai pemisah ribuan (25.000)
  // Jika ada titik dan angka setelah titik tepat 3 digit, anggap pemisah ribuan
  if (/^\d{1,3}(\.\d{3})+$/.test(cleaned)) {
    const num = parseInt(cleaned.replace(/\./g, ''), 10);
    if (isNaN(num) || num <= 0) return null;
    return num;
  }

  // Handle angka biasa
  const num = parseFloat(cleaned.replace(/,/g, '.'));
  if (isNaN(num) || num <= 0) return null;
  return Math.round(num);
}

/**
 * Format tanggal ke DD/MM/YYYY
 */
function formatDate(date) {
  const d = new Date(date);
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  return `${day}/${month}/${year}`;
}

/**
 * Format tanggal dan waktu ke ISO string lokal
 */
function formatDateTime(date) {
  const d = new Date(date);
  return d.toISOString().replace('T', ' ').substring(0, 19);
}

module.exports = {
  formatRupiah,
  parseNominal,
  formatDate,
  formatDateTime,
};
