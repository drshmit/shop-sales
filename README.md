# Shop Sales – phone app for recording sales

Sellers pick products by picture on their phone, type the number of cases, and tap **Send**.
Each sale goes into a Google Sheet as one row per product. The sheet gives the invoice number and date automatically, and Excel can pull the rows in with **Refresh**.

**Files**

| File | What it is | Where it goes |
|---|---|---|
| `index.html` | the app | GitHub |
| `sw.js`, `manifest.json`, `icon-192.png`, `icon-512.png` | let the app install on the home screen and open without internet | GitHub |
| `img/` | product photos (names in `img/PHOTO-NAMES.txt`) | GitHub |
| `Code.gs` | the script that receives sales | Google Sheet → Apps Script (not needed on GitHub) |

---

## A. Google Sheet (about 10 minutes, on a computer)

1. Open **sheets.google.com** and create a blank spreadsheet. Name it **Shop Sales**.
2. Menu **Extensions → Apps Script**. Delete the few lines that are already there, paste the **whole** `Code.gs`, and click the save icon.
3. At the top, in the function list, choose **setup**, then click **Run**.
   Google asks for permission. Click **Review permissions**, pick your account, then **Advanced → Go to Shop Sales (unsafe) → Allow**. This warning is normal for a script you wrote yourself.
4. Go back to the sheet. You now have three tabs:
   - **Sales**: the phones write here. Don't change the column order.
   - **Products**: the product list the phones show. You can change prices here.
   - **Settings**: the **shop code** (give it to the sellers), the **next invoice number** (starts at 110), and **Sellers**, where you write the names separated by commas, for example `Elaheh, Taher, Mirza`.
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

## D. Get the sales into Excel (receipts.xlsx)

1. In the Google Sheet: **File → Share → Publish to web**. Choose the **Sales** sheet and **Comma-separated values (.csv)**, then click **Publish** and copy the link.
   Anyone with this link can see the sales list, so keep it private.
2. In Excel: **Data → From Web**, paste the link, then **Load**. A new sheet with all the app sales appears.
   If Russian letters look broken, click **Transform Data**, set **File Origin = 65001: Unicode (UTF-8)**, then **Close & Load**.
3. Whenever you want the latest sales: **Data → Refresh All**.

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

## Sales sheet columns

Invoice № · Date · Time · Seller · Customer · Product · Stock item · Group · Qty · Per unit · Pieces / kg · Price · Price basis · Sum · Status · Note · Sale ID · Received

The **Stock item** names are the same as on the *Stock* sheet of receipts.xlsx, so app sales can be counted with the same formulas.
