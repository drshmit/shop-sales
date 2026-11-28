/**
 * Shop Sales – Google Sheet side.
 *
 * Paste this whole file into Extensions → Apps Script of your Google Sheet,
 * run setup() once, then Deploy → New deployment → Web app
 * (Execute as: Me, Who has access: Anyone). Put the web-app link in the phone app.
 *
 * Tabs it uses:
 *   Sales     – one row per product line of every sale (the phones write here)
 *   Products  – the product list the phones show; edit prices / add products here
 *   Settings  – next invoice number, shop code, seller names
 */

var TZ = 'Europe/Moscow';
var SALES = 'Sales', PRODUCTS = 'Products', SETTINGS = 'Settings';

var SALES_HEADERS = ['Invoice №', 'Date', 'Time', 'Seller', 'Customer', 'Product', 'Stock item', 'Group',
  'Qty', 'Per unit', 'Pieces / kg', 'Price', 'Price basis', 'Sum', 'Status', 'Note', 'Sale ID', 'Received'];
var COL = {}; SALES_HEADERS.forEach(function (h, i) { COL[h] = i + 1; });

var PRODUCT_HEADERS = ['ID', 'Group', 'Name', 'Size', 'Stock item', 'Per unit', 'Qty unit', 'Inner unit',
  'Price basis', 'Price', 'Photo', 'Active (Y/N)'];

var START_PRODUCTS = [
 {
  "id": "cola-033",
  "group": "Coca-Cola",
  "name": "Cola",
  "size": "0.33 can",
  "stock": "Cola 0.33 (Кола)",
  "per": 24,
  "qtyUnit": "case",
  "innerUnit": "pc",
  "basis": "case",
  "price": 980,
  "photo": "img/cola-033.jpg"
 },
 {
  "id": "cola-mini",
  "group": "Coca-Cola",
  "name": "Cola",
  "size": "mini 150/185",
  "stock": "Cola mini (Кола)",
  "per": 30,
  "qtyUnit": "case",
  "innerUnit": "pc",
  "basis": "case",
  "price": 630,
  "photo": "img/cola-mini.jpg"
 },
 {
  "id": "cola-025",
  "group": "Coca-Cola",
  "name": "Cola",
  "size": "0.25 can",
  "stock": "Cola 0.25",
  "per": 24,
  "qtyUnit": "case",
  "innerUnit": "pc",
  "basis": "case",
  "price": null,
  "photo": "img/cola-025.jpg"
 },
 {
  "id": "cola-glass",
  "group": "Coca-Cola",
  "name": "Cola",
  "size": "glass",
  "stock": "Cola glass (Кола стекло)",
  "per": 15,
  "qtyUnit": "case",
  "innerUnit": "pc",
  "basis": "case",
  "price": 600,
  "photo": "img/cola-glass.jpg"
 },
 {
  "id": "cola-glass24",
  "group": "Coca-Cola",
  "name": "Cola",
  "size": "glass 24-pack",
  "stock": "Cola glass 24-pack (Кола-Стек)",
  "per": 24,
  "qtyUnit": "case",
  "innerUnit": "pc",
  "basis": "case",
  "price": 1100,
  "photo": "img/cola-glass24.jpg"
 },
 {
  "id": "cola-1l",
  "group": "Coca-Cola",
  "name": "Cola",
  "size": "1 L",
  "stock": "Cola 1 L (Кола 1 L)",
  "per": 12,
  "qtyUnit": "case",
  "innerUnit": "pc",
  "basis": "case",
  "price": 570,
  "photo": "img/cola-1l.jpg"
 },
 {
  "id": "colazero-033",
  "group": "Coca-Cola",
  "name": "Cola Zero",
  "size": "0.33 can",
  "stock": "Cola Zero 0.33 (Кола Зиро)",
  "per": 24,
  "qtyUnit": "case",
  "innerUnit": "pc",
  "basis": "case",
  "price": 1050,
  "photo": "img/colazero-033.jpg"
 },
 {
  "id": "colazero-mini",
  "group": "Coca-Cola",
  "name": "Cola Zero",
  "size": "mini 150/185",
  "stock": "Cola Zero mini (Кола Зиро)",
  "per": 30,
  "qtyUnit": "case",
  "innerUnit": "pc",
  "basis": "case",
  "price": 600,
  "photo": "img/colazero-mini.jpg"
 },
 {
  "id": "fanta-033",
  "group": "Coca-Cola",
  "name": "Fanta",
  "size": "0.33 can",
  "stock": "Fanta 0.33 (Фанта)",
  "per": 24,
  "qtyUnit": "case",
  "innerUnit": "pc",
  "basis": "case",
  "price": 1150,
  "photo": "img/fanta-033.jpg"
 },
 {
  "id": "fanta-mini",
  "group": "Coca-Cola",
  "name": "Fanta",
  "size": "mini 150/185",
  "stock": "Fanta mini (Фанта)",
  "per": 30,
  "qtyUnit": "case",
  "innerUnit": "pc",
  "basis": "case",
  "price": 600,
  "photo": "img/fanta-mini.jpg"
 },
 {
  "id": "fanta-1l",
  "group": "Coca-Cola",
  "name": "Fanta",
  "size": "1 L",
  "stock": "Fanta 1 L (Фанта 1Л)",
  "per": 12,
  "qtyUnit": "case",
  "innerUnit": "pc",
  "basis": "case",
  "price": 550,
  "photo": "img/fanta-1l.jpg"
 },
 {
  "id": "fanta-2l",
  "group": "Coca-Cola",
  "name": "Fanta",
  "size": "2 L",
  "stock": "Fanta 2 L",
  "per": 6,
  "qtyUnit": "case",
  "innerUnit": "pc",
  "basis": "case",
  "price": null,
  "photo": "img/fanta-2l.jpg"
 },
 {
  "id": "sprite-033",
  "group": "Coca-Cola",
  "name": "Sprite",
  "size": "0.33 can",
  "stock": "Sprite 0.33 (Спрайт)",
  "per": 24,
  "qtyUnit": "case",
  "innerUnit": "pc",
  "basis": "case",
  "price": 1000,
  "photo": "img/sprite-033.jpg"
 },
 {
  "id": "sprite-mini",
  "group": "Coca-Cola",
  "name": "Sprite",
  "size": "mini 150/185",
  "stock": "Sprite mini (Спрайт)",
  "per": 30,
  "qtyUnit": "case",
  "innerUnit": "pc",
  "basis": "case",
  "price": 600,
  "photo": "img/sprite-mini.jpg"
 },
 {
  "id": "sprite-1l",
  "group": "Coca-Cola",
  "name": "Sprite",
  "size": "1 L",
  "stock": "Sprite 1 L",
  "per": 12,
  "qtyUnit": "case",
  "innerUnit": "pc",
  "basis": "case",
  "price": 600,
  "photo": "img/sprite-1l.jpg"
 },
 {
  "id": "sprite-2l",
  "group": "Coca-Cola",
  "name": "Sprite",
  "size": "2 L",
  "stock": "Sprite 2 L",
  "per": 6,
  "qtyUnit": "case",
  "innerUnit": "pc",
  "basis": "case",
  "price": null,
  "photo": "img/sprite-2l.jpg"
 },
 {
  "id": "pepsi-033",
  "group": "Pepsi & co",
  "name": "Pepsi",
  "size": "0.33 can",
  "stock": "Pepsi 0.33 (Пипси)",
  "per": 24,
  "qtyUnit": "case",
  "innerUnit": "pc",
  "basis": "case",
  "price": 1000,
  "photo": "img/pepsi-033.jpg"
 },
 {
  "id": "pepsi-mini",
  "group": "Pepsi & co",
  "name": "Pepsi",
  "size": "mini 150/185",
  "stock": "Pepsi mini (Пипси)",
  "per": 30,
  "qtyUnit": "case",
  "innerUnit": "pc",
  "basis": "case",
  "price": 600,
  "photo": "img/pepsi-mini.jpg"
 },
 {
  "id": "pepsi-1l",
  "group": "Pepsi & co",
  "name": "Pepsi",
  "size": "1 L",
  "stock": "Pepsi 1 L (Пипси 1 L)",
  "per": 12,
  "qtyUnit": "case",
  "innerUnit": "pc",
  "basis": "case",
  "price": 550,
  "photo": "img/pepsi-1l.jpg"
 },
 {
  "id": "pepsi-2l",
  "group": "Pepsi & co",
  "name": "Pepsi",
  "size": "2 L",
  "stock": "Pepsi 2 L",
  "per": 6,
  "qtyUnit": "case",
  "innerUnit": "pc",
  "basis": "case",
  "price": null,
  "photo": "img/pepsi-2l.jpg"
 },
 {
  "id": "pepsizero-mini",
  "group": "Pepsi & co",
  "name": "Pepsi Zero",
  "size": "mini 150/185",
  "stock": "Pepsi Zero mini (Пипси Зиро)",
  "per": 30,
  "qtyUnit": "case",
  "innerUnit": "pc",
  "basis": "case",
  "price": 600,
  "photo": "img/pepsizero-mini.jpg"
 },
 {
  "id": "7up-033",
  "group": "Pepsi & co",
  "name": "7Up",
  "size": "0.33 can",
  "stock": "7Up 0.33 (Тап)",
  "per": 24,
  "qtyUnit": "case",
  "innerUnit": "pc",
  "basis": "case",
  "price": 900,
  "photo": "img/7up-033.jpg"
 },
 {
  "id": "7up-mini",
  "group": "Pepsi & co",
  "name": "7Up",
  "size": "mini 150/185",
  "stock": "7Up mini (Тап)",
  "per": 30,
  "qtyUnit": "case",
  "innerUnit": "pc",
  "basis": "case",
  "price": 600,
  "photo": "img/7up-mini.jpg"
 },
 {
  "id": "dew-mini",
  "group": "Pepsi & co",
  "name": "Mountain Dew",
  "size": "mini 150/185",
  "stock": "Dew mini (M. Dew)",
  "per": 30,
  "qtyUnit": "case",
  "innerUnit": "pc",
  "basis": "case",
  "price": 600,
  "photo": "img/dew-mini.jpg"
 },
 {
  "id": "miranda-033",
  "group": "Pepsi & co",
  "name": "Miranda",
  "size": "0.33 can",
  "stock": "Miranda 0.33 (Миранда)",
  "per": 24,
  "qtyUnit": "case",
  "innerUnit": "pc",
  "basis": "case",
  "price": 800,
  "photo": "img/miranda-033.jpg"
 },
 {
  "id": "miranda-mini",
  "group": "Pepsi & co",
  "name": "Miranda",
  "size": "mini 150/185",
  "stock": "Miranda mini (Миранда)",
  "per": 30,
  "qtyUnit": "case",
  "innerUnit": "pc",
  "basis": "case",
  "price": 600,
  "photo": "img/miranda-mini.jpg"
 },
 {
  "id": "royal-033",
  "group": "Pepsi & co",
  "name": "Royal",
  "size": "0.33",
  "stock": "Royal 0.33",
  "per": 24,
  "qtyUnit": "case",
  "innerUnit": "pc",
  "basis": "case",
  "price": 700,
  "photo": "img/royal-033.jpg"
 },
 {
  "id": "bb-cola-classic",
  "group": "Big Bear",
  "name": "BB Cola Classic",
  "size": "0.25",
  "stock": "Cola Classic 0.25 (Bigbear Кола)",
  "per": 24,
  "qtyUnit": "case",
  "innerUnit": "pc",
  "basis": "case",
  "price": 870,
  "photo": "img/bb-cola-classic.jpg"
 },
 {
  "id": "bb-cola-arab",
  "group": "Big Bear",
  "name": "BB Cola Arab (Финик)",
  "size": "0.25",
  "stock": "Cola Arab 0.25 (Кола Финик)",
  "per": 24,
  "qtyUnit": "case",
  "innerUnit": "pc",
  "basis": "case",
  "price": 1230,
  "photo": "img/bb-cola-arab.jpg"
 },
 {
  "id": "bb-energy-025",
  "group": "Big Bear",
  "name": "BB Energy Classic",
  "size": "0.25",
  "stock": "Energy 0.25 (Энергит)",
  "per": 24,
  "qtyUnit": "case",
  "innerUnit": "pc",
  "basis": "case",
  "price": 1000,
  "photo": "img/bb-energy-025.jpg"
 },
 {
  "id": "bb-ginseng-025",
  "group": "Big Bear",
  "name": "BB Energy Ginseng",
  "size": "0.25",
  "stock": "Energy 0.25 (Энергит)",
  "per": 24,
  "qtyUnit": "case",
  "innerUnit": "pc",
  "basis": "case",
  "price": 1000,
  "photo": "img/bb-ginseng-025.jpg"
 },
 {
  "id": "bb-energy-045",
  "group": "Big Bear",
  "name": "BB Energy Classic",
  "size": "0.45",
  "stock": "Energy 0.45 (Энергит)",
  "per": 12,
  "qtyUnit": "case",
  "innerUnit": "pc",
  "basis": "case",
  "price": null,
  "photo": "img/bb-energy-045.jpg"
 },
 {
  "id": "bb-ginseng-045",
  "group": "Big Bear",
  "name": "BB Energy Ginseng",
  "size": "0.45",
  "stock": "Energy 0.45 (Энергит)",
  "per": 12,
  "qtyUnit": "case",
  "innerUnit": "pc",
  "basis": "case",
  "price": null,
  "photo": "img/bb-ginseng-045.jpg"
 },
 {
  "id": "bb-lemon",
  "group": "Big Bear",
  "name": "BB Lemonade",
  "size": "0.33",
  "stock": "Lemonade 0.33 (Bigbear-Лимон)",
  "per": 12,
  "qtyUnit": "case",
  "innerUnit": "pc",
  "basis": "case",
  "price": 450,
  "photo": "img/bb-lemon.jpg"
 },
 {
  "id": "bb-pomegranate",
  "group": "Big Bear",
  "name": "BB Pomegranate",
  "size": "0.33",
  "stock": "Pomegranate Drink 0.33 (Bigbear-Гранат)",
  "per": 12,
  "qtyUnit": "case",
  "innerUnit": "pc",
  "basis": "case",
  "price": 450,
  "photo": "img/bb-pomegranate.jpg"
 },
 {
  "id": "bb-cherry",
  "group": "Big Bear",
  "name": "BB Sour Cherry",
  "size": "0.33",
  "stock": "Sour Cherry Drink 0.33 (Bigbear-Чирш)",
  "per": 12,
  "qtyUnit": "case",
  "innerUnit": "pc",
  "basis": "case",
  "price": 450,
  "photo": "img/bb-cherry.jpg"
 },
 {
  "id": "bb-lemonmint",
  "group": "Big Bear",
  "name": "BB Lemon-Mint (Махита)",
  "size": "0.33",
  "stock": "Lemon-Mint Drink 0.33 (Махита)",
  "per": 12,
  "qtyUnit": "case",
  "innerUnit": "pc",
  "basis": "case",
  "price": 450,
  "photo": "img/bb-lemonmint.jpg"
 },
 {
  "id": "bb-strawberry",
  "group": "Big Bear",
  "name": "BB Strawberry",
  "size": "0.33",
  "stock": "Strawberry Drink 0.33 (Bigbear-Клубник)",
  "per": 12,
  "qtyUnit": "case",
  "innerUnit": "pc",
  "basis": "case",
  "price": 450,
  "photo": "img/bb-strawberry.jpg"
 },
 {
  "id": "glory-500",
  "group": "Glory",
  "name": "Glory Energy",
  "size": "500 g",
  "stock": "Glory Energy 500 g",
  "per": 24,
  "qtyUnit": "case",
  "innerUnit": "pc",
  "basis": "case",
  "price": null,
  "photo": "img/glory-500.jpg"
 },
 {
  "id": "glory-250",
  "group": "Glory",
  "name": "Glory Energy",
  "size": "250 g",
  "stock": "Glory Energy 250 g",
  "per": 24,
  "qtyUnit": "case",
  "innerUnit": "pc",
  "basis": "case",
  "price": null,
  "photo": "img/glory-250.jpg"
 },
 {
  "id": "mahita-glory-250",
  "group": "Glory",
  "name": "Mahita Glory",
  "size": "250 g",
  "stock": "Mahita Glory 250 g",
  "per": 24,
  "qtyUnit": "case",
  "innerUnit": "pc",
  "basis": "case",
  "price": null,
  "photo": "img/mahita-glory-250.jpg"
 },
 {
  "id": "behdis-800",
  "group": "Tomato paste",
  "name": "Behdis",
  "size": "800 g",
  "stock": "Behdis 800 g",
  "per": 12,
  "qtyUnit": "case",
  "innerUnit": "pc",
  "basis": "each",
  "price": 110,
  "photo": "img/behdis-800.jpg"
 },
 {
  "id": "shadneh-800",
  "group": "Tomato paste",
  "name": "Shadneh",
  "size": "800 g",
  "stock": "Shadneh 800 g (Shadna)",
  "per": 12,
  "qtyUnit": "case",
  "innerUnit": "pc",
  "basis": "each",
  "price": 105,
  "photo": "img/shadneh-800.jpg"
 },
 {
  "id": "taimaz-800",
  "group": "Tomato paste",
  "name": "Taimaz",
  "size": "800 g",
  "stock": "Taimaz 800 g",
  "per": 12,
  "qtyUnit": "case",
  "innerUnit": "pc",
  "basis": "each",
  "price": 125,
  "photo": "img/taimaz-800.jpg"
 },
 {
  "id": "taimaz-400",
  "group": "Tomato paste",
  "name": "Taimaz",
  "size": "400 g",
  "stock": "Taimaz 400 g",
  "per": 12,
  "qtyUnit": "case",
  "innerUnit": "pc",
  "basis": "each",
  "price": 75,
  "photo": "img/taimaz-400.jpg"
 },
 {
  "id": "rice",
  "group": "Rice & other",
  "name": "Rice",
  "size": "bag",
  "stock": "Rice",
  "per": 20,
  "qtyUnit": "bag",
  "innerUnit": "kg",
  "basis": "each",
  "price": 180,
  "photo": "img/rice.jpg"
 },
 {
  "id": "cumin",
  "group": "Rice & other",
  "name": "Cumin (Зира)",
  "size": "bag",
  "stock": "Cumin",
  "per": 25,
  "qtyUnit": "bag",
  "innerUnit": "kg",
  "basis": "each",
  "price": 280,
  "photo": "img/cumin.jpg"
 },
 {
  "id": "tea",
  "group": "Rice & other",
  "name": "Tea",
  "size": "box",
  "stock": "Tea",
  "per": 20,
  "qtyUnit": "box",
  "innerUnit": "kg",
  "basis": "each",
  "price": 190,
  "photo": "img/tea.jpg"
 },
 {
  "id": "oil",
  "group": "Rice & other",
  "name": "Oil",
  "size": "box",
  "stock": "Oil",
  "per": 1,
  "qtyUnit": "box",
  "innerUnit": "bottle",
  "basis": "each",
  "price": 550,
  "photo": "img/oil.jpg"
 },
 {
  "id": "mint",
  "group": "Rice & other",
  "name": "Mint",
  "size": "box",
  "stock": "Mint",
  "per": 4,
  "qtyUnit": "box",
  "innerUnit": "pack",
  "basis": "each",
  "price": 400,
  "photo": "img/mint.jpg"
 }
];

/* ---------- one-time setup ---------- */

function setup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  ss.setSpreadsheetTimeZone(TZ);

  var sales = ss.getSheetByName(SALES) || ss.insertSheet(SALES);
  if (sales.getLastRow() === 0) {
    sales.getRange(1, 1, 1, SALES_HEADERS.length).setValues([SALES_HEADERS]).setFontWeight('bold');
    sales.setFrozenRows(1);
    sales.getRange(2, COL['Date'], 2000, 1).setNumberFormat('dd.mm.yyyy');
    sales.getRange(2, COL['Time'], 2000, 1).setNumberFormat('@');
  }

  var prod = ss.getSheetByName(PRODUCTS) || ss.insertSheet(PRODUCTS);
  if (prod.getLastRow() === 0) {
    var rows = [PRODUCT_HEADERS];
    START_PRODUCTS.forEach(function (p) {
      rows.push([p.id, p.group, p.name, p.size, p.stock, p.per, p.qtyUnit, p.innerUnit, p.basis,
        p.price === null ? '' : p.price, p.photo, 'Y']);
    });
    prod.getRange(1, 1, rows.length, PRODUCT_HEADERS.length).setValues(rows);
    prod.getRange(1, 1, 1, PRODUCT_HEADERS.length).setFontWeight('bold');
    prod.setFrozenRows(1);
  }

  var set = ss.getSheetByName(SETTINGS) || ss.insertSheet(SETTINGS);
  if (set.getLastRow() === 0) {
    var code = String(Math.floor(1000 + Math.random() * 9000));
    set.getRange(1, 1, 5, 2).setValues([
      ['Setting', 'Value'],
      ['Next invoice number', 110],
      ['Shop code', code],
      ['Sellers (comma-separated)', ''],
      ['How to use', 'Phones ask for the shop code once. Change prices or add products on the Products tab; phones pick it up next time they open.']
    ]);
    set.getRange(1, 1, 1, 2).setFontWeight('bold');
    set.getRange(3, 2).setNumberFormat('@').setValue(code);
  }
  var first = ss.getSheetByName('Sheet1') || ss.getSheetByName('Лист1');
  if (first && first.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(first);
  return 'Setup done. Shop code: ' + set.getRange(3, 2).getValue();
}

/* ---------- web endpoints ---------- */

function doGet(e) {
  var p = (e && e.parameter) || {};
  try {
    if (!codeOk_(p.code)) return json_({ ok: false, error: 'bad_code' });
    if (p.action === 'products' || !p.action) {
      return json_({ ok: true, products: readProducts_(), sellers: readSellers_() });
    }
    return json_({ ok: false, error: 'unknown_action' });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

function doPost(e) {
  var body;
  try {
    body = JSON.parse(e.postData.contents);
  } catch (err) {
    return json_({ ok: false, error: 'bad_json' });
  }
  if (!codeOk_(body.code)) return json_({ ok: false, error: 'bad_code' });

  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(25000);
  } catch (err) {
    return json_({ ok: false, error: 'busy' });
  }
  try {
    if (body.action === 'sale') return json_(saveSale_(body.sale));
    if (body.action === 'cancel') return json_(cancelSale_(body.saleId, body.seller));
    return json_({ ok: false, error: 'unknown_action' });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    SpreadsheetApp.flush();
    lock.releaseLock();
  }
}

/* ---------- sales ---------- */

function saveSale_(sale) {
  if (!sale || !sale.id || !sale.lines || !sale.lines.length) return { ok: false, error: 'empty_sale' };
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SALES);

  // Same sale sent twice (phone retried after a bad connection) → give back the same number.
  var existing = findSaleRows_(sheet, String(sale.id));
  if (existing.length) {
    var inv = sheet.getRange(existing[0], COL['Invoice №']).getValue();
    return { ok: true, invoice: inv, duplicate: true };
  }

  var invoice = nextInvoice_(ss);
  var when = sale.createdAt ? new Date(sale.createdAt) : new Date();
  if (isNaN(when.getTime())) when = new Date();
  var day = when; // shown as a date (dd.mm.yyyy) in the sheet's Moscow time zone
  var time = Utilities.formatDate(when, TZ, 'HH:mm');
  var received = Utilities.formatDate(new Date(), TZ, 'dd.MM.yyyy HH:mm');
  var seller = clean_(sale.seller), customer = clean_(sale.customer), note = clean_(sale.note);

  var rows = [];
  sale.lines.forEach(function (l) {
    var qty = num_(l.qty), per = num_(l.per), price = num_(l.price);
    var basis = l.basis === 'each' ? 'each' : 'case';
    var sum = basis === 'each' ? qty * per * price : qty * price;
    var name = clean_(l.name) + (l.variant ? ' – ' + clean_(l.variant) : '');
    rows.push([invoice, day, time, seller, customer, name, clean_(l.stock), clean_(l.group),
      qty, per, qty * per, price, basis === 'each' ? 'per ' + clean_(l.innerUnit || 'piece') : 'per ' + clean_(l.qtyUnit || 'case'),
      round2_(sum), 'OK', note, String(sale.id), received]);
  });
  var discount = num_(sale.discount);
  if (discount) {
    rows.push([invoice, day, time, seller, customer, 'Discount (offer)', 'Offer / discount', '',
      '', '', '', '', '', -Math.abs(discount), 'OK', note, String(sale.id), received]);
  }
  var start = Math.max(sheet.getLastRow(), 1) + 1;
  sheet.getRange(start, 1, rows.length, SALES_HEADERS.length).setValues(rows);
  sheet.getRange(start, COL['Date'], rows.length, 1).setNumberFormat('dd.mm.yyyy');
  return { ok: true, invoice: invoice };
}

function cancelSale_(saleId, seller) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SALES);
  var rows = findSaleRows_(sheet, String(saleId || ''));
  if (!rows.length) return { ok: false, error: 'not_found' };
  var stamp = 'CANCELLED ' + Utilities.formatDate(new Date(), TZ, 'dd.MM HH:mm') + (seller ? ' by ' + clean_(seller) : '');
  rows.forEach(function (r) { sheet.getRange(r, COL['Status']).setValue(stamp); });
  return { ok: true, invoice: sheet.getRange(rows[0], COL['Invoice №']).getValue() };
}

function findSaleRows_(sheet, saleId) {
  var last = sheet.getLastRow();
  if (last < 2 || !saleId) return [];
  var ids = sheet.getRange(2, COL['Sale ID'], last - 1, 1).getValues();
  var out = [];
  for (var i = 0; i < ids.length; i++) if (String(ids[i][0]) === saleId) out.push(i + 2);
  return out;
}

/* ---------- settings / products ---------- */

function settingCell_(ss, label) {
  var set = ss.getSheetByName(SETTINGS);
  var vals = set.getRange(1, 1, Math.max(set.getLastRow(), 1), 1).getValues();
  for (var i = 0; i < vals.length; i++) if (String(vals[i][0]).trim() === label) return set.getRange(i + 1, 2);
  throw new Error('Setting not found: ' + label + ' – run setup()');
}

function nextInvoice_(ss) {
  var cell = settingCell_(ss, 'Next invoice number');
  var n = parseInt(cell.getValue(), 10);
  if (!n || n < 1) n = 1;
  cell.setValue(n + 1);
  return n;
}

function codeOk_(code) {
  var want = String(settingCell_(SpreadsheetApp.getActiveSpreadsheet(), 'Shop code').getValue()).trim();
  return want === '' || String(code || '').trim() === want;
}

function readSellers_() {
  var v = String(settingCell_(SpreadsheetApp.getActiveSpreadsheet(), 'Sellers (comma-separated)').getValue());
  return v.split(',').map(function (s) { return s.trim(); }).filter(String);
}

function readProducts_() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(PRODUCTS);
  var last = sheet.getLastRow();
  if (last < 2) return [];
  var vals = sheet.getRange(2, 1, last - 1, PRODUCT_HEADERS.length).getValues();
  var out = [];
  vals.forEach(function (r) {
    if (!r[0] || String(r[11]).trim().toUpperCase() === 'N') return;
    out.push({
      id: String(r[0]).trim(), group: String(r[1]), name: String(r[2]), size: String(r[3]),
      stock: String(r[4]), per: num_(r[5]) || 1, qtyUnit: String(r[6] || 'case'),
      innerUnit: String(r[7] || 'pc'), basis: String(r[8]).trim() === 'each' ? 'each' : 'case',
      price: r[9] === '' ? null : num_(r[9]), photo: String(r[10] || '')
    });
  });
  return out;
}

/* ---------- helpers ---------- */

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function num_(v) {
  if (typeof v === 'number') return isFinite(v) ? v : 0;
  var n = parseFloat(String(v || '').replace(/\s/g, '').replace(',', '.'));
  return isFinite(n) ? n : 0;
}

function round2_(n) { return Math.round(n * 100) / 100; }

// Text typed on a phone must never become a formula in the sheet.
function clean_(v) {
  var s = String(v === undefined || v === null ? '' : v).slice(0, 200);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}
