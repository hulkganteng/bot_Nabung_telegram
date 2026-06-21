/**
 * Default kategori dan keyword
 * Bisa diperluas dari Google Spreadsheet nanti
 */
const DEFAULT_CATEGORIES = [
  { name: 'Food', keywords: ['makan', 'kopi', 'resto', 'nasi', 'ayam', 'bakso', 'mie', 'roti', 'snack', 'jajan', 'sarapan', 'lunch', 'dinner', 'warung'], type: 'expense' },
  { name: 'Transport', keywords: ['grab', 'gojek', 'bensin', 'parkir', 'tol', 'bus', 'kereta', 'ojek', 'taxi', 'uber', 'angkot', 'bbm'], type: 'expense' },
  { name: 'Subscription', keywords: ['netflix', 'spotify', 'youtube', 'internet', 'wifi', 'paket data', 'langganan'], type: 'expense' },
  { name: 'Shopping', keywords: ['beli', 'baju', 'sepatu', 'belanja', 'tokopedia', 'shopee', 'lazada'], type: 'expense' },
  { name: 'Bills', keywords: ['listrik', 'air', 'pdam', 'pln', 'tagihan', 'cicilan', 'bayar'], type: 'expense' },
  { name: 'Health', keywords: ['obat', 'dokter', 'rumah sakit', 'apotek', 'vitamin', 'gym'], type: 'expense' },
  { name: 'Entertainment', keywords: ['nonton', 'bioskop', 'game', 'hiburan', 'liburan', 'wisata'], type: 'expense' },
  { name: 'Income', keywords: ['gaji', 'bonus', 'fee', 'freelance', 'project', 'transfer', 'salary', 'honor', 'komisi'], type: 'income' },
];

/**
 * Tentukan kategori berdasarkan deskripsi
 */
function detectCategory(description, type) {
  if (!description) return 'Uncategorized';

  const lowerDesc = description.toLowerCase();

  for (const category of DEFAULT_CATEGORIES) {
    // Filter berdasarkan tipe jika cocok
    if (category.type !== 'both' && category.type !== type) continue;

    for (const keyword of category.keywords) {
      if (lowerDesc.includes(keyword)) {
        return category.name;
      }
    }
  }

  return 'Uncategorized';
}

module.exports = {
  detectCategory,
  DEFAULT_CATEGORIES,
};
