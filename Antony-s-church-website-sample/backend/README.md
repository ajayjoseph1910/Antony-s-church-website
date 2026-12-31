# St. Antony's Shrine | MySQL edition

## See the website locally

Run npm run preview from the project folder. Open http://localhost:3000 and
http://localhost:3000/admin/ in your browser. Use the setup code printed in
the terminal. The preview creates its own temporary MySQL instance. All
preview accounts and changes disappear when you stop it with Ctrl+C.

Run npm test to run both integration tests against disposable MySQL databases.
These commands use the installed MySQL 8.0 server executable on Windows.
Set MYSQLD_PATH if your MySQL server executable is installed elsewhere.

## Save local edits

For a persistent local site, create a private MySQL database and dedicated user
with access to it. Put the following settings in a local .env file, replacing
the example values. Keep the file private. Start with npm start on Node 24.
Use the setup code shown in the terminal during the first local registration.

    DB_HOST=127.0.0.1
    DB_PORT=3306
    DB_NAME=your_database
    DB_USER=your_database_user
    DB_PASSWORD="your_database_password"

The app creates shrine_priest, shrine_content and shrine_images automatically.
Existing SQLite accounts, edits and uploads are not imported. Keep a private
backup of parish.sqlite for any future migration.

## Hostinger

Use a Node.js 24 web app with npm, optional dependencies and server.js as
the production entry point. Use one process. Set NODE_ENV to production and
SITE_ORIGIN to https://stantonysshrinetuty.com without a trailing slash.
Enable HTTPS and forward www to the canonical domain. Hostinger supplies PORT.

Connect a dedicated Hostinger MySQL database through Add to app. Keep the
generated DATABASE_URL across releases. The app accepts local MySQL on
127.0.0.1. You can also use the individual settings above without DATABASE_URL.
An unconfigured production app shows a setup message.

For first signup, create a private 48-character code using this command.

    node -p "require('node:crypto').randomBytes(24).toString('hex')"

Set PARISH_SETUP_CODE in the hosting environment, then redeploy. Register at
/admin/ over HTTPS. Remove the code after registration and redeploy. Confirm
the account, an announcement and an uploaded photo survive a redeploy.

Publish saves one editor row at a time. Reload the public page to see changes.
Use one contact per line with matching Tamil names in the same order. Empty
translations use English. Uploaded JPEG, PNG and WebP photos must be 5 MB or
less and at most 25 megapixels. Log out after editing.

Back up the entire MySQL database including binary photo data before updates.
Keep a separate copy off the hosting account and test restoring into a separate
database. Code updates alone do not restore lost MySQL records.

## Offline password recovery

Back up MySQL before deploying. On startup the app adds a nullable recovery_hash
column to shrine_priest if missing. The database user needs ALTER permission.
Keep DATABASE_URL. No email provider or API key is required.

Sign in at /admin/ after deployment. The first successful login shows a
private recovery code. Write it down and lock it away before continuing.
Only a hash is stored. Anyone holding the code can change the password.
To replace a lost or exposed code while you know your password, select
Replace my recovery code when logging in. Destroy the previous copy.

Choose Forgot password? and enter the saved code and new password twice.
A successful reset consumes the code and signs out all sessions. Log in
with the new password and store the new code. Five reset submissions per
minute are allowed. If both password and code are lost, the website cannot
recover the account on its own. The signup code cannot reset a password.
After restoring a database backup, replace the recovery code immediately.
