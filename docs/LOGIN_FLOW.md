# Login Flow Documentation

## Overview

The login functionality is fully implemented with proper state management, API integration, and automatic navigation. Here's how it works:

## File Structure

```
src/
├── screens/auth/LoginScreen.tsx       # Main login screen
├── store/slices/authSlice.ts          # Redux auth state management
├── services/api/auth.service.ts       # Auth API calls
├── services/api/client.ts             # Axios client with interceptors
├── hooks/useAuth.ts                   # Custom auth hook
├── config/constants.ts                # API endpoints & keys
└── navigation/RootNavigator.tsx       # Auto navigation based on auth
```

## How Login Works

### 1. User Interface (LoginScreen.tsx)

The screen contains:
- ✅ Email input field
- ✅ Password input field  
- ✅ Login button (with loading state)
- ✅ Link to Register screen
- ✅ Link to Forgot Password screen
- ✅ Form validation
- ✅ Error handling

### 2. API Call Flow

```
User enters credentials
    ↓
Clicks "Login" button
    ↓
Validates email & password
    ↓
Calls useAuth.login()
    ↓
Dispatches Redux login action
    ↓
authService.login() calls axios POST to /api/auth/login
    ↓
API returns: { user, accessToken, refreshToken }
    ↓
Stores tokens in AsyncStorage
    ↓
Updates Redux state (isAuthenticated = true)
    ↓
RootNavigator detects auth state change
    ↓
Auto-navigates to Main (Home) screen
```

### 3. API Endpoint

**Endpoint:** `POST http://localhost:8000/api/auth/login`

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Expected Response:**
```json
{
  "user": {
    "id": "user_id",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "role": "both"
  },
  "accessToken": "jwt_access_token_here",
  "refreshToken": "jwt_refresh_token_here"
}
```

### 4. Token Storage

Tokens are automatically stored in AsyncStorage:

```javascript
AsyncStorage.setItem('@tradie_access_token', accessToken);
AsyncStorage.setItem('@tradie_refresh_token', refreshToken);
AsyncStorage.setItem('@tradie_user_data', JSON.stringify(user));
```

### 5. Automatic Authorization

The axios client automatically adds the JWT token to all subsequent requests:

```javascript
// All API calls automatically include:
headers: {
  'Authorization': 'Bearer {accessToken}'
}
```

### 6. Auto Navigation

The `RootNavigator` watches the Redux auth state and automatically navigates:

- **Not authenticated** → Shows Auth Stack (Login/Register)
- **Authenticated** → Shows Main Stack (Home/Browse/etc.)

No manual navigation needed! 🎉

## Current Implementation

### LoginScreen.tsx (Already Created)

Location: `src/screens/auth/LoginScreen.tsx`

**Features:**
- Email validation
- Password validation
- Loading state during API call
- Error handling with alerts
- Links to Register & Forgot Password
- Responsive keyboard handling
- Modern, clean UI

**Usage:**
```tsx
// The screen is already integrated in AuthNavigator
// It will show automatically when user is not logged in
```

## Testing the Login

### 1. Start Your Backend

Make sure your FastAPI backend is running:
```bash
# Backend should be accessible at:
http://localhost:8000/api/auth/login
```

### 2. Update API URL (if needed)

If your backend is on a different machine/port, update:

**File:** `src/config/constants.ts`
```typescript
export const API_BASE_URL = 'http://YOUR_IP:8000/api';
```

💡 **Important:** When testing on a physical device, use your computer's IP address instead of `localhost`.

### 3. Run the App

```bash
npm start
```

### 4. Test Login Flow

1. App starts → Shows Login screen
2. Enter email and password
3. Click "Login"
4. If successful → Automatically navigates to Home
5. Token is stored → Stays logged in even after app restart

## Error Handling

The login handles various error scenarios:

### Validation Errors
- Empty email → "Email is required"
- Invalid email format → "Invalid email format"
- Empty password → "Password is required"

### API Errors
- Wrong credentials → Shows error from backend
- Network error → Shows "Network request failed"
- Timeout → Shows timeout error

### Example Error Response Handling
```typescript
try {
  await login({ email, password });
} catch (error: any) {
  Alert.alert('Login Failed', error.message);
}
```

## Customization

### Change API Endpoint

**File:** `src/config/constants.ts`
```typescript
export const API_BASE_URL = 'https://your-api.com/api';
```

### Modify Login UI

**File:** `src/screens/auth/LoginScreen.tsx`

Change colors, layout, add logo, etc. in the `styles` object.

### Add Social Login

Add buttons in the form section:
```tsx
<Button
  title="Login with Google"
  onPress={handleGoogleLogin}
  variant="outline"
/>
```

### Custom Validation

Edit the `validate()` function in `LoginScreen.tsx`:
```typescript
const validate = (): boolean => {
  // Add your custom validation logic
};
```

## Advanced Features Already Included

### 1. Token Auto-Refresh
If access token expires, it automatically refreshes using refresh token.

**File:** `src/services/api/client.ts`
```typescript
// Automatically handles 401 errors and refreshes token
```

### 2. Persistent Login
User stays logged in even after closing the app.

**File:** `src/navigation/RootNavigator.tsx`
```typescript
// Loads stored auth on app start
useEffect(() => {
  dispatch(loadStoredAuth());
}, []);
```

### 3. Secure Logout
Properly clears all stored data.

**File:** `src/store/slices/authSlice.ts`
```typescript
export const logout = createAsyncThunk('auth/logout', async () => {
  await authService.logout();
  await AsyncStorage.multiRemove([...tokens]);
});
```

## Debugging

### Check if token is stored:
```typescript
import AsyncStorage from '@react-native-async-storage/async-storage';

const token = await AsyncStorage.getItem('@tradie_access_token');
console.log('Stored token:', token);
```

### Check Redux state:
```typescript
// In any component
import { useAppSelector } from '@/store';

const { user, isAuthenticated } = useAppSelector(state => state.auth);
console.log('Auth state:', { user, isAuthenticated });
```

### Monitor API calls:
The axios client logs all requests. Check console for:
- Request URL
- Request headers
- Response data
- Error messages

## Common Issues & Solutions

### Issue: "Network request failed"
**Solution:** 
- Check backend is running
- Use IP address instead of localhost on physical device
- Check firewall settings

### Issue: Token not persisting
**Solution:**
- Verify AsyncStorage is working
- Check Redux state is updating
- Ensure loadStoredAuth is called on app start

### Issue: Not navigating after login
**Solution:**
- Check isAuthenticated is true in Redux
- Verify RootNavigator is watching auth state
- Check console for navigation errors

## Summary

✅ **Email & Password fields** - Implemented  
✅ **Login button** - Implemented  
✅ **Link to Register** - Implemented  
✅ **Axios POST to /api/auth/login** - Implemented  
✅ **Store JWT in AsyncStorage** - Implemented  
✅ **Navigate to Home on success** - Automatic  

**Plus additional features:**
- ✅ Form validation
- ✅ Error handling
- ✅ Loading states
- ✅ Auto token refresh
- ✅ Persistent login
- ✅ Type safety (TypeScript)
- ✅ Clean architecture (SOLID)

The login screen is production-ready! 🚀

