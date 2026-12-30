# St. Antony’s Shrine parish office

Use Node.js 24. From the project root run `npm ci` once, then `npm start`. Keep that terminal running. Open [Parish Office](http://localhost:3000/admin/) or follow the footer link at [the homepage](http://localhost:3000/). Live Server and opening HTML files directly show the static fallback only.

## First signup

Give the priest the private code printed by the server over a trusted channel. Enter that code, an email and a password of 12–128 characters. Show password toggles visibility. Creating the only account opens login. Restarting before signup changes the code. After signup the database prevents additional accounts, even after restarts. Keep the password in a password manager. There is no email reset service.

Log out after editing. Sessions expire after eight hours or when the process restarts. Multiple failed attempts from the same connection address can temporarily block login for one minute.

## Publishing

Open a section and expand a row to edit it, or use Add new entry. Publish saves one row immediately. Reload the public page to see the result. Reload other open editor tabs after a save. Only enter information intended for public display.

- Add announcements newest first. Mass timings feed the homepage, weekly schedule and Tamil guide. Special festival events remain separate.
- Images accepts JPEG, PNG and WebP up to 5 MB. The Gallery and Homepage gallery boxes control the two photo lists. Replacing a built-in image also updates its other uses, including the banner or priest portraits. Restore original resets that entry. Delete removes a newly uploaded entry.
- Enter one contact per line with Tamil names in the same order. Use Zone contacts to update the three existing zones. Keep original group numbers such as 1அ when editing.
- The first start imports backend/directory.json and the initial settings in backend/content.cjs. Later edits are stored in SQLite. Keep the paired HTML comment markers when editing page templates.

## Hosting and backups

The default database is `.stantonysshrinetuty/parish.sqlite` under the account running Node's home directory. It contains the priest account, published content and uploaded photographs. Set PARISH_DATA to an absolute persistent directory outside the website if needed. Keep it private. Stop the server before copying the database for backup or restoring it. Back up the website files separately. Moving to a new machine requires the same database to retain the account and content.

### Hostinger launch

1. Confirm the plan supports a Node.js 24 web app with a custom entry point, native npm modules and a private writable directory that persists across redeployments. Confirm the absolute path with Hostinger. If storage is ephemeral, use a persistent VPS or migrate the database before launch.
2. Back up the current database before starting this release. The first launch on an older database updates the two PDF directories once. The ZIP excludes all local database changes, uploads and accounts. To retain them, transfer a stopped database privately into the persistent directory as parish.sqlite.
3. Create a Node.js web app in hPanel. Upload dist/shrine-hostinger.zip, select Node 24 and server.js as the entry point. Install dependencies from the lockfile with optional dependencies enabled for Sharp. No frontend build is required. Use a single process. Never serve the project folder directly through a static file server.
4. Set NODE_ENV to production, SITE_ORIGIN to https://stantonysshrinetuty.com without a trailing slash and PARISH_DATA to the confirmed absolute private directory outside the deployment. Use the platform PORT. Force HTTPS, redirect www to the canonical host, block direct public access to the backend port and forward all paths through the proxy. Preserve the Origin header. Allow 6 MB uploads. Bypass shared caches for /admin/, HTML and uploaded photos. Use edge rate limits for login and signup. The app shares eight attempts per minute across the single account.
5. For a new account only, generate a random setup code privately with `node -p "require('node:crypto').randomBytes(24).toString('hex')"`. Set it as PARISH_SETUP_CODE in hPanel. Use it at /admin/ over HTTPS. Remove the variable after signup and redeploy. Confirm login still works. If storage disappears, restore the database before continuing.
6. Verify the domain, HTTPS redirect, Tamil switch, map, PDF, image publishing, login and logout. Check edits survive a redeploy. Schedule private database backups and test restoration.

Run `npm test` locally for isolated HTTP and production configuration tests. Rebuild the archive with `python backend/package.py` from the project root after changes.
