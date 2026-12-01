# CAAM Part 66 Cat A (Part-Time) — Online Application & Dashboard
ADTEC JTM Kampus Shah Alam · based on form AMT-CE-04-03 Rev 4

**How it works**

```
Applicant ──► index.html (GitHub Pages) ──► Google Apps Script ──► Google Sheet  (data)
                                                            └──► Google Drive  (uploaded documents)
Staff ─────► dashboard.html (staff key) ──► Google Apps Script ──► read / update status
```

* `index.html` — public application form (Sections A–E of AMT-CE-04-03).
* `dashboard.html` — staff dashboard: totals, charts, search, filters, Section F (Approved / Not Approved, Interviewed by, Checked by), print, CSV export.
* `apps-script/Code.gs` — backend that saves to Google Sheets + Drive and emails the applicant their reference number (e.g. `P66A-2026-0001`).
* `config.js` — the only file you normally edit.

Everything is free: GitHub Pages + a Google account (preferably an official ADTEC Google Workspace account, so the data stays under the organisation).

---

## Step 1 — Set up the Google backend (10 minutes)

1. Sign in to the Google account that should own the data.
2. Go to **https://script.google.com** → **New project**. Rename it `Part66 Cat A Applications`.
3. Delete the sample code, paste in the whole of `apps-script/Code.gs`, click **Save**.
4. In the toolbar choose the function **`setup`** → **Run**. Approve the permissions (Sheets, Drive, Gmail send).
5. Open **Execution log**. Copy and keep safe:
   * the **Sheet** link (your database),
   * the **Documents folder** link,
   * the **ADMIN KEY** (staff dashboard password).
6. Click **Deploy → New deployment** → type **Web app**:
   * Execute as: **Me**
   * Who has access: **Anyone**
   * **Deploy**, then copy the **Web app URL** (ends with `/exec`).

> If you edit `Code.gs` later: **Deploy → Manage deployments → Edit (pencil) → Version: New version → Deploy**. The URL stays the same.

## Step 2 — Put the website on GitHub Pages

1. Create a GitHub account / sign in → **New repository**, e.g. `part66-cat-a`. Public is fine — no applicant data is ever stored in GitHub.
2. Upload `index.html`, `dashboard.html`, `styles.css`, `config.js` (and the `apps-script` folder for safekeeping).
3. Edit `config.js` on GitHub:
   * `SCRIPT_URL` → the Web app URL from Step 1.6
   * `CONTACT_EMAIL`, `CONTACT_PHONE`
4. **Settings → Pages → Build and deployment → Deploy from a branch → `main` / root → Save.**
5. After about a minute your site is live at
   `https://<your-github-username>.github.io/part66-cat-a/`
   * Form: `…/part66-cat-a/`
   * Dashboard: `…/part66-cat-a/dashboard.html`

## Step 3 — Test before announcing

1. Submit one test application with small PDF/JPG files.
2. Check: a new row in the Sheet, a folder in Drive, the confirmation email.
3. Log in to the dashboard (your name + ADMIN KEY), open the test application, set a status, save.
4. Delete the test row from the Sheet (the reference number counter continues).

---

## Day-to-day use

| Task | Where |
|---|---|
| Share with applicants | the form link (website, WhatsApp, Facebook, QR code) |
| Review applications | dashboard → click a row |
| Approve / Not approve, interviewer, checker | dashboard → Section F → Save |
| Documents | links inside each application, or the Drive folder |
| Report / mesyuarat | dashboard → **Export CSV** (opens in Excel), or the Google Sheet directly |
| Change staff key | Apps Script → run `resetAdminKey` → give staff the new key |

The dashboard flags applications automatically: **possible duplicate** (same IC + same category), **ELP required** (no SPM English credit, or previous exam sat but ELP not ticked), and **missing compulsory documents**.

## Security & PDPA notes

* Applicant data lives only in your Google Sheet and Drive — not on GitHub.
* Keep the Sheet and Drive folder **restricted** (do not set "Anyone with the link").
* The staff key protects the dashboard data. Share it only with authorised staff, and change it when staff leave.
* The form includes a PDPA 2010 consent checkbox. Set a retention period for applications in your quality procedure.

## Customising

* Intake categories, SPM subjects, statuses, states: `config.js`.
* Change the reference prefix (`P66A`) or turn off the confirmation email: top of `Code.gs` (`REF_PREFIX`, `SEND_CONFIRMATION_EMAIL`). Re-deploy as a new version afterwards.
* If you change the status list, change it in both `config.js` (`STATUSES`) and `Code.gs` (`update()`).

## Limits

* Upload limit: 4 MB per document (Apps Script handles about 50 MB per request).
* Gmail sending quota: ~100 emails/day on a free account, 1,500/day on Google Workspace. If exceeded, the application is still saved — only the email is skipped.
