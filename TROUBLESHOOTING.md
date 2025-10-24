# 🔧 Troubleshooting Guide

Quick solutions for common issues you might encounter.

---

## 🚀 **Starting the App**

### **Issue: Command not found errors**
```bash
# Make sure you're in the correct directory
cd C:\Sources\TradieMobileApp2

# Ensure dependencies are installed
npm install --legacy-peer-deps
```

### **Issue: Metro bundler won't start**
```bash
# Clear all caches and restart
npx expo start --clear

# If that doesn't work, reinstall node_modules
rm -rf node_modules
npm install --legacy-peer-deps
npx expo start --clear
```

---

## 📱 **Expo Go Connection Issues**

### **Issue: Can't scan QR code on iOS**
**Solutions:**
1. Ensure iPhone and computer are on the **same WiFi network**
2. Update **Expo Go** to the latest version from App Store
3. Try **manual connection**:
   - In Expo Go, tap "Enter URL manually"
   - Type the URL shown in terminal (e.g., `exp://192.168.1.100:8081`)

### **Issue: "Unable to connect to Metro" error**
```bash
# Check if another Metro instance is running
# On Windows:
taskkill /F /IM node.exe

# Then restart
npx expo start --clear
```

### **Issue: "Incompatible SDK version" error**
This should be fixed now! But if you see it:
```bash
# Update all packages to SDK 54
npx expo install --fix
```

---

## 🐛 **Runtime Errors**

### **Issue: "Network Error" when calling API**
**Solution:**
Update `src/config/constants.ts` with correct backend URL:
```typescript
// For iOS Simulator/Physical device
export const API_BASE_URL = 'http://YOUR_COMPUTER_IP:3000/api';

// NOT localhost or 127.0.0.1 - use actual IP address
```

**Find your IP:**
```bash
# Windows
ipconfig
# Look for "IPv4 Address"

# Mac/Linux
ifconfig | grep "inet "
```

### **Issue: Maps not showing or "Google Maps API key required"**
**Solution:**
1. Get API keys from [Google Cloud Console](https://console.cloud.google.com/)
2. Update `app.json`:
```json
{
  "ios": {
    "config": {
      "googleMapsApiKey": "YOUR_IOS_KEY_HERE"
    }
  },
  "android": {
    "config": {
      "googleMaps": {
        "apiKey": "YOUR_ANDROID_KEY_HERE"
      }
    }
  }
}
```
3. Restart app: `npx expo start --clear`

### **Issue: Location/GPS not working**
**Solution:**
1. **Allow location permissions** when prompted
2. **Check device settings**: Ensure location services are enabled
3. **iOS Simulator**: Use `Features > Location > Custom Location` in simulator menu

### **Issue: Push notifications not working**
**Solution:**
1. **Allow notifications** when prompted
2. **Physical device required**: Notifications don't work in iOS Simulator
3. **Check backend**: Ensure push token is being saved correctly
4. **Test notification**: Use Expo's push notification tool

---

## 💥 **Build/Compile Errors**

### **Issue: "Cannot find module 'X'"**
```bash
# Install the missing package
npm install X --legacy-peer-deps

# Or fix all dependencies
npx expo install --fix
```

### **Issue: Babel/Metro transform errors**
```bash
# Clear Babel cache
npx expo start --clear

# If that fails, clear all caches
npx react-native start --reset-cache

# Nuclear option
rm -rf node_modules
npm install --legacy-peer-deps
npx expo start --clear
```

### **Issue: TypeScript errors**
```bash
# Make sure TypeScript is installed
npm install typescript @types/react @types/react-native --save-dev --legacy-peer-deps

# Check your tsconfig.json exists
```

---

## 🎨 **Styling Issues**

### **Issue: NativeWind/Tailwind classes not working**
**Solution:**
1. Check `tailwind.config.js` exists
2. Check `babel.config.js` includes `'nativewind/babel'`
3. Restart Metro: `npx expo start --clear`

### **Issue: Custom fonts not loading**
**Solution:**
```bash
# Install expo-font
npx expo install expo-font

# Wait for fonts to load in App.tsx before rendering
```

---

## 🔒 **Authentication Issues**

### **Issue: "Token expired" or constant logout**
**Solution:**
1. Check token refresh logic in `src/services/api/client.ts`
2. Ensure backend returns correct JWT expiry times
3. Check AsyncStorage is working:
```typescript
import AsyncStorage from '@react-native-async-storage/async-storage';
// Check if tokens are being saved
AsyncStorage.getItem('accessToken').then(console.log);
```

### **Issue: Login successful but app doesn't navigate**
**Solution:**
1. Check `AuthContext` is properly configured
2. Ensure `RootNavigator` checks `isAuthenticated` state
3. Check Redux store for auth state

---

## 🗺️ **Navigation Issues**

### **Issue: Navigation not working / "Cannot navigate" error**
**Solution:**
1. Ensure screen is registered in navigator
2. Check screen names match exactly (case-sensitive)
3. Use TypeScript types for navigation:
```typescript
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/types';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
```

---

## 📦 **Dependency Issues**

### **Issue: Peer dependency conflicts**
**Solution:**
Always use the `--legacy-peer-deps` flag:
```bash
npm install --legacy-peer-deps
npm install package-name --legacy-peer-deps
```

### **Issue: "ERESOLVE unable to resolve dependency tree"**
**Solution:**
```bash
# Remove package-lock.json and reinstall
rm package-lock.json
rm -rf node_modules
npm install --legacy-peer-deps
```

---

## 🔥 **Nuclear Options** (When nothing else works)

### **Complete Reset:**
```bash
# 1. Stop all running processes (Ctrl+C)

# 2. Delete everything
rm -rf node_modules
rm package-lock.json
rm -rf .expo
rm -rf ios
rm -rf android

# 3. Reinstall
npm install --legacy-peer-deps

# 4. Clear all caches and restart
npx expo start --clear
```

### **Reset Expo cache:**
```bash
# Clear Expo cache
expo prebuild --clean

# Or manually delete cache folders
rm -rf ~/.expo
rm -rf $TMPDIR/expo-*
rm -rf $TMPDIR/metro-*
```

---

## 📊 **Performance Issues**

### **Issue: App is slow or laggy**
**Solutions:**
1. **Enable Hermes**: Check `app.json` for Hermes config
2. **Optimize images**: Use smaller image sizes
3. **Remove console.logs**: They slow down development
4. **Check for memory leaks**: Use React DevTools
5. **Profile with Flipper**: `npx expo start` and connect Flipper

### **Issue: Hot reload not working**
```bash
# Restart with fresh cache
npx expo start --clear

# Or disable fast refresh and re-enable
# Press 'r' in terminal to reload manually
```

---

## 🆘 **Still Having Issues?**

### **Check Logs:**
```bash
# View detailed logs
npx expo start --clear --dev-client

# Check Metro bundler logs in terminal
# Check Expo Go app for runtime errors (shake device)
```

### **Common Log Locations:**
- **Metro Bundler**: Terminal where you ran `expo start`
- **Expo Go App**: Shake device > "Show Performance Monitor" or "Debug Remote JS"
- **Network Requests**: Use React Native Debugger or Flipper

### **Get Help:**
1. Check [Expo Documentation](https://docs.expo.dev/)
2. Check [React Native Documentation](https://reactnavigation.org/)
3. Search [Stack Overflow](https://stackoverflow.com/questions/tagged/expo)
4. Visit [Expo Forums](https://forums.expo.dev/)

---

## ✅ **Checklist Before Asking for Help:**

- [ ] Tried `npx expo start --clear`
- [ ] Checked terminal for error messages
- [ ] Checked Expo Go app for error details
- [ ] Ensured all dependencies installed with `--legacy-peer-deps`
- [ ] Verified backend API is running (if applicable)
- [ ] Checked WiFi connection (same network)
- [ ] Updated Expo Go to latest version
- [ ] Tried on different device (if possible)
- [ ] Checked relevant documentation

---

**Remember**: Most issues are solved by clearing cache and restarting! 🔄

