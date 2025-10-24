# Testing the Login Screen

## Quick Test Guide

### 1. Verify Backend is Running

Your FastAPI backend should respond to:

```bash
# Test endpoint is accessible
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123"}'
```

Expected response:
```json
{
  "user": { ... },
  "accessToken": "...",
  "refreshToken": "..."
}
```

### 2. Update API URL (if needed)

If testing on a physical device or your backend is on a different machine:

**File:** `src/config/constants.ts`

```typescript
// Find your computer's IP address:
// - macOS/Linux: ifconfig | grep "inet "
// - Windows: ipconfig

export const API_BASE_URL = 'http://192.168.1.XXX:8000/api';
```

### 3. Start the React Native App

```bash
npm start
```

Then press:
- `i` for iOS Simulator
- `a` for Android Emulator
- Scan QR code with Expo Go for physical device

### 4. Test Login Flow

The app will automatically show the Login screen if you're not authenticated.

**Test Scenarios:**

#### ✅ Successful Login
1. Enter valid email: `test@example.com`
2. Enter valid password: `Test123!`
3. Click "Login"
4. Expected: Navigates to Home screen automatically

#### ❌ Validation Errors
1. Leave email empty → "Email is required"
2. Enter invalid email `test@` → "Invalid email format"
3. Leave password empty → "Password is required"

#### ❌ API Errors
1. Wrong password → Shows backend error message
2. User doesn't exist → Shows backend error message
3. Backend offline → "Network request failed"

### 5. Verify Token Storage

After successful login, check tokens are stored:

```javascript
// You can add this temporarily to any screen
import AsyncStorage from '@react-native-async-storage/async-storage';

const checkTokens = async () => {
  const token = await AsyncStorage.getItem('@tradie_access_token');
  const user = await AsyncStorage.getItem('@tradie_user_data');
  console.log('Access Token:', token);
  console.log('User Data:', user);
};
```

### 6. Test Auto-Navigation

**After login:**
- Should automatically navigate to Home screen
- Bottom tabs should be visible
- Can navigate between tabs

**After app restart:**
- Should stay logged in (loads token from storage)
- Should show Home screen directly

**After logout:**
- Should navigate back to Login screen
- Tokens should be cleared

### 7. Test Complete User Flow

```
1. Open app
   ✓ Shows Login screen
   
2. Click "Create Account"
   ✓ Navigates to Register screen
   
3. Go back to Login
   
4. Click "Forgot Password?"
   ✓ Navigates to Forgot Password screen
   
5. Go back to Login
   
6. Enter credentials and login
   ✓ Shows loading spinner
   ✓ Makes API call
   ✓ Stores tokens
   ✓ Updates Redux state
   ✓ Auto-navigates to Home
   
7. Close and reopen app
   ✓ Still logged in
   ✓ Shows Home screen
   
8. Click Profile tab → Logout
   ✓ Clears tokens
   ✓ Returns to Login screen
```

## Debugging

### Enable Console Logging

Add temporary logs to see what's happening:

**In LoginScreen.tsx:**
```typescript
const handleLogin = async () => {
  console.log('Login attempt with:', email);
  
  try {
    const result = await login({ email, password });
    console.log('Login result:', result);
  } catch (error) {
    console.log('Login error:', error);
  }
};
```

### Check Redux State

**Add to any component:**
```typescript
import { useAppSelector } from '@/store';

const DebugComponent = () => {
  const authState = useAppSelector(state => state.auth);
  console.log('Auth State:', authState);
  return null;
};
```

### Monitor Network Requests

The axios client automatically logs requests. Check console for:
```
Request URL: http://localhost:8000/api/auth/login
Request Data: { email: "...", password: "..." }
Response: { user: {...}, accessToken: "...", refreshToken: "..." }
```

### Common Issues

#### Issue: "Network request failed"
```bash
# Check backend is running
curl http://localhost:8000/api/auth/login

# If testing on device, use IP address
# Update src/config/constants.ts:
export const API_BASE_URL = 'http://192.168.1.100:8000/api';
```

#### Issue: "Cannot read property 'user' of undefined"
```
Backend response format might be different.
Check backend returns:
{
  "user": {...},
  "accessToken": "...",
  "refreshToken": "..."
}
```

#### Issue: Login successful but not navigating
```
Check RootNavigator is watching auth state:
const { isAuthenticated } = useAppSelector((state) => state.auth);

Should automatically switch from Auth to Main stack.
```

### Check Stored Data

```javascript
// View all AsyncStorage data
import AsyncStorage from '@react-native-async-storage/async-storage';

const viewAllStorage = async () => {
  const keys = await AsyncStorage.getAllKeys();
  const items = await AsyncStorage.multiGet(keys);
  console.log('AsyncStorage contents:', items);
};
```

### Clear Storage (for testing)

```javascript
// Clear all stored data
import AsyncStorage from '@react-native-async-storage/async-storage';

await AsyncStorage.clear();
console.log('Storage cleared');
```

## Test Checklist

Before moving to next feature, verify:

- [ ] Login screen renders correctly
- [ ] Email validation works
- [ ] Password validation works
- [ ] Login button shows loading state
- [ ] API call is made to correct endpoint
- [ ] Tokens are stored in AsyncStorage
- [ ] Redux state updates (isAuthenticated = true)
- [ ] Automatically navigates to Home
- [ ] Tokens persist after app restart
- [ ] Link to Register screen works
- [ ] Link to Forgot Password works
- [ ] Error messages display correctly
- [ ] Keyboard dismisses after login
- [ ] Loading state prevents double submission

## Backend Requirements

Your FastAPI backend should have this endpoint:

```python
# Backend endpoint
@app.post("/api/auth/login")
async def login(credentials: LoginCredentials):
    # Verify credentials
    # Generate JWT tokens
    return {
        "user": {
            "id": "user_id",
            "email": "user@example.com",
            "firstName": "John",
            "lastName": "Doe",
            "role": "both"
        },
        "accessToken": "jwt_access_token",
        "refreshToken": "jwt_refresh_token"
    }
```

## Success Criteria

✅ User can log in with valid credentials  
✅ Invalid credentials show error message  
✅ Tokens are stored securely  
✅ User stays logged in after app restart  
✅ Automatic navigation to Home screen  
✅ Clean, user-friendly interface  
✅ Proper error handling  
✅ Loading states work correctly  

Your login is production-ready! 🎉

## Next Steps

After login works:
1. Test registration flow
2. Test forgot password
3. Build out Home screen
4. Add task browsing
5. Implement real-time chat

---

**Need help?** Check `docs/LOGIN_FLOW.md` for detailed architecture.

