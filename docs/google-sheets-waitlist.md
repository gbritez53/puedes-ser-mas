# "Muy pronto" waitlist → Google Sheet

The coming-soon page (`/`, served by `src/pages/proximamente.astro`) posts each sign-up to
`/api/waitlist`, which forwards it to a Google Apps Script web app that appends a row
(Nombre, Mail, Fecha) to a Google Sheet.

## 1. Create the Sheet and the script

1. Create a Google Sheet (ideally from the client's Google account), e.g. "Puedes Ser Más — Lista de espera".
2. Open **Extensions → Apps Script**, replace the content with the script below, change `SECRET`
   to a long random string and set `SHEET_GID` to the tab id (the number after `#gid=` in the URL).

```js
const SECRET = 'CHANGE-ME-long-random-string';
const SHEET_GID = 1295589751; // "Lista de espera" tab (#gid=... in the Sheet URL)

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const data = JSON.parse(e.postData.contents);
    if (data.secret !== SECRET) return json({ ok: false, error: 'unauthorized' });

    const sheet = SpreadsheetApp.getActiveSpreadsheet()
      .getSheets()
      .find((s) => s.getSheetId() === SHEET_GID);
    if (!sheet) return json({ ok: false, error: 'sheet_not_found' });
    if (sheet.getLastRow() === 0) sheet.appendRow(['Nombre', 'Mail', 'Fecha']);

    const email = String(data.email || '')
      .trim()
      .toLowerCase();
    const name = String(data.name || '').trim();
    if (!email) return json({ ok: false, error: 'missing_email' });

    // Skip duplicates: the same person signing up twice is still a success.
    const lastRow = sheet.getLastRow();
    if (lastRow > 1) {
      const emails = sheet
        .getRange(2, 2, lastRow - 1, 1)
        .getValues()
        .flat();
      if (emails.indexOf(email) !== -1) return json({ ok: true, duplicate: true });
    }

    sheet.appendRow([safeCell(name), safeCell(email), new Date()]);
    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// Prevents formula injection (a name starting with "=" would run as a formula).
function safeCell(value) {
  return /^[=+\-@]/.test(value) ? "'" + value : value;
}

function json(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
```

3. **Deploy → New deployment → Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Authorize it and copy the **Web app URL** (`https://script.google.com/macros/s/.../exec`).

> After editing the script, use **Deploy → Manage deployments → Edit → New version**; otherwise the
> URL keeps serving the old code.

## 2. Environment variables (Vercel + local `.env`)

| Variable                       | Value                                                     |
| ------------------------------ | --------------------------------------------------------- |
| `GOOGLE_SHEETS_WEBHOOK_URL`    | The Web app URL from step 4                               |
| `GOOGLE_SHEETS_WEBHOOK_SECRET` | The same string as `SECRET` in the script                 |
| `COMING_SOON`                  | Leave unset (mode on). Set to `false` to restore the site |

Without the webhook variables the form answers "No pudimos guardar tus datos" and the API returns
`503 not_configured`.

## 3. Coming-soon mode

`src/middleware.ts` serves the coming-soon page at `/` and redirects every other page to `/`.
Still reachable: `/admin`, `/api/waitlist`, `/politica-de-privacidad` and static files.

The full site is untouched in the codebase. It is also preserved in the git tag
`sitio-completo-2026-12` and the branch `archivo/sitio-completo`.

To relaunch the full site: set `COMING_SOON=false` in Vercel and redeploy.
