# 365 Growth — 2027 PWA with scheduled push notifications

## Included
- Existing 365 Growth goals, habits, journal, analytics and local backup features.
- Firebase Cloud Messaging Web push setup in Settings.
- GitHub Actions sender for 08:00, 14:00 and 20:30 India Standard Time (UTC cron equivalents).

## Setup overview
1. Deploy these files to an HTTPS host (GitHub Pages, Netlify, etc.).
2. Open the deployed site in Chrome on Android, install the PWA if desired, and open Settings → Set up background push.
3. Copy the device token shown in the app. In the GitHub repository, add it as Actions secret `FCM_TOKEN`.
4. In Firebase Console → Project settings → Service accounts, generate a private key JSON. Add the entire JSON contents as GitHub Actions secret `FIREBASE_SERVICE_ACCOUNT`. Never commit or share this JSON.
5. In GitHub repository Settings → Actions → General, ensure workflows are allowed. The workflow must be on the default branch.
6. Run the workflow manually once (Actions → 365 Growth daily push reminders → Run workflow) to test.

## Important
- Firebase Web config and VAPID public key are public client configuration; service-account JSON is private and must only be stored as a GitHub Actions secret.
- The workflow sends at the default times 08:00, 14:00 and 20:30 IST. The app's editable local reminder-time fields do not change the server schedule.
- GitHub scheduled workflows can be delayed and are not guaranteed to run at the exact minute.
- FCM device tokens can rotate. If notifications stop, use Set up background push again and replace `FCM_TOKEN` in GitHub Secrets.
- Your app data remains local to the browser; this does not add cloud sync.
