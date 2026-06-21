/**
 * Google Apps Script bridge untuk Bot Keuangan Telegram.
 *
 * Deploy:
 * 1. Buka https://script.google.com/ dan buat project baru.
 * 2. Tempel isi file ini ke Code.gs.
 * 3. Set Script Properties:
 *    - Property: GOOGLE_APPS_SCRIPT_SECRET
 *      Value: isi string acak yang sama dengan GOOGLE_APPS_SCRIPT_SECRET di .env Express.
 *    - Property: DEFAULT_SPREADSHEET_ID
 *      Value: ID spreadsheet. Opsional kalau Express sudah mengirim GOOGLE_SPREADSHEET_ID.
 * 4. Deploy > New deployment > Web app.
 *    Execute as: Me
 *    Who has access: Anyone
 * 5. Salin Web app URL ke .env Express sebagai GOOGLE_APPS_SCRIPT_URL.
 */

function doPost(e) {
  try {
    var body = parseBody_(e);
    validateSecret_(body.secret);

    var spreadsheetId = body.spreadsheetId || getOptionalProperty_('DEFAULT_SPREADSHEET_ID');
    if (!spreadsheetId) {
      throw new Error('Spreadsheet ID kosong. Isi GOOGLE_SPREADSHEET_ID di .env Express atau DEFAULT_SPREADSHEET_ID di Script Properties.');
    }

    var spreadsheet = SpreadsheetApp.openById(spreadsheetId);
    var data;

    switch (body.action) {
      case 'appendRow':
        data = appendRow_(spreadsheet, body.sheetName, body.values);
        break;
      case 'readRows':
        data = readRows_(spreadsheet, body.sheetName);
        break;
      case 'updateCell':
        data = updateCell_(spreadsheet, body.sheetName, body.range, body.value);
        break;
      case 'initSpreadsheet':
        data = initSpreadsheet_(spreadsheet);
        break;
      default:
        throw new Error('Action tidak dikenal: ' + body.action);
    }

    return json_({ ok: true, data: data });
  } catch (error) {
    return json_({ ok: false, error: error.message });
  }
}

function appendRow_(spreadsheet, sheetName, values) {
  var sheet = getSheet_(spreadsheet, sheetName);
  sheet.appendRow(values || []);

  return {
    updatedRange: sheetName + '!A' + sheet.getLastRow(),
    updatedRows: 1,
  };
}

function readRows_(spreadsheet, sheetName) {
  var sheet = getSheet_(spreadsheet, sheetName);
  var lastRow = sheet.getLastRow();
  var lastColumn = sheet.getLastColumn();

  if (lastRow === 0 || lastColumn === 0) {
    return [];
  }

  return sheet.getRange(1, 1, lastRow, lastColumn).getValues();
}

function updateCell_(spreadsheet, sheetName, range, value) {
  var sheet = getSheet_(spreadsheet, sheetName);
  sheet.getRange(range).setValue(value);

  return {
    updatedRange: sheetName + '!' + range,
    updatedRows: 1,
    updatedCells: 1,
  };
}

function initSpreadsheet_(spreadsheet) {
  setValues_(spreadsheet, 'Transactions', 'A1:I1', [[
    'transaction_id',
    'telegram_user_id',
    'date',
    'type',
    'amount',
    'category',
    'description',
    'created_at',
    'deleted_at',
  ]]);

  setValues_(spreadsheet, 'Users', 'A1:D1', [[
    'telegram_user_id',
    'username',
    'first_name',
    'created_at',
  ]]);

  setValues_(spreadsheet, 'Categories', 'A1:C10', [
    ['category_name', 'keywords', 'type'],
    ['Food', 'makan,kopi,resto,nasi,ayam,bakso,mie,roti,snack,jajan,sarapan,lunch,dinner,warung', 'expense'],
    ['Transport', 'grab,gojek,bensin,parkir,tol,bus,kereta,ojek,taxi,uber,angkot,bbm', 'expense'],
    ['Subscription', 'netflix,spotify,youtube,internet,wifi,paket data,langganan', 'expense'],
    ['Shopping', 'beli,baju,sepatu,belanja,tokopedia,shopee,lazada', 'expense'],
    ['Bills', 'listrik,air,pdam,pln,tagihan,cicilan,bayar', 'expense'],
    ['Health', 'obat,dokter,rumah sakit,apotek,vitamin,gym', 'expense'],
    ['Entertainment', 'nonton,bioskop,game,hiburan,liburan,wisata', 'expense'],
    ['Income', 'gaji,bonus,fee,freelance,project,transfer,salary,honor,komisi', 'income'],
  ]);

  return {
    initializedSheets: ['Transactions', 'Users', 'Categories'],
  };
}

function setValues_(spreadsheet, sheetName, range, values) {
  var sheet = getSheet_(spreadsheet, sheetName);
  sheet.getRange(range).setValues(values);
}

function parseBody_(e) {
  if (!e || !e.postData || !e.postData.contents) {
    throw new Error('Body kosong');
  }

  return JSON.parse(e.postData.contents);
}

function validateSecret_(secret) {
  var expected = getRequiredProperty_('GOOGLE_APPS_SCRIPT_SECRET');
  if (secret !== expected) {
    throw new Error('Secret Apps Script tidak valid');
  }
}

function getRequiredProperty_(name) {
  var value = getOptionalProperty_(name);
  if (!value) {
    throw new Error('Script Property belum diisi: ' + name);
  }

  return value;
}

function getOptionalProperty_(name) {
  return PropertiesService.getScriptProperties().getProperty(name);
}

function getSheet_(spreadsheet, sheetName) {
  var sheet = spreadsheet.getSheetByName(sheetName);
  if (!sheet) {
    sheet = spreadsheet.insertSheet(sheetName);
  }

  return sheet;
}

function json_(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}
