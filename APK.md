# Get the APK
## Option 1: GitHub builds it (nothing to install on your computer)
1. Create a GitHub repository.
2. Upload everything inside this folder, including the hidden `.github` folder
   (GitHub Desktop does this reliably). package.json must be at the top level.
3. Open the Actions tab, choose "Build APK", and wait for the green tick.
4. Download "YogaFit-Pro-APK", unzip it, copy app-debug.apk to your phone.
5. Open it and allow "Install unknown apps" when Android asks.

## Option 2: Android Studio
    npm install
    npm run build
    npx cap add android
Add `<uses-permission android:name="android.permission.CAMERA"/>` to
android/app/src/main/AndroidManifest.xml, then run `npx cap open android`
and choose Build > Build APK(s).

This is a debug APK for personal use, not a Play Store release.
Reminders work only while the app is open.
