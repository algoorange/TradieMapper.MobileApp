# Setup Guide for Tradie Mobile App

## Quick Start

Follow these steps to get the app running on your machine:

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

The app needs to connect to your FastAPI backend. Update the following files:

#### Option A: Create a .env file (recommended)
Create a `.env` file in the root directory:

```env
API_BASE_URL=http://localhost:8000
SOCKET_URL=ws://localhost:8000
GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here
```

#### Option B: Directly edit constants file
Edit `src/config/constants.ts`:

```typescript
export const API_BASE_URL = 'http://YOUR_BACKEND_IP:8000';
export const SOCKET_URL = 'ws://YOUR_BACKEND_IP:8000';
```

**Important**: When testing on a physical device, replace `localhost` with your computer's IP address (e.g., `http://192.168.1.100:8000`).

### 3. Add Google Maps API Key

Get a Google Maps API key from [Google Cloud Console](https://console.cloud.google.com/).

Update `app.json`:

```json
{
  "expo": {
    "android": {
      "config": {
        "googleMaps": {
          "apiKey": "YOUR_ANDROID_API_KEY_HERE"
        }
      }
    },
    "ios": {
      "config": {
        "googleMapsApiKey": "YOUR_IOS_API_KEY_HERE"
      }
    }
  }
}
```

### 4. Start Development Server

```bash
npm start
```

This will start the Expo development server. You'll see a QR code and several options:

- Press `i` to open iOS Simulator (macOS only)
- Press `a` to open Android Emulator
- Scan QR code with Expo Go app on your physical device

### 5. Install Expo Go (for physical devices)

- **iOS**: Download from App Store
- **Android**: Download from Google Play Store

## Project Structure Overview

```
TradieMobileApp/
├── src/
│   ├── components/       # Reusable UI components
│   ├── screens/          # All app screens
│   ├── navigation/       # Navigation setup
│   ├── store/            # Redux store and slices
│   ├── services/         # API and socket services
│   ├── hooks/            # Custom React hooks
│   ├── utils/            # Helper functions
│   ├── types/            # TypeScript definitions
│   └── config/           # App configuration
├── App.tsx               # Root component
└── package.json          # Dependencies
```

## Key Technologies

- **React Native**: Mobile framework
- **Expo**: Development platform
- **TypeScript**: Type safety
- **Redux Toolkit**: State management
- **React Navigation**: Navigation
- **Axios**: HTTP client
- **Socket.IO**: Real-time communication
- **AsyncStorage**: Local storage
- **react-native-maps**: Maps integration

## Common Issues & Solutions

### Issue: "Unable to resolve module"

**Solution**: Clear cache and reinstall
```bash
rm -rf node_modules
npm install
npx expo start -c
```

### Issue: "Network request failed"

**Solution**: 
- Check backend is running
- Use correct IP address (not localhost on physical device)
- Check firewall settings

### Issue: "Google Maps not showing"

**Solution**:
- Verify API key is correct
- Enable Maps SDK for Android/iOS in Google Cloud Console
- Rebuild the app after adding API key

### Issue: TypeScript errors

**Solution**: The project uses path aliases. Make sure your IDE recognizes `tsconfig.json`:
- VS Code: Install TypeScript extension
- Restart TypeScript server

## Development Workflow

### 1. Make Backend API Available

Ensure your FastAPI backend is running and accessible:

```bash
# If backend is on same machine
# Use your computer's IP address, not localhost

# On macOS/Linux, find your IP:
ifconfig | grep "inet "

# On Windows:
ipconfig
```

Update the API_BASE_URL in your config with this IP.

### 2. Running on Different Platforms

#### iOS (macOS only)
```bash
npm run ios
```

#### Android
```bash
npm run android
```

Make sure Android Studio is installed with an emulator configured.

#### Physical Device
1. Install Expo Go app
2. Make sure device is on same WiFi network
3. Scan QR code from terminal

### 3. Hot Reloading

The app supports hot reloading. Changes to your code will automatically reload the app.

## Next Steps

Now that the foundation is set up, you can:

1. **Test Authentication**: Try logging in/registering (once backend is connected)
2. **Add Features**: Build out the placeholder screens
3. **Customize UI**: Modify colors in `tailwind.config.js`
4. **Add More Screens**: Follow existing patterns in `src/screens/`

## Testing the App

### Test User Flow

1. Start on Login screen
2. Navigate to Register
3. Create account (requires backend)
4. Access main tabs
5. Test logout

### Test Navigation

All navigation is configured in `src/navigation/`. The app uses:

- **Stack Navigation**: For screens that stack on each other
- **Tab Navigation**: For main bottom tabs
- **Conditional Navigation**: Auth vs Main based on login state

## Building for Production

### Android APK
```bash
expo build:android
```

### iOS IPA (requires Apple Developer account)
```bash
expo build:ios
```

## Need Help?

- **Expo Docs**: https://docs.expo.dev/
- **React Navigation**: https://reactnavigation.org/
- **Redux Toolkit**: https://redux-toolkit.js.org/

## Environment Checklist

Before running the app, verify:

- [ ] Node.js installed (v16+)
- [ ] npm or yarn installed
- [ ] Expo CLI installed globally
- [ ] Backend API URL configured
- [ ] Google Maps API key added (optional for initial testing)
- [ ] iOS Simulator or Android Emulator set up (or Expo Go on phone)

## Quick Commands Reference

```bash
# Start development server
npm start

# Start with cache cleared
npx expo start -c

# Run on iOS
npm run ios

# Run on Android
npm run android

# Install dependencies
npm install

# Check for issues
npx expo doctor
```

Good luck with your development! 🚀

