# Building Nagar Mitra for Desktop (`.exe`) and Mobile (`.apk`)

Nagar Mitra ships as an **installable Progressive Web App (PWA)** out of the box (instant standalone installation on Windows, macOS, Android, and iOS directly from Chrome/Edge/Safari via **Install App** in the sidebar or **Profile & Settings**).

When you need standalone **Windows `.exe`** installers or **Android `.apk`** packages, use either the automated GitHub Actions workflow or the local build commands below.

---

## Option 1: One-Click Cloud Build via GitHub Actions (Recommended)

1. Push this repository to GitHub.
2. Add your `VITE_GOOGLE_MAPS_API_KEY` under **Settings → Secrets and variables → Actions** (optional if embedding a hosted URL).
3. Open the **Actions** tab → **Build Windows (.exe) & Android (.apk)** → **Run workflow**.
   - *(Optional)* Pass your deployed app URL in `hosted_url` so `/api/*` server-side geocoding and AI assistant routes stay live inside the packaged desktop and mobile apps.
4. Download the generated artifacts:
   - **`nagar-mitra-windows-exe`**: `Nagar-Mitra-1.0.0-nsis.exe` (installer) and `Nagar-Mitra-1.0.0-portable.exe` (portable app)
   - **`nagar-mitra-android-apk`**: `app-debug.apk` (Android installable APK)

---

## Option 2: Build Windows `.exe` Locally (Electron)

**Prerequisites:** Node.js 20+, Windows 10/11 (or macOS/Linux with Wine).

```bash
npm install
npm run build
npm install --no-save electron electron-builder
npm run desktop:build:exe
```

Output files appear in `release/desktop/`:
- `Nagar-Mitra-1.0.0-nsis.exe` (full installer with Desktop & Start Menu shortcuts)
- `Nagar-Mitra-1.0.0-portable.exe` (single-file portable executable)

> **Server API Note:** To connect the `.exe` directly to a live hosted Nagar Mitra backend (for `/api/geocode/*` and `/api/ai/*`), set `NAGAR_MITRA_URL="https://your-deployed-url"` before launching Electron.

---

## Option 3: Build Android `.apk` Locally (Capacitor)

**Prerequisites:** Node.js 20+, JDK 21, and Android Studio / Android SDK.

```bash
npm install
npm run build
npm install --no-save @capacitor/core @capacitor/cli @capacitor/android
npx cap add android
npx cap sync android
cd android && ./gradlew assembleDebug
```

Output APK appears at:
- `android/app/build/outputs/apk/debug/app-debug.apk`

For a signed Play Store release `.apk` / `.aab`, open the `android/` directory in Android Studio (`npx cap open android`) and run **Build → Generate Signed Bundle / APK**.

> **Android Permissions:** Ensure `ACCESS_FINE_LOCATION`, `ACCESS_COARSE_LOCATION`, `CAMERA`, and `INTERNET` are declared in `android/app/src/main/AndroidManifest.xml` (automatically included when adding GPS/camera plugins).
> **Server API Note:** Set `CAPACITOR_SERVER_URL="https://your-deployed-url"` before running `npx cap sync android` so the mobile APK points to your live backend.
