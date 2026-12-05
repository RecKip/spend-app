# Ledgerly — Expense Manager (web + Android)

One React + TypeScript codebase that runs as a website (installable as a PWA) and as an Android app via Capacitor.

## Features
- PIN lock; all data encrypted on the device with AES-256-GCM (key derived from the PIN with PBKDF2-SHA256, 310k iterations). Auto-locks after 5 minutes in the background.
- Records: expense / income / transfer, categories, accounts, date & time, notes; edit and delete; search; month view grouped by day.
- Dashboard: total balance, month income/expense, accounts, monthly budget, recent records.
- Reports: week / month / year, spending or income by category (donut + ranked list), income vs expense trend.
- Budgets: overall monthly budget and per-category limits with progress and "per day left".
- Accounts: cash / bank / wallet / card / savings with starting balances; debts & loans (lent / borrowed, due dates, settle).
- Settings: name, currency, change PIN, encrypted backup & restore, CSV export, erase.

## Run locally
```bash
npm install
npm run dev            # http://localhost:5173
```

## Build the website
```bash
npm run build          # -> dist/  (static files: upload to any web host, works in a sub-folder)
```
Serve over **HTTPS** (needed for encryption and offline/"Install app").

## Build the Android APK
Needs Android Studio (or the Android SDK) and Java 21.
```bash
npm run build
npx cap sync android
cd android && ./gradlew assembleDebug
# APK: android/app/build/outputs/apk/debug/app-debug.apk
```
Or push this repo to GitHub: `.github/workflows/android-apk.yml` builds the APK on every push to `main`
(Actions tab → latest run → Artifacts → `ledgerly-debug-apk`).

For the Play Store you'll need a signed release build (`./gradlew bundleRelease` with your keystore).

## Code map
- `src/vault.ts` – encryption and storage
- `src/store.tsx` – app state, saves encrypted on every change
- `src/screens/` – Home, Records, AddRecord, Reports, Budgets, Accounts, Settings, Lock
- `src/seed.ts` – default categories and the optional sample data

## Firebase (own project)

RecKip Spend has its **own Firebase projects** in the RecKip Google Cloud organization (folder *Apps*, owner fahad@reckip.com): **`reckip-spend-prod`** ([console](https://console.firebase.google.com/project/reckip-spend-prod)), which the app uses, and `reckip-spend-dev` for testing. They are kept separate from RecKip Vault and RecKip Pass so each app can be managed, billed and handed over on its own. The old personal project `ledgerly-f2170` is no longer used. All apps use the same layout:

| What | Where |
|---|---|
| Sign-in (email/password, Google) | Firebase Authentication |
| Encrypted data for sync | Firestore `users/{uid}` + `users/{uid}/chunks/{n}` |
| Google Drive backups | the Drive app folder, files named `ledgerly-backup-*` (newest 10 kept) |
| Website contact form | Firestore `feedback` |

Data is encrypted on the device with the PIN or password before upload; the account alone can't open it. Firestore location: `nam5` (United States). Plan: Spark (free).

### Setup (done)
1. **Firestore rules**: [`firestore.rules`](firestore.rules) (published): each account reads and writes only its own copy, anyone can send a contact message but nobody can read them from outside the console, everything else is denied.
2. **Authentication**: Email/Password and Google providers enabled; `reckip.github.io` and `spend.reckip.com` added to authorized domains. Google Drive API enabled for backups. OAuth consent screen: external, in production, support email fahad@reckip.com.
3. **Android app** `com.reckip.spend` registered with SHA-1 `FB:AA:5A:43:A4:BE:C8:22:63:9E:D5:88:15:FF:37:16:66:F8:A7:61` and SHA-256 of the committed test key; `android/app/google-services.json` is in the repo. Add the Play Store key's SHA-1 there too when you publish.
4. **iPhone**: app `com.reckip.spend` registered. The Firebase sign-in plugin is added on iOS once `GoogleService-Info.plist` is in place; email sign-in works in the meantime (same as PassKey Vault).
5. **Check**: `.github/workflows/cloud-check.yml` runs `tool/cloud_check.sh` whenever the config, rules or `google-services.json` change (or by hand from the Actions tab). It signs up a throwaway account, checks sign-in, the website's authorized domain, Firestore and the rules, the contact form, the Drive API and the Android SHA-1, then deletes the account.

Read contact form messages in Firestore Database → `feedback`.
