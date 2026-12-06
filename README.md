# Shop Sales – phone app for the shop's debts and sales

Two parts, switched with the **Debts | Sales** buttons at the top:

- **Debts**: the customers' debt notebook on the phone. Record "took goods" (with the paper invoice №) and "paid", see who owes what, and send customers their statement.
- **Sales**: sellers pick products by picture, type the number of cases, and tap **Send**. The sheet gives the invoice number and date automatically.

Everything goes into one Google Sheet, and Excel can pull it in with **Refresh**.

**Purchases** (new button), and **Records** and **Inventory** inside Sales, are for everybody – see *Sales records, purchases and inventory* below. The accountant's **full-access account** also gets **Shipments**.

**Languages:** English, Русский and فارسی (right-to-left). Each phone picks its language automatically from the phone's settings, and anyone can change it under **👤 name → Language**. In Persian, customers' Persian names are shown first.

> **Privacy:** `Data.gs` holds the customers' names and debts from the notebook. Keep `Code.gs` and `Data.gs` **only** on your computer and in the Google Sheet. **Never upload them to GitHub**, because the repository is public.

## Updating the Google script (two files: Code.gs and Data.gs)

The script comes as two files because one very long file got damaged when it was pasted into the Google editor.

1. In the Google Sheet, go to **Extensions → Apps Script**.
2. **Code.gs:**
   - Open `Code.gs` in Notepad. If it was already open, close it and open it again.
   - Press **Ctrl+A**, **Ctrl+C**.
   - In Apps Script, click **Code.gs** on the left, click inside the code, then press **Ctrl+A** and **Delete**. Check that the editor is now empty.
   - Press **Ctrl+V**. The last line number should be about **2050**.
3. **Data.gs:**
   - Click **+** next to *Files*, choose **Script** and name it `Data`.
   - Delete its few lines.
   - Open `Data.gs` in Notepad, then **Ctrl+A**, **Ctrl+C**, and **Ctrl+V** into the new file. It should be about **1746** lines.
   - If `Data` already exists, select everything in it, delete it, and paste the new one.
4. Press **Ctrl+S**. It must save without an error.
5. Only if the **Customers** and **Debts** tabs don't exist yet: choose **setupDebts** in the function list and click **▶ Run**. It never touches tabs that already have data.
6. Go to **Deploy → Manage deployments → ✏️ (edit)**. Set **Version: New version** and click **Deploy**. The link stays the same, so phones keep working.
7. **First time only, after this update:** open the app with the accountant account, go to **Sales → 📒 Records** and tap **Import from Excel data**. It copies the paper sales, the purchases and the product list from `Data.gs` into the sheet once (a second tap does nothing).
8. **Recommended:** change the **Shop code** (Settings tab, B3) to 6–8 digits. Each phone then has to type the new code once (tap the name button at the top).

**Files**

| File | What it is | Where it goes |
|---|---|---|
| `index.html` | the app | GitHub |
| `sw.js`, `manifest.json`, `icon-192.png`, `icon-512.png` | let the app install on the home screen and open without internet | GitHub |
| `img/` | product photos (names in `img/PHOTO-NAMES.txt`) | GitHub |
| `Code.gs`, `Data.gs` | the script (Code.gs) and the starting products + notebook history (Data.gs) | Google Sheet → Apps Script, as two files – **never GitHub** |

---

## A. Google Sheet (about 10 minutes, on a computer)

1. Open **sheets.google.com** and create a blank spreadsheet. Name it **Shop Sales**.
2. Menu **Extensions → Apps Script**. Delete the few lines that are already there and paste the **whole** `Code.gs`. Then click **+ → Script**, name it `Data`, delete its few lines and paste the whole `Data.gs`. Click the save icon.
3. At the top, in the function list, choose **setup**, then click **Run**.
   Google asks for permission. Click **Review permissions**, pick your account, then **Advanced → Go to Shop Sales (unsafe) → Allow**. This warning is normal for a script you wrote yourself.
4. Go back to the sheet. You now have three tabs:
   - **Sales**: the phones write here. Don't change the column order.
   - **Products**: the product list the phones show. You can change prices here.
   - **Settings**: the **shop code** (give it to the sellers), the **next invoice number** (starts at 110), **Sellers**, where you write the names separated by commas, for example `Matin, Reza, Nasim`, and **Shop name**, which is printed at the top of the PDF statements (phones pick it up the next time the app is opened).
5. In Apps Script, click **Deploy → New deployment**, then the gear icon → **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Click **Deploy** and copy the **Web app URL**. It ends with `/exec`.

> If you change `Code.gs` later, use **Deploy → Manage deployments → ✏️ → Version: New version → Deploy**. This keeps the same link. A *New deployment* would make a new link.

**Before anything else:** with the VPN **off**, open the sheet on a seller's phone and check that it opens. Google services are sometimes blocked in Russia.

## B. Put the app online with GitHub Pages

1. Open `index.html` in Notepad. Near the bottom, find

   ```
   API_URL: ''
   ```

   and paste the Web app URL between the quotes:

   ```
   API_URL: 'https://script.google.com/macros/s/AKfy…/exec'
   ```

2. On github.com create a new **public** repository, for example `shop-sales`.
3. **Add file → Upload files** and upload `index.html`, `sw.js`, `manifest.json`, `icon-192.png`, `icon-512.png` and the `img` folder with the photos. Then **Commit**.
4. In the repository, go to **Settings → Pages → Build and deployment → Deploy from a branch → main / (root) → Save**.
   After about a minute the app is live at `https://<your-github-name>.github.io/shop-sales/`.

## C. Each seller's phone (1 minute)

1. Open the link in **Chrome** (Android) or **Safari** (iPhone).
2. Add it to the home screen:
   - Android: **⋮ → Add to Home screen** (or **Install app**)
   - iPhone: **Share ⬆ → Add to Home Screen**
3. Open it, type the **shop code**, and tap your name. Done. The app remembers both on that phone.

## D. Get the data into Excel (only with the shop code)

Excel reads the tables through the same Google link as the app, and **only answers when the link contains the shop code**. Without the right code it just says "Wrong shop code". Don't use Google's *Publish to web*, because that link has no code. If you already published, go to **File → Share → Publish to web → Published content & settings → Stop publishing**.

Your links: take the app's Google link (ends with `/exec`), add one of these at the end, and put your shop code instead of `1234`:

| Table | Add to the link |
|---|---|
| Debts – one row per record (cancelled ones left out) | `?action=csv&tab=Debts&code=1234` |
| Balances – one row per customer: took, paid, balance, unpaid since, last payment | `?action=csv&tab=Balances&code=1234` |
| Customers | `?action=csv&tab=Customers&code=1234` |
| Sales | `?action=csv&tab=Sales&code=1234` |

Add `&all=1` to Debts or Sales if you also want the cancelled rows.

1. In Excel: **Data → From Web**, paste the full link, then **OK**. If Excel asks how to connect, choose **Anonymous → Connect**.
2. Click **Load**. A new sheet with the table appears. Repeat for each table you want.
3. Whenever you want the latest data: **Data → Refresh All**.

If Russian or Persian letters look broken, click **Transform Data**, set **File Origin = 65001: Unicode (UTF-8)**, then **Close & Load**.
If you change the shop code, edit the code in each link: **Data → Queries & Connections**, right-click the query, choose **Edit**, open **Source** and change the code.

---

## How it works day to day

- **A sale**: tap a product picture → type cases (or use +1 / +5 / +10) → the price is already filled in, so change it only if it's different → **Add to sale** → repeat → **Check & send** → customer (optional), discount (optional) → **Send sale**. The screen shows the invoice number.
- **No internet**: the sale is saved on the phone (yellow **⏳ not sent** badge) and sent by itself when the internet comes back. You can also tap the badge to send it.
- **Mistake after sending**: open **History**, tap the sale, then **Cancel this sale**. The rows stay in the sheet with *CANCELLED* in the Status column. Don't count those rows.
- **Customer copy**: **Show invoice** → screenshot it, or **Share / copy** and send it on WhatsApp or Telegram.
- **Prices and products**: change them on the **Products** tab. Phones get the new list the next time the app opens (or from **👤 name → Update product list now**).
  - To hide a product, set **Active** to `N`.
  - To add one, add a row with a new **ID** (lowercase, no spaces) and put its photo in `img/` as `<ID>.jpg`.
  - **Price basis**: `case` means sum = cases × price. `each` means sum = cases × per unit × price, which is used for tomato paste (price per piece) and rice, cumin and tea (price per kg).
- **Same sale sent twice** because of a bad connection: the sheet notices and keeps only one copy.
- **Changing the shop code** in Settings: every phone then has to type the new code (tap the name button at the top).

## Debts – how it works

- **Home screen**: what customers owe us and what we owe, with the biggest debts first. The filters are **Owe us · Late 14+ days · We owe · Settled · All**. You can search by name, container code or phone. "since 05.11 · 24 d" means he has owed money since 5 November, 24 days ago. It shows in red after 14 days.
- **+ Took goods**: choose the customer, type the **sale invoice № from the накладная** and the amount, then tap Save. If that invoice number is already on someone's page, the app warns you and asks for a second tap.
- **No bill number yet?** It saves straight away, with a single tap. The only reminder is a yellow **⚠ N record(s) have no bill number** box at the top of the customers screen (the Debts home). Tap **Show them**, then a record, to add the number. There are no other warnings: not when saving, not on the customer page.
- **+ Paid**: choose the customer, type the amount, choose cash, card or transfer, then tap Save. After saving, **Send receipt to customer** copies or shares a short message in Persian (رسید … باقی …).
- **Customer page**: balance, "unpaid since" and last payment, then every record with the running balance (newest first). **Edit** adds a phone (tap it to call), container code, Persian name or note.
- **Adding details later**: tap any record on a customer page. You can add or change its **date**, **invoice/bill №**, **details – what it was for** (for example "10 cases Cola 0.33, 5 Fanta") and, for payments, **how it was paid**. Then tap **Save details**. The **amount can't be changed** on a phone (only in the Google Sheet, or by the full-access account below). A bill number can be changed but not removed. Old notebook records that never had one can get a date and details without it. The sheet records who changed it and when in the **Edited** column.
- **📄 Statement (PDF)**: makes a clean A4 PDF of the customer's whole page **in Russian**: shop name, date, customer, code, phone, and the balance at the top. Then a table with Дата · Описание (type, накл. №, how paid, and the details) · Взял · Оплатил · Остаток, the totals, and page numbers. On a phone it opens the share menu (WhatsApp, Telegram…). On a computer it is saved to Downloads. **Send as text instead** gives the same thing as a short Russian message. The customer's name is printed without our own remarks in brackets, for example "Abdulmajid (neighbour)" prints as "Abdulmajid". The details print exactly as typed, so type them in Russian if the customer should read them.
- **Suppliers / "we owe him"** pages (Qasim/Hashem, Bakhta, Shahram) have **We received** (goods or money from him) and **We paid / he took**.
- **Mistake / cancelling a record**: other phones can't do it. The accountant can, either in the app with the full-access account (below), or in the Google Sheet: **Debts** tab → find the row (Ctrl+F) → in the **Status** column (K) type **CANCELLED**. To undo, type **OK** again. Phones show the change after **↻ Update**. Never delete rows.
- **No internet**: everything recorded is kept on the phone (⏳) and sent automatically later. The last downloaded debt book stays readable offline.
- **Sales part (later, with a printer)**: on *Check & send*, choose **On credit** or **Part paid** and pick the customer. The sale then goes onto his debt page with its invoice number by itself.

### Pages in US dollars (the exchange office)
When you make a new customer you can choose the page's currency: rubles (normal) or **US dollars**. A dollar page (for example «Kabul – Amirian exchange») keeps every amount in dollars, and each line also keeps the **rate** (rubles per $) and the **rubles**. In the entry form type the dollars, or the rubles, or the rate – the other two are worked out. Cash that moves through the shop till is counted in rubles, so a cash line needs the rate or the rubles. Dollar pages are shown on their own line under the totals and are never added to the ruble totals. The currency is chosen once, when the page is made.

### Name suggestions
Wherever you type a person or a seller (sales cart customer, sales-record customer, purchase supplier/buyer, shipment «Bought from», cost «Paid to») the app suggests the names from the Debts page.

## Records, the cash book and the debt pages stay in step

A sales record is not just a note: when you change how it was paid, the other books change with it (Code.gs does this on every save).

- **Paid in cash** -> a cash entry `paper-<invoice no.>` for the counted total (or, for part paid, the part paid). **On credit** -> that cash entry is cancelled and a line `inv-<invoice no.>` is put on the debt page. Change it back and the cash entry returns and the debt line is cancelled. Changing, adding or deleting a line of the record updates the amounts.
- A bill that is already on the page from before (typed by hand with the same invoice number) is not doubled.
- **On credit** fills "Went on debt" with the whole invoice by itself; only for "Part paid" you write the paid part.
- The "where the money went" note is rewritten when the way of paying changes.

## Name suggestions

Every name field (customer, debt page, supplier, buyer, paid to...) shows a dropdown while you type. It narrows with every letter (Latin, Persian, Russian; the typed letters are highlighted) and shows the Persian name and shop code under each name. Tap a name to fill the field.

## Full-access account (the accountant)

One seller name has full access. It is set in the **Settings** tab:

| Setting (column A) | Value (column B) |
|---|---|
| `Admin (full access)` | the seller name, e.g. `Matin` |
| `Admin password` | type the password here (at least 6 characters, letters + digits). As soon as you press Enter it turns into `sha256:…` so nobody can read it. To change it, type a new one over it. Empty = no full access (the name then works like any seller). |

On the phone, choosing that name asks for the password (once per phone). Other phones can't use that name without it. After 8 wrong passwords the account is locked for 15 minutes. With full access you get:

- **📜 Log** (top bar): one line per event, by day, newest or oldest first, in plain words (for example “Mirza: record deleted · took goods 600 ₽”). Each day has a short summary line (sales, payments, new debts). **Tap a line** to open the details: old → new for every changed field, and **↩ Bring it back** for deleted things. Buttons: **All** (everything except logins and the old notebook import) · **Money** (sales, debts, cash in and out) · **To check** (changed, deleted, cash counts, hand edits in the sheet) · **Customers** · **Other** (logins, wrong passwords, notebook import). The drop-down picks one person, and the search box finds a name, bill number, amount or person. Cash entries are in the Log too. The same list is in the **Log** tab of the sheet. Don't edit that tab.
- **Change anything in a record**: tap a record. As well as the date, bill № and details, you can change the **amount**, the **type** (took / paid / discount …) and the **customer**, or remove a bill №.
- **Delete a record** (button at the bottom of the record). It is not erased: the Status becomes `CANCELLED … by Matin (in the app)`, and **↩ Bring it back** in the Log undoes it.
- **Delete a customer** (customer → Edit → Delete this customer). This also deletes his records, and **↩ Bring it back** in the Log restores him with the same records.
- **Change password**: 👤 name → Change password. If the password is changed (in the app or in the sheet), other phones logged in as that name ask for it again. Their waiting records stay on the phone until it is typed.

The Log starts the first time the new script runs. Older history is rebuilt from the tabs: when each record reached the sheet and who sent it; the paper-notebook records by their own date. Changes made before the Log existed show only *that* something changed, not the old value.

**Debts sheet columns:** Date · Customer ID · Customer · Type (took / paid / discount / received / gave) · Invoice № · Took (+) · Paid (−) · Method · Note · Seller · Status · Entry ID · Page in book · Received · Edited.
Balance of a customer = sum of *Took* − sum of *Paid* over rows whose Status is OK. To bring it into Excel, use the **Debts** or **Balances** link from section D.

## Cash in the shop

The **Cash** tab (and the green bar at the top of Debts and Sales) shows the cash that is in the shop now. Everybody sees it. The app never stores a separate balance; it works it out every time:

- **+** sales paid in **Cash**, customer payments with method **Cash**, and **+ Cash in** entries
- **−** payments to suppliers with method **Cash** (**We paid / he took**) and **− Cash out** entries (supplier, rent, wages, transport, other)
- Card, transfer and credit sales are listed under **All payments** (marked "not cash") but do not change the cash.

**Starting it (once, Matin only):** open **Cash**, type the cash that is in the shop and the day it starts, tap **Start**. Everything dated before that day is ignored, so older sales and notebook payments do not count.

**Counting the cash (Matin only):** type what you counted and tap **Set to counted amount**. The app adds a correction entry for the difference (for example −250) and writes it in the Log.

**Details of every row (everybody):** tap any row of the cash list to see what it is, the amount, date and time, customer, invoice, how it was paid, who entered it, the note, the goods of a sale, whether it adds to or takes from the cash, and the cash after it.

**Changes (Matin only, shown at the bottom of the details):**
- a **Cash in / Cash out** entry: **Change this entry** (amount, type, category, date, note) or **Delete this entry** (it stays in the **Cash** sheet marked CANCELLED); the sheet's **Edited** column and the Log show who changed what
- a **correction** made by counting: change its amount (it keeps its sign) or note
- a **customer / supplier payment**: **Open the debt record** goes to the normal debt edit screen
- a **fully paid sale**: change **Cash / Card / Transfer** (the cash follows) or **Cancel this sale**
- the **start** row: change the start day or opening amount

**On the sale screen** choose **Paid / On credit / Part paid** and then **Cash / Card / Transfer**. The history, the invoice and the Sales sheet show how each sale was paid. Sales made before this update have no payment method and are not counted in the cash.

Sheet side: a **Cash** tab (Date · Type in/out/fix · Amount · Category · Note · Seller · Status · Entry ID · Received) and two Settings rows, **Cash start date** and **Cash opening balance**, are created by the app by itself.

## Shop costs

The 4th button at the top, **Costs**, is for money the shop spends: rent, wages, food and tea, transport, bags, repairs, market fees and so on. **Nasim's personal withdrawals** have their own kind (a purple-tagged bar) and are counted in the shop costs total.

- **Top card:** the shop costs of one month (‹ › change the month; tap the month name for *All months*), and under it how they were paid (cash in the shop, Nasim's own money, card, transfer…).
- **By kind:** one bar per kind, biggest first. Tap a bar to see only those costs; tap ✕ to see all again.
- Nasim's personal withdrawals are one of the bars by kind, and are inside the total.
- **List:** grouped by day, with the day's total. Search finds what for, paid to, amount or who.
- **+ Add a cost:** type the amount, tap the kind (big buttons with pictures), optionally what for / paid to / note, choose **Paid from** and the day (Today / Yesterday buttons). Earlier costs of the same kind show as quick buttons (for example *Lunch · 500*) – one tap fills the form.
- Tap a cost to see it. **↻ Add the same again** copies it for today (handy for rent and wages). The accountant can **Change** or **Delete** it; deleted costs can be brought back from the Log.
- **Paid from = Cash in the shop** also takes the money out of the cash book (from the cash start day). Other ways do not change the cash.
- In the Cash page, **− Cash out** is now for suppliers, taking money to the bank / safe, and other things. A button there sends rent, wages, food… to the Costs page instead.
- Everybody can add costs. They go to the **Costs** tab of the Google Sheet (the same kinds as the Excel *Costs* tab). If the phone has no internet, the cost waits on the phone (⏳) and is sent later.

## Shipments (full access only)

The 5th button, **Shipments**, is only for the accountant (the admin account with its password) – sellers do not see it, and the server refuses to send it to them. It is the app version of the Excel *Shipments* sheet: every shipment from abroad, every cost on the way, and the **REAL cost of every carton**.

- **Top cards:** how many shipments are still on the way, their real cost in US $, and what is not paid yet (route costs + dinar still owed to the seller).
- **Shipment cards:** a little train moves along the route *Bought → Loaded → On the way → At customs → In Moscow → In stock*; under it the real cost per carton, cartons, total cost, a colour bar of what the price is made of, and warnings (⚠ missing rate, ⏳ unpaid, "N stages empty").
- **Open a shipment:** the big number is the real cost per carton = bought price + route costs ÷ all cartons (the same rule as Excel: every cost is shared equally over every carton). Tap a step of the route to move the shipment on (saved with today's date).
- **How the price builds up:** one bar and a list: goods, then each of the 6 stages (Iraq, to Incheh Borun, wagon, Kazakhstan, to Moscow, Food City) with $ and %. Empty stages are marked "not filled yet" – tap one to jump to it.
- **Six stage cards:** each lists its costs (amount in USD / dinar / rubles, "whole shipment" or "each car" × cars, paid or not). Quick buttons (Customs, Unloading & loading, QR codes, Wagon fare…) open the form already filled; the form shows live what the cost adds to every carton.
- **Goods:** each line shows bought $ + route $ = REAL $ per carton, in ₽ (needs the rubles-per-$ rate) and per piece. Changing a cost or adding cartons recalculates everything at once.
- **Money in dinar:** goods + Iraq costs in dinar, what was paid, what is still owed.
- **Selling-price helper:** pick +10 … +40 % and see what to sell each product at (per carton and per piece, in ₽).
- **Real price list** (second tab): every product of every shipment, newest first – "what does Cola REALLY cost us?". Search by name.
- **Share the cost table** sends / copies a plain-text table of the shipment.
- Rates (dinar per $, rubles per $), dates, the wagon number, notes: **Change the shipment**. Deleted shipments, costs and goods stay in the sheet marked CANCELLED, and every change has a line in the Log.
- **Cars (trucks):** a wagon is split into its cars again in Aktau. The card **Cars (trucks)** lists each car: from → to, status (waiting / loaded / on the way / arrived), loading date, freight (truck rent – in tenge, dollars, dinar or rubles), whether the prepayment is paid (yes / no / not known yet) and the cartons of every product on that car. The freight of every car is counted into stage 4 (To Moscow) – it needs the **Tenge per 1 US $** rate (Change the shipment); until it is typed the freight shows "no rate" and is NOT counted. The card also shows how many of the wagon's cartons are already on cars.
- Needs the new Code.gs: it makes the tabs **Shipments**, **Ship costs**, **Ship goods** and **Ship cars** in the Google Sheet by itself (the new column *Tenge per $* is added at the end of **Shipments**). Paste the new Code.gs into Apps Script and deploy a new version, otherwise the cars cannot be saved.

## Sales records, purchases and inventory

Everything typed from the paper invoices and the purchase receipts (receipts.xlsx) now lives in the app.

| | Sellers (Nasim, Reza…) | Full-access account (accountant) |
|---|---|---|
| See records, purchases, products, inventory, where the money went | ✔ | ✔ |
| **Add** a new record, line, purchase, purchase line or product | ✔ | ✔ |
| **Change** something that is already there | – | ✔ |
| Delete / bring back, the Excel import | – | ✔ |

The server enforces this, not only the buttons. Nothing is deleted for good: a deleted item stays in the sheet marked CANCELLED and can be brought back, and every change or addition has a line in the Log with the name of who did it.

**Sales → 📒 Records** (the paper invoices)
- Top cards: sold (counted), paid at the sale, on credit – and a ⚠ line if some credit is not on any debt page.
- The list is grouped by day. Search by number, customer or product; chips *Paid / On credit / Part paid / ⚠ To check / Not counted / Deleted*.
- **Open a record:** counted total next to the total written on the paper (and the difference), then **Where the money went**: paid how (cash / card / transfer), or on whose debt page it went – with the matching line and the customer's balance, and a button to open that page. Below it every product line; tap a line to change it, **+ Add a line** to add one.
- **Change** (accountant only) the number, date, customer, written total, state (normal / cancelled / ignored / removed / empty / no photo yet), how it was paid, the debt page, photo name, note. **Delete** keeps it in the sheet as CANCELLED.
- A line has: product as written, the **stock product** it is linked to (type any known spelling), quantity, pieces per case, price, sum (worked out for you, never changed silently), *count it in sales and inventory: yes / no*, and the question or assumption that was noted. Adjustment lines (discounts) have no quantity.
- Sales made in the app itself are not edited here (they are in the **Sales** tab; use the existing cancel / payment buttons). They are still counted in the inventory.
- A paper record paid in cash is written to the Cash book as a cash sale of its day (once the Cash book is started), and a record on credit writes the debt line on the customer's page – all by itself, again whenever the record or its lines change.

**Purchases** (new top button)
- Cards: bought, paid so far, we owe. US-dollar purchases are noted separately and not added to the ruble totals.
- Each purchase: supplier, date, total, paid, how it was paid, how the total is known, the supplier's debt page (with a button), and its products. Warnings: lines do not add up to the total (one tap sets the total to the lines), no product lines, no date, money owed but no debt page, a line not linked to a stock product.
- **+ New purchase** (the debt page must be a real page – pick it from the list or tap *Create page*), change, delete / bring back, add lines (the sum is checked against *quantity × price* and *quantity × pieces × price*).

**Stock (books)** (Sales → 📦 Stock, or the button in Purchases)
- **Stock = bought − sold** (the books), worked out live for every stock product: bought = the purchase lines; sold = the record lines marked *counted* + sales made in the app. Cases for case products, kg / bottles / packs for the others. The figures for the 43 Excel products equal the **Stock** sheet of receipts.xlsx.
- Status like in Excel: in stock · sold out · **CHECK** (more sold than bought) · no purchase yet.
- Open a product: bought / sold / in stock (also in pieces), average cost, value at cost, sales, estimated profit, who buys it, and two lists – **Sold** (tap a record to open it) and **Bought** (tap a purchase to open it). From a record or purchase line, tap the 📦 chip to jump to the product.
- **+ New product**, change group / counting unit / pieces per case / other names, delete (only if nothing uses it) / bring back. The name itself is never changed, because it links purchases and sales.

New tabs in the Google Sheet (made by the script): **Invoices**, **Invoice lines**, **Purchases**, **Purchase lines**, **Stock items**.

## Inventory count (tab: counting the goods in the shop and the storage)

Tab **Inventory** (next to Purchases). It lists every stock product, grouped by brand.
- For each product type **In shop** and **In storage**; the total is added up for you. You can type sums: `3+2`, and for products counted in cases `2+7p` means 2 cases and 7 pieces. **None left** fills both with 0.
- **Should have** is always what the books say: **bought − sold**. It is shown on every row and nothing has to be typed. After you count, a chip says *Matches books*, *Missing N* or *+N extra*.
- **Expiry date**: under each product tap **+ Expiry date** and pick a date; a product can have as many dates as you like. Tap ✕ on a date to remove it. Dates within 30 days turn yellow, past dates red (*expired*). A filter **⏰ Expiry** appears at the top when something expires within 30 days. The dates are saved with the same **Save** button, in the Sheet tab **Stock expiry** (one line per date), and they are in the Excel download too.
- Top card: counted X of Y with a progress bar, how many are less / more than the books, and the cost value of what you counted. Chips filter *Not counted / Counted / ≠ books*; there is also a group filter and a search.
- What you type is kept on the phone while you count (you can close the app). **Save** writes it to the sheet; if there is no network it stays on the phone and you press Save again later. After **Save** the numbers stay on the screen (the count does not start over); the Save button comes back only when you change something. The count is **not** cut off at midnight: the saved numbers come back in the boxes on every phone (they are read from the Sheet) until you press **Start a new count** (next to the “Share the differences” button) – that empties the boxes; the history stays. Test: `e2e_inv.py`.
- **Share the differences**: one message with every product whose count is not the same as the books.
- **+ New product** adds a product to the list right from here (sellers can add too).
- Everybody with the shop code can count; counts go to the tab **Stock counts** (one line per product per count; "Should have" there is the books number at that moment).
- **Update Code.gs** (deploy a new version) once, so that the tab **Stock expiry** can be created.

## Other improvements in this version
- **Debt pages are chosen from the list.** In a purchase and in a sales record, the debt page must exist: type a few letters, tap a suggestion, or tap **Create page “…”** (it opens the new-page form already filled in, and brings you back). A typo can no longer create or rename a customer. (Old records keep the page they already have.)
- **Paper invoices in the app.** *Records → + New record*: the number is suggested (last + 1), add products from the list with quantity and price, the written total is added up, choose paid (cash / card / transfer), on credit or part – and the debt page and the Cash book follow by themselves.
- **A payment can pay a bill.** On a customer page, *+ Paid* shows his open bills: tick them, the money is shared oldest first, and each bill gets its own payment line with the bill number. The page shows ✔ settled or “N left” next to each bill.
- **✔ Checks** (full access, top of the Debts / Sales / … screens; a number shows how many things need a look). One clean screen with four groups – records that do not add up, purchases to check, stock below zero, debts without a bill number – each opens to a short list; tap a line to fix it.
- **⬇ Download Excel** (on the Checks screen): one .xlsx with Debts, Debt ledger, Records, Record lines, Purchases, Purchase lines, Stock, Cash book and the last Inventory counts. It is made on the phone.
- **Count the drawer** (Cash tab, full access): shows what should be in the drawer, a notes calculator (5 000 … 10 ₽ and coins), the difference as you type (short / over / exact), asks before correcting, and lists the earlier counts.

## Sales sheet columns

Invoice № · Date · Time · Seller · Customer · Product · Stock item · Group · Qty · Per unit · Pieces / kg · Price · Price basis · Sum · Status · Note · Sale ID · Received · Payment (paid / credit / part) · Paid by (cash / card / transfer)

The **Stock item** names are the same as on the *Stock* sheet of receipts.xlsx, so app sales can be counted with the same formulas.

## "We paid him" on any debt page

Every customer page now has a third button, **− We paid him (money from the shop cash)**. Use it when the shop hands money to someone (not goods): pick the method (cash / card / transfer / other), the amount and the date. The entry is type `gave`:
- the page balance goes up (he owes us more / we owe him less),
- it appears in the **Cash** tab as "Paid to …" (money out) when the method is cash, and lowers the expected cash balance,
- it shows in the page history, the activity log, and the PDF/text statement ("Выплачено вам").
Suppliers already had this button. Edit or delete it like any other line (tap it in the history). Test: `e2e_gave.py`.

## A purchase paid from the shop cash

On **Purchases → + New purchase / Edit** there is a **Paid from** choice: *Cash from the shop* or *Not from the shop cash*.
- With *Cash from the shop* and an amount in **Paid so far**, the app writes one cash-out line to the Cash tab (Cash sheet, id `buy-<purchase id>`, category Supplier, note "Purchase <no> from <supplier>") on the purchase date. The expected cash balance goes down at once.
- Changing the amount / date, switching to *Not from the shop cash*, or deleting the purchase moves or cancels that line; restoring a deleted purchase brings it back (unless it had been switched off before).
- Rubles only (the cash book is in rubles); a date before the cash start is not counted – the form says so.
- An older purchase that is already marked paid: open it and tap **Count it as paid from the shop cash**.
- On a **new** purchase you add **one row per product** (type a few letters and tap the product from the list, then quantity and price; **+ Add another product** for more). The total is the sum of the rows and fills itself; type a total by hand and it stays (clear it to go back to the sum). Every row becomes a purchase line linked to the inventory. On a product line the stock product is now the first field and the receipt name is optional.
Needs the new Code.gs (Apps Script → New version). Test: `e2e_buycash.py`.
