# ✅ Setup Checklist

Print this and check off as you go!

---

## 📦 Prerequisites

### Software Installation
- [ ] **Node.js v18+** installed
  - Check: `node --version`
  - Download: https://nodejs.org/

- [ ] **npm** installed (comes with Node.js)
  - Check: `npm --version`

- [ ] **Git** installed
  - Check: `git --version`
  - Download: https://git-scm.com/

- [ ] **Expo CLI** installed globally
  ```bash
  npm install -g expo-cli
  ```

### Mobile Device Setup
- [ ] **Expo Go** app installed on phone
  - iOS: https://apps.apple.com/app/expo-go/id982107779
  - Android: https://play.google.com/store/apps/details?id=host.exp.exponent

- [ ] Phone and computer on **same WiFi network**

---

## 🔑 Accounts & API Keys

### Accounts
- [ ] **Expo Account** created at https://expo.dev/signup
- [ ] **Google Cloud Platform** account created
- [ ] **Google Cloud project** created

### API Keys
- [ ] **Google Maps API Key** (iOS) obtained
- [ ] **Google Maps API Key** (Android) obtained
- [ ] **Expo Project ID** noted down
- [ ] APIs enabled in Google Cloud:
  - [ ] Maps SDK for Android
  - [ ] Maps SDK for iOS
  - [ ] Geocoding API

---

## 🔧 Project Setup

### Installation
- [ ] Project dependencies installed
  ```bash
  cd TradieMobileApp2
  npm install
  ```

- [ ] No error messages during installation

### Configuration Files

#### `src/config/constants.ts`
- [ ] **API_BASE_URL** updated with your backend URL
  - For physical device: `http://YOUR_IP:8000/api`
  - For iOS simulator: `http://localhost:8000/api`
  - For Android emulator: `http://10.0.2.2:8000/api`

#### `app.json`
- [ ] **Google Maps API Key (iOS)** added
  ```json
  "ios": {
    "config": {
      "googleMapsApiKey": "YOUR_IOS_KEY_HERE"
    }
  }
  ```

- [ ] **Google Maps API Key (Android)** added
  ```json
  "android": {
    "config": {
      "googleMaps": {
        "apiKey": "YOUR_ANDROID_KEY_HERE"
      }
    }
  }
  ```

- [ ] **Expo Project ID** added
  ```json
  "extra": {
    "eas": {
      "projectId": "YOUR_PROJECT_ID_HERE"
    }
  }
  ```

### Optional Assets
- [ ] Notification icon created (`assets/notification-icon.png`)
  - Size: 96x96px
  - Style: White on transparent background

---

## 🗄️ Backend Setup

### Backend Server
- [ ] **MongoDB** installed and running
- [ ] **Python 3.8+** installed
- [ ] **Backend dependencies** installed
  ```bash
  cd backend
  pip install -r requirements.txt
  ```

- [ ] **Backend server** starts without errors
  ```bash
  uvicorn main:app --reload
  ```

- [ ] Backend accessible at `http://localhost:8000`
- [ ] API docs accessible at `http://localhost:8000/docs`

### Required Backend Endpoints
- [ ] `/api/auth/login` - POST
- [ ] `/api/auth/register` - POST
- [ ] `/api/tasks` - GET
- [ ] `/api/tasks` - POST
- [ ] `/api/tasks/{id}` - GET
- [ ] `/api/bids` - POST
- [ ] `/api/reviews` - GET/POST

---

## 🚀 Running the App

### Start Development Server
- [ ] App starts without errors
  ```bash
  npm start
  ```

- [ ] **Metro bundler** shows QR code
- [ ] No red error messages in terminal

### Open on Device
- [ ] **QR code scanned** successfully
- [ ] **App opens** in Expo Go
- [ ] **Login screen** appears
- [ ] No crash on startup

---

## ✅ Verify Features

### Authentication
- [ ] Login screen displays correctly
- [ ] Can type in email/password fields
- [ ] Register screen opens
- [ ] Can register new account (if backend running)
- [ ] Can login successfully
- [ ] Token saved (stays logged in)

### Navigation
- [ ] Bottom tab navigation works
- [ ] All 5 tabs accessible (Home, Browse, MyTasks, Messages, Profile)
- [ ] Can navigate between screens
- [ ] Back button works

### Core Features
- [ ] **Home Dashboard** displays stats
- [ ] **Browse Tasks** screen loads
- [ ] Can see task list (if backend has data)
- [ ] Can open task details
- [ ] **Create Task** screen opens
- [ ] Map displays on create task
- [ ] Can select location on map
- [ ] **My Tasks** tabs work (Posted/Assigned)
- [ ] **Messages** screen loads
- [ ] **Profile** screen shows user info

### Maps
- [ ] Map displays correctly
- [ ] Can see markers on map
- [ ] Can interact with map (zoom, pan)
- [ ] Location permission requested
- [ ] User location detected

### Make Offer
- [ ] "Make an Offer" button appears on task detail
- [ ] Modal opens when clicked
- [ ] Can enter offer amount
- [ ] Can enter message
- [ ] Submit works (if backend running)

### Chat
- [ ] Messages list displays
- [ ] Can open chat screen
- [ ] Message input works
- [ ] Can type messages

### Profile
- [ ] Profile displays user info
- [ ] Edit profile button works
- [ ] Can update profile fields
- [ ] Reviews section displays

### Push Notifications (if configured)
- [ ] Notification permission requested
- [ ] Test notification works
- [ ] Notifications appear in tray

---

## 🐛 Troubleshooting

### If Dependencies Won't Install:
- [ ] Tried: `npm install --legacy-peer-deps`
- [ ] Tried: Delete `node_modules` and reinstall
- [ ] Tried: Clear npm cache: `npm cache clean --force`

### If App Won't Start:
- [ ] Tried: `npm start -- --reset-cache`
- [ ] Tried: `npx expo start -c`
- [ ] Checked Metro bundler logs for errors
- [ ] Checked Node.js version is 18+

### If Can't Connect to Backend:
- [ ] Backend server is running
- [ ] `API_BASE_URL` has correct IP address
- [ ] Phone and computer on same WiFi
- [ ] Firewall not blocking connection
- [ ] Backend URL ends with `/api`

### If Maps Don't Show:
- [ ] Google Maps API keys added to `app.json`
- [ ] APIs enabled in Google Cloud Console
- [ ] App restarted after adding keys
- [ ] API keys not restricted incorrectly

### If QR Code Won't Scan:
- [ ] Using correct app (Expo Go)
- [ ] Camera permission granted
- [ ] On same WiFi network
- [ ] Tried typing URL manually in Expo Go

---

## 📊 System Status

### Development Environment
- [ ] Node.js: v______
- [ ] npm: v______
- [ ] Expo CLI: v______
- [ ] React Native: v______

### Network
- [ ] Computer IP: ________________
- [ ] Backend URL: ________________
- [ ] Phone and computer on same WiFi: Yes/No

### API Keys
- [ ] Google Maps iOS Key: Configured
- [ ] Google Maps Android Key: Configured
- [ ] Expo Project ID: Configured

---

## 🎯 Final Checks

### Before Testing:
- [ ] All prerequisites installed
- [ ] All configuration files updated
- [ ] Backend running (optional but recommended)
- [ ] App starts without errors
- [ ] Can open app on phone

### Ready for Development:
- [ ] Login/Register works
- [ ] Can navigate between screens
- [ ] Maps display correctly
- [ ] Can create tasks
- [ ] Can make offers
- [ ] Can send messages
- [ ] Push notifications configured

### Ready for Production:
- [ ] All features tested
- [ ] No console errors
- [ ] API keys secured
- [ ] Backend deployed
- [ ] Push notifications working
- [ ] App built with EAS

---

## 📝 Notes

Write down any issues or things to remember:

```
_______________________________________________

_______________________________________________

_______________________________________________

_______________________________________________

_______________________________________________
```

---

## ✅ Setup Complete!

When all items are checked:
- ✅ You're ready to develop!
- ✅ You're ready to test!
- ✅ You're ready to deploy!

---

**Last Checked:** ____ / ____ / ____

**Status:** 
- [ ] In Progress
- [ ] Complete
- [ ] Blocked (reason: _____________)

---

**Need Help?** See `GETTING_STARTED.md` for detailed instructions!

