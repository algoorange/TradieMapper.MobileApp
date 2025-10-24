# ⚡ Quick Start - 5 Minute Setup

Get your Tradie app running in 5 minutes!

---

## 📦 Step 1: Install Prerequisites

### Install Node.js (if not installed)
```bash
# Check if you have Node.js
node --version

# If not installed, download from:
# https://nodejs.org/ (v18 or higher)
```

### Install Expo CLI
```bash
npm install -g expo-cli
```

---

## 📱 Step 2: Install Expo Go on Your Phone

- **iOS:** [Download from App Store](https://apps.apple.com/app/expo-go/id982107779)
- **Android:** [Download from Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

---

## 🔧 Step 3: Install Dependencies

```bash
# Navigate to project folder
cd C:\Sources\TradieMobileApp2

# Install all dependencies
npm install
```

This will take 2-3 minutes.

---

## ⚙️ Step 4: Configure API URL

Open `src/config/constants.ts` and update:

```typescript
// Find your computer's IP address first!
// Windows: Open CMD and type: ipconfig
// Look for "IPv4 Address" (e.g., 192.168.1.100)

export const API_BASE_URL = 'http://192.168.1.100:8000/api';
//                                 ^^^^^^^^^^^^^^
//                                 Replace with YOUR IP
```

---

## 🚀 Step 5: Start Backend (if you have one)

```bash
# In a new terminal:
cd backend
uvicorn main:app --reload
```

Backend should run at `http://localhost:8000`

**Don't have a backend yet?** The app will still run, but API calls will fail. You can test the UI.

---

## 🎯 Step 6: Start the App

```bash
# In your project directory:
npm start
```

You should see:
```
› Metro waiting on exp://192.168.1.100:8081
› Scan the QR code above with Expo Go (Android) or Camera (iOS)
```

---

## 📱 Step 7: Open on Your Phone

### iPhone:
1. Open **Camera** app
2. Point at QR code
3. Tap notification
4. Opens in Expo Go

### Android:
1. Open **Expo Go** app
2. Tap **Scan QR Code**
3. Scan the code
4. App loads

**Important:** Phone and computer must be on the **same WiFi network**!

---

## ✅ Verify It's Working

You should see:
- Login screen appears
- No error messages
- Can type in email/password fields

Try to register:
- If backend is running: Account created ✅
- If backend not running: Network error (expected)

---

## 🐛 Common Issues

### Issue: "Network request failed"

**Cause:** Backend not running or wrong IP

**Fix:**
1. Make sure backend is running
2. Check your IP address is correct in `constants.ts`
3. Make sure phone and computer on same WiFi

---

### Issue: QR code not scanning

**Fix:**
1. Try typing the URL manually in Expo Go
2. Or press `a` for Android emulator
3. Or press `i` for iOS simulator (Mac only)

---

### Issue: "Cannot find module"

**Fix:**
```bash
rm -rf node_modules
npm install
npm start
```

---

### Issue: Maps not showing

**Cause:** Need Google Maps API key

**Fix:** (Do this later)
1. Get API key from [Google Cloud Console](https://console.cloud.google.com/)
2. Add to `app.json`

---

## 🎨 Test the App

Once it's running, you can:

1. **View Login Screen** ✅
2. **Try to Register** (needs backend)
3. **Browse Tasks** (needs backend)
4. **View Profile** (needs login)
5. **Test UI Navigation** ✅ (works without backend)

---

## 📂 Project Structure

```
TradieMobileApp2/
├── src/
│   ├── screens/          ← All app screens
│   ├── components/       ← Reusable components
│   ├── navigation/       ← Navigation setup
│   ├── services/         ← API calls
│   ├── store/            ← Redux state
│   └── config/           ← Configuration (API_BASE_URL here!)
├── assets/               ← Images, icons
├── docs/                 ← Documentation
├── app.json              ← Expo configuration
├── package.json          ← Dependencies
└── GETTING_STARTED.md    ← Full setup guide
```

---

## 🚀 Next Steps

### If Backend Not Ready:
1. Test UI navigation
2. View all screens
3. Test form validation
4. Check styling and layout

### If Backend Ready:
1. Register a test account
2. Post a test task
3. Browse tasks
4. Make an offer
5. Test chat
6. Write a review

---

## 📚 More Help

- **Full Setup Guide:** See `GETTING_STARTED.md`
- **Features Guide:** See `docs/` folder
- **API Documentation:** See backend docs

---

## ⚡ Commands Reference

```bash
# Start app
npm start

# Clear cache (if issues)
npm start -- --reset-cache

# Install dependencies
npm install

# Update all dependencies
npx expo install --fix

# Check for issues
npx expo-doctor
```

---

## 🎯 Minimal Setup (No Backend)

Just want to see the UI?

1. Install Node.js
2. `npm install`
3. `npm start`
4. Scan QR code
5. View all screens!

The app will run but API calls will fail (which is fine for UI testing).

---

## 🎉 That's It!

Your app should now be running on your phone!

**Having issues?** Check `GETTING_STARTED.md` for detailed troubleshooting.

---

**Quick Support:**
- Can't install dependencies? → Try `npm install --legacy-peer-deps`
- App crashes on start? → Check Metro bundler logs
- QR code won't scan? → Make sure on same WiFi
- Backend errors? → Check backend is running on port 8000

---

**Happy Testing! 🚀**

