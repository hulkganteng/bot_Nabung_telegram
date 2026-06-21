/**
 * Script untuk menginisialisasi header di Google Spreadsheet
 * Jalankan: node scripts/init-spreadsheet.js
 *
 * Pastikan spreadsheet sudah memiliki 3 sheet:
 * - Transactions
 * - Users
 * - Categories
 */

require('dotenv').config();
const { google } = require('googleapis');

const auth = new google.auth.GoogleAuth({
  credentials: {
    client_email: process.env.GOOGLE_CLIENT_EMAIL,
    private_key: process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n'),
  },
  scopes: ['https://www.googleapis.com/auth/spreadsheets'],
});

const sheets = google.sheets({ version: 'v4', auth });
const SPREADSHEET_ID = process.env.GOOGLE_SPREADSHEET_ID;

async function initHeaders() {
  try {
    // Header untuk sheet Transactions
    await sheets.spreadsheets.values.update({
      spreadsheetId: SPREADSHEET_ID,
      range: 'Transactions!A1:I1',
      valueInputOption: 'RAW',
      requestBody: {
        values: [[
          'transaction_id',
          'telegram_user_id',
          'date',
          'type',
          'amount',
          'category',
          'description',
          'created_at',
          'deleted_at',
        ]],
      },
    });
    console.log('✅ Header Transactions berhasil dibuat');

    // Header untuk sheet Users
    await sheets.spreadsheets.values.update({
      spreadsheetId: SPREADSHEET_ID,
      range: 'Users!A1:D1',
      valueInputOption: 'RAW',
      requestBody: {
        values: [[
          'telegram_user_id',
          'username',
          'first_name',
          'created_at',
        ]],
      },
    });
    console.log('✅ Header Users berhasil dibuat');

    // Header dan data untuk sheet Categories
    await sheets.spreadsheets.values.update({
      spreadsheetId: SPREADSHEET_ID,
      range: 'Categories!A1:C10',
      valueInputOption: 'RAW',
      requestBody: {
        values: [
          ['category_name', 'keywords', 'type'],
          ['Food', 'makan,kopi,resto,nasi,ayam,bakso,mie,roti,snack,jajan,sarapan,lunch,dinner,warung', 'expense'],
          ['Transport', 'grab,gojek,bensin,parkir,tol,bus,kereta,ojek,taxi,uber,angkot,bbm', 'expense'],
          ['Subscription', 'netflix,spotify,youtube,internet,wifi,paket data,langganan', 'expense'],
          ['Shopping', 'beli,baju,sepatu,belanja,tokopedia,shopee,lazada', 'expense'],
          ['Bills', 'listrik,air,pdam,pln,tagihan,cicilan,bayar', 'expense'],
          ['Health', 'obat,dokter,rumah sakit,apotek,vitamin,gym', 'expense'],
          ['Entertainment', 'nonton,bioskop,game,hiburan,liburan,wisata', 'expense'],
          ['Income', 'gaji,bonus,fee,freelance,project,transfer,salary,honor,komisi', 'income'],
        ],
      },
    });
    console.log('✅ Header dan data Categories berhasil dibuat');

    console.log('\n🎉 Spreadsheet siap digunakan!');
  } catch (error) {
    console.error('❌ Error:', error.message);
    if (error.message.includes('not found')) {
      console.error('\nPastikan spreadsheet sudah memiliki sheet: Transactions, Users, Categories');
      console.error('Buat sheet tersebut secara manual di Google Spreadsheet.');
    }
  }
}

initHeaders();
