# 🚀 Getting Started - Tradie Mobile App

Complete setup guide to run your Tradie marketplace app locally.

---

## 📋 Prerequisites

### 1. **System Requirements**

#### For All Platforms:
- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **Git** - [Download](https://git-scm.com/)
- **Code Editor** - VS Code recommended

#### Check Your Versions:
```bash
node --version   # Should be v18+
npm --version    # Should be 8+
git --version
```

---

### 2. **Mobile Development Setup**

#### Option A: **Expo Go App** (Easiest - Recommended for Testing)
- Download **Expo Go** on your phone:
  - [iOS App Store](https://apps.apple.com/app/expo-go/id982107779)
  - [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)
- No additional setup required!
- **Limitations:** Push notifications & some native features won't work

#### Option B: **iOS Simulator** (Mac Only)
```bash
# Install Xcode from Mac App Store (13+ GB)
# After installation, install command line tools:
xcode-select --install

# Open Xcode once to accept license
sudo xcode-select -s /Applications/Xcode.app/Contents/Developer
```

#### Option C: **Android Emulator** (All Platforms)
1. Download [Android Studio](https://developer.android.com/studio)
2. During installation, make sure to install:
   - Android SDK
   - Android SDK Platform
   - Android Virtual Device (AVD)
3. Set up environment variables:

**macOS/Linux:**
```bash
# Add to ~/.bashrc or ~/.zshrc
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

**Windows:**
```
ANDROID_HOME=C:\Users\YOUR_USERNAME\AppData\Local\Android\Sdk
Path=%Path%;%ANDROID_HOME%\emulator;%ANDROID_HOME%\platform-tools
```

4. Create an Android Virtual Device (AVD) in Android Studio

---

### 3. **Required Accounts**

#### A. **Expo Account** (Required for push notifications)
1. Sign up at [https://expo.dev/signup](https://expo.dev/signup)
2. Create a new project or link existing one
3. Note your **Project ID** (you'll need this later)

#### B. **Google Cloud Platform** (Required for maps)
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable these APIs:
   - Maps SDK for Android
   - Maps SDK for iOS
   - Geocoding API
4. Create API credentials:
   - Go to **APIs & Services** → **Credentials**
   - Click **Create Credentials** → **API Key**
   - Create **2 separate keys**: one for iOS, one for Android
   - Restrict each key to the appropriate platform

---

### 4. **Backend Requirements**

Your app needs a FastAPI backend running. You should have:

#### Backend Endpoints Required:
```
Authentication:
POST   /api/auth/login
POST   /api/auth/register
POST   /api/auth/logout
GET    /api/auth/me

Tasks:
GET    /api/tasks
GET    /api/tasks/{id}
POST   /api/tasks
PATCH  /api/tasks/{id}
DELETE /api/tasks/{id}
GET    /api/tasks/my-tasks
GET    /api/tasks/posted
GET    /api/tasks/assigned

Bids/Offers:
POST   /api/bids
GET    /api/tasks/{taskId}/bids
GET    /api/bids/my-bids
POST   /api/bids/{bidId}/accept
POST   /api/bids/{bidId}/reject

Reviews:
GET    /api/reviews
POST   /api/reviews

Users:
POST   /api/users/{userId}/push-token
DELETE /api/users/{userId}/push-token

Chat:
GET    /api/chat/rooms
GET    /api/chat/{roomId}/messages
POST   /api/chat/{roomId}/messages
```

#### Backend Setup:
1. Make sure MongoDB is running
2. Start your FastAPI server:
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

3. Backend should be running at `http://localhost:8000`

---

## 🔧 Installation Steps

### Step 1: Install Dependencies

```bash
# Navigate to your project directory
cd TradieMobileApp2

# Install all dependencies
npm install

# OR with yarn
yarn install
```

This will install:
- React Native
- Expo SDK
- Navigation libraries
- Redux Toolkit
- Maps, Location, Notifications
- All other dependencies

---

### Step 2: Configure Environment

#### A. Update API Base URL

Open `src/config/constants.ts` and update:

```typescript
// For testing with Expo Go on physical device:
export const API_BASE_URL = 'http://YOUR_COMPUTER_IP:8000/api';

// For iOS Simulator:
export const API_BASE_URL = 'http://localhost:8000/api';

// For Android Emulator:
export const API_BASE_URL = 'http://10.0.2.2:8000/api';
```

**Find your computer's IP:**
```bash
# macOS/Linux:
ifconfig | grep "inet "

# Windows:
ipconfig
```

#### B. Update `app.json`

Replace these placeholders:

```json
{
  "expo": {
    "ios": {
      "config": {
        "googleMapsApiKey": "YOUR_IOS_GOOGLE_MAPS_API_KEY"
      }
    },
    "android": {
      "config": {
        "googleMaps": {
          "apiKey": "YOUR_ANDROID_GOOGLE_MAPS_API_KEY"
        }
      }
    },
    "extra": {
      "eas": {
        "projectId": "YOUR_EXPO_PROJECT_ID"
      }
    }
  }
}
```

---

### Step 3: Create Notification Icon (Optional)

Create a 96x96px white PNG icon for Android notifications:

```bash
# Place your icon here:
assets/notification-icon.png
```

See `assets/NOTIFICATION_ICON_GUIDE.md` for detailed instructions.

---

## 🚀 Running the App

### Method 1: Expo Go (Easiest)

```bash
# Start the development server
npm start

# OR
npx expo start
```

This will show a QR code:
- **iOS:** Open Camera app and scan QR code
- **Android:** Open Expo Go app and scan QR code

---

### Method 2: iOS Simulator (Mac Only)

```bash
# Start and open in iOS simulator
npm run ios

# OR
npx expo start --ios
```

---

### Method 3: Android Emulator

```bash
# Make sure AVD is running first
# Then:
npm run android

# OR
npx expo start --android
```

---

### Method 4: Web (Limited Features)

```bash
npm run web

# OR
npx expo start --web
```

**Note:** Maps and notifications won't work on web.

---

## ✅ Verify Installation

### 1. Check Metro Bundler

You should see:
```
Metro waiting on exp://192.168.1.100:8081
Logs for your project will appear below.
```

### 2. Test Basic Features

Open the app and test:
- [ ] Login screen appears
- [ ] Can register new account
- [ ] Can login
- [ ] Browse tasks screen loads
- [ ] Create task screen opens
- [ ] Map displays correctly
- [ ] Profile screen loads

### 3. Test Backend Connection

Check Metro bundler logs for:
```
✅ POST /api/auth/login 200 OK
✅ GET /api/tasks 200 OK
```

If you see errors:
```
❌ POST /api/auth/login Network Error
```
→ Check your `API_BASE_URL` configuration

---

## 🐛 Common Issues & Solutions

### Issue 1: "Cannot find module 'expo'"

**Solution:**
```bash
npm install
# If still fails:
rm -rf node_modules package-lock.json
npm install
```

---

### Issue 2: "Network request failed"

**Cause:** Backend not reachable

**Solution:**
1. Make sure backend is running (`http://localhost:8000`)
2. Check `API_BASE_URL` in `src/config/constants.ts`
3. For physical device, use your computer's IP address
4. Disable firewall if blocking connection

---

### Issue 3: Map not displaying

**Cause:** Missing Google Maps API key

**Solution:**
1. Get API key from Google Cloud Console
2. Update `app.json` with your key
3. Restart the app

---

### Issue 4: "Unable to resolve module"

**Solution:**
```bash
# Clear cache and reinstall
npm start -- --reset-cache

# OR
npx expo start -c
```

---

### Issue 5: Push notifications not working

**Cause:** Expo Project ID missing or using Expo Go

**Solutions:**
1. Update `app.json` with your Expo Project ID
2. Push notifications don't work in Expo Go - need to build standalone app
3. For testing, use the test notification feature in settings

---

### Issue 6: "Error: ENOSPC" (Linux)

**Cause:** File watcher limit reached

**Solution:**
```bash
echo fs.inotify.max_user_watches=524288 | sudo tee -a /etc/sysctl.conf
sudo sysctl -p
```

---

### Issue 7: Android build fails

**Solution:**
```bash
cd android
./gradlew clean
cd ..
npm run android
```

---

## 📱 Testing on Physical Device

### iOS (iPhone/iPad):
1. Install Expo Go from App Store
2. Run `npm start`
3. Scan QR code with Camera app
4. Opens in Expo Go

### Android:
1. Install Expo Go from Play Store
2. Run `npm start`
3. Scan QR code from Expo Go app
4. App loads

**Important:** Make sure phone and computer are on the **same WiFi network**!

---

## 🔒 Building for Production

### Build Standalone App (Required for push notifications):

```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login

# Configure build
eas build:configure

# Build for iOS
eas build --platform ios

# Build for Android
eas build --platform android

# Or build both
eas build --platform all
```

---

## 📊 Development Workflow

### Recommended Flow:

1. **Start Backend:**
```bash
cd backend
uvicorn main:app --reload
```

2. **Start Mobile App:**
```bash
cd TradieMobileApp2
npm start
```

3. **Open on Device:**
   - Scan QR code with Expo Go
   - Or press `i` for iOS simulator
   - Or press `a` for Android emulator

4. **Development:**
   - Code changes auto-reload
   - Check Metro bundler for errors
   - Use Chrome DevTools for debugging

5. **Testing:**
   - Create test accounts
   - Post test tasks
   - Make test offers
   - Test chat functionality

---

## 🛠️ Useful Commands

```bash
# Start development server
npm start

# Clear cache
npm start -- --reset-cache

# Run on iOS
npm run ios

# Run on Android
npm run android

# Run on web
npm run web

# Check for issues
npx expo-doctor

# Update dependencies
npx expo install --fix

# Generate new app icon/splash
npx expo install expo-splash-screen
npx expo install expo-app-icon
```

---

## 📚 Additional Resources

### Documentation:
- [Expo Docs](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [Redux Toolkit](https://redux-toolkit.js.org/)
- [NativeWind](https://www.nativewind.dev/)

### Tutorials:
- [Expo Tutorial](https://docs.expo.dev/tutorial/introduction/)
- [React Native Maps](https://github.com/react-native-maps/react-native-maps)
- [Push Notifications](https://docs.expo.dev/push-notifications/overview/)

### Debugging:
- Use React Native Debugger
- Chrome DevTools (press `j` in Metro)
- Expo DevTools (`d` in Metro)

---

## 🎯 Quick Start Checklist

- [ ] Node.js installed (v18+)
- [ ] Dependencies installed (`npm install`)
- [ ] Backend running (`http://localhost:8000`)
- [ ] `API_BASE_URL` configured
- [ ] Google Maps API keys added
- [ ] Expo Project ID added
- [ ] Expo Go app installed on phone
- [ ] App running (`npm start`)
- [ ] QR code scanned
- [ ] Login screen appears
- [ ] Can register/login
- [ ] Backend API calls working

---

## 🎉 You're Ready!

Once all prerequisites are met:

```bash
# 1. Start backend
cd backend && uvicorn main:app --reload

# 2. In new terminal, start app
cd TradieMobileApp2 && npm start

# 3. Scan QR code with Expo Go
# 4. Start testing!
```

---

## 💡 Pro Tips

1. **Use Expo Go for quick testing** - No build required
2. **Check Metro bundler logs** - Shows all API calls and errors
3. **Enable Hot Reload** - Shake device → Enable Fast Refresh
4. **Use React DevTools** - Press `j` in Metro bundler
5. **Test on physical device** - Better performance than simulator
6. **Keep backend logs open** - See API calls in real-time
7. **Use Postman** - Test backend endpoints independently

---

## 🆘 Need Help?

If you encounter issues:

1. Check Metro bundler logs
2. Check backend console logs
3. Clear cache: `npm start -- --reset-cache`
4. Reinstall: `rm -rf node_modules && npm install`
5. Check `docs/` folder for detailed guides
6. Review error messages carefully

---

**Happy Coding! 🚀**

---

Last Updated: October 24, 2025  
Version: 1.0.0

