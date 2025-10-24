# Complete Authentication Flow Diagram

## 🎯 How Everything Works Together

```
┌─────────────────────────────────────────────────────────────────┐
│                         LOGIN FLOW                              │
└─────────────────────────────────────────────────────────────────┘

User Interface Layer
┌─────────────────────┐
│  LoginScreen.tsx    │
│                     │
│  [Email Input]      │
│  [Password Input]   │
│  [Login Button]     │──────┐
└─────────────────────┘      │
                              │ useAuth()
                              ▼
Hook Layer
┌─────────────────────────────────────┐
│  useAuth.ts                         │
│                                     │
│  const { login } = useAuth()        │
│  login({ email, password })         │
└────────────┬────────────────────────┘
             │
             │ dispatch(login())
             ▼
Redux Layer
┌─────────────────────────────────────────────────────┐
│  authSlice.ts                                       │
│                                                     │
│  export const login = createAsyncThunk(...)         │
│    ├─ Action: auth/login/pending                   │
│    │   State: isLoading = true                     │
│    │                                                │
│    ├─ Call: authService.login()                    │
│    │                                                │
│    ├─ Action: auth/login/fulfilled                 │
│    │   State: isAuthenticated = true               │
│    │          user = { ... }                        │
│    │          accessToken = "..."                   │
│    │                                                │
│    └─ Action: auth/login/rejected                  │
│        State: error = "message"                    │
└───────────────────┬─────────────────────────────────┘
                    │
                    │ authService.login()
                    ▼
API Service Layer
┌─────────────────────────────────────────────────────┐
│  auth.service.ts                                    │
│                                                     │
│  async login(credentials) {                         │
│    return apiClient.post('/auth/login', ...)       │
│  }                                                  │
└───────────────────┬─────────────────────────────────┘
                    │
                    │ apiClient.post()
                    ▼
HTTP Client Layer
┌─────────────────────────────────────────────────────┐
│  client.ts (Axios)                                  │
│                                                     │
│  POST http://localhost:8000/api/auth/login          │
│  Body: { email, password }                          │
│                                                     │
│  Interceptor: Add Authorization header              │
└───────────────────┬─────────────────────────────────┘
                    │
                    │ HTTP Request
                    ▼
Backend (FastAPI)
┌─────────────────────────────────────────────────────┐
│  POST /api/auth/login                               │
│                                                     │
│  ├─ Verify credentials                              │
│  ├─ Generate JWT tokens                             │
│  └─ Return: {                                       │
│       user: { id, email, firstName, ... },          │
│       accessToken: "jwt_token",                     │
│       refreshToken: "refresh_token"                 │
│     }                                               │
└───────────────────┬─────────────────────────────────┘
                    │
                    │ Response
                    ▼
Storage Layer
┌─────────────────────────────────────────────────────┐
│  AsyncStorage                                       │
│                                                     │
│  setItem('@tradie_access_token', accessToken)      │
│  setItem('@tradie_refresh_token', refreshToken)    │
│  setItem('@tradie_user_data', JSON.stringify(user))│
└───────────────────┬─────────────────────────────────┘
                    │
                    │ Success!
                    ▼
Navigation Layer
┌─────────────────────────────────────────────────────┐
│  RootNavigator.tsx                                  │
│                                                     │
│  const { isAuthenticated } = useAppSelector(...)    │
│                                                     │
│  {isAuthenticated ? (                               │
│    <MainStack />    // ← Auto-navigates here!      │
│  ) : (                                              │
│    <AuthStack />                                    │
│  )}                                                 │
└─────────────────────────────────────────────────────┘
                    │
                    ▼
         🎉 User is logged in!
         Home screen displayed
```

---

## 🔄 Component Communication Flow

```
┌──────────────────┐
│   LoginScreen    │
└────────┬─────────┘
         │ uses
         ▼
┌──────────────────┐
│   useAuth()      │
└────────┬─────────┘
         │ dispatches
         ▼
┌──────────────────┐
│   authSlice      │
└────────┬─────────┘
         │ calls
         ▼
┌──────────────────┐
│   authService    │
└────────┬─────────┘
         │ uses
         ▼
┌──────────────────┐
│   apiClient      │
└────────┬─────────┘
         │ HTTP
         ▼
┌──────────────────┐
│   Backend API    │
└────────┬─────────┘
         │ response
         ▼
┌──────────────────┐
│  AsyncStorage    │
└────────┬─────────┘
         │ update
         ▼
┌──────────────────┐
│  Redux State     │
└────────┬─────────┘
         │ triggers
         ▼
┌──────────────────┐
│  RootNavigator   │
└────────┬─────────┘
         │ navigates
         ▼
      Home Screen
```

---

## 📊 Redux State Changes During Login

```
Initial State:
{
  user: null,
  accessToken: null,
  isAuthenticated: false,
  isLoading: false,
  error: null
}
         ↓
    [Login Button Clicked]
         ↓
auth/login/pending
{
  user: null,
  accessToken: null,
  isAuthenticated: false,
  isLoading: true,          ← Changed
  error: null
}
         ↓
    [API Call in Progress]
         ↓
auth/login/fulfilled
{
  user: {                    ← Changed
    id: "123",
    email: "user@example.com",
    firstName: "John",
    lastName: "Doe",
    role: "poster"
  },
  accessToken: "jwt_token",  ← Changed
  isAuthenticated: true,     ← Changed
  isLoading: false,          ← Changed
  error: null
}
         ↓
    [Navigation Triggered]
         ↓
      Home Screen!
```

---

## 🔐 Token Flow

```
┌─────────────┐
│   Backend   │
└──────┬──────┘
       │ Generates
       ▼
┌─────────────────────┐
│  JWT Tokens:        │
│  - accessToken      │
│  - refreshToken     │
└──────┬──────────────┘
       │
       │ Sent to Frontend
       ▼
┌─────────────────────┐
│  authSlice.ts       │
│  Receives tokens    │
└──────┬──────────────┘
       │
       ├──────────┬────────────┐
       │          │            │
       ▼          ▼            ▼
┌──────────┐ ┌─────────┐ ┌────────────┐
│ Redux    │ │AsyncSto-│ │ apiClient  │
│ State    │ │rage     │ │ Interceptor│
│          │ │         │ │            │
│ Fast     │ │Persist- │ │Auto-inject │
│ Access   │ │ent      │ │to headers  │
└──────────┘ └─────────┘ └────────────┘
       │          │            │
       │          │            │
       └──────────┴────────────┘
                  │
                  ▼
       All Future API Calls
       Include Token Automatically!
```

---

## 🚀 App Startup Flow

```
┌────────────┐
│ App Starts │
└─────┬──────┘
      │
      ▼
┌──────────────────┐
│ RootNavigator    │
│ Mounts           │
└─────┬────────────┘
      │
      ▼
┌──────────────────────────┐
│ useEffect() Runs         │
│ dispatch(loadStoredAuth)│
└─────┬────────────────────┘
      │
      ▼
┌──────────────────────┐
│ Check AsyncStorage   │
└─────┬────────────────┘
      │
      ├─── Token Found? ───┬─── YES ───┐
      │                    │           │
      │                    └─── NO ────┤
      │                                │
      ▼                                ▼
┌──────────────────┐      ┌──────────────────┐
│ Restore to Redux │      │ Stay as null     │
│ isAuth = true    │      │ isAuth = false   │
└─────┬────────────┘      └─────┬────────────┘
      │                          │
      ▼                          ▼
┌──────────────┐        ┌──────────────┐
│ MainStack    │        │ AuthStack    │
│ (Home shown) │        │ (Login shown)│
└──────────────┘        └──────────────┘
      │                          │
      ▼                          ▼
🎉 Stay Logged In!      Need to Login
```

---

## 📱 Screen-to-State Connection

```
Screens                Redux State           API Service
  │                         │                     │
  ├─ LoginScreen           │                     │
  │   └─ useAuth()─────────┼─→ auth.user        │
  │                         │   auth.isAuth      │
  │                         │                     │
  ├─ RegisterScreen        │                     │
  │   └─ authService ───────────────────────────→│
  │                         │                     │
  ├─ ProfileScreen         │                     │
  │   └─ useAuth()─────────┼─→ auth.user        │
  │       logout()─────────┼─→ dispatch(logout) │
  │                         │                     │
  └─ RootNavigator         │                     │
      └─ useAppSelector────┼─→ auth.isAuth      │
                            │                     │
                            ▼                     ▼
                      Redux Store          FastAPI Backend
```

---

## 🔄 Complete User Journey

```
1. App Opens
   └─→ Check AsyncStorage
       ├─ No Token → Show Login
       └─ Has Token → Show Home (Stay logged in!)

2. User on Login Screen
   └─→ Enters email & password
       └─→ Clicks "Login"
           └─→ dispatch(login())
               └─→ API call
                   └─→ Success!
                       ├─→ Store token in AsyncStorage
                       ├─→ Update Redux state
                       └─→ Navigate to Home

3. User Browsing App
   └─→ All API calls include token automatically
       └─→ Can access protected resources

4. Token Expires (401 Error)
   └─→ Auto-refresh using refreshToken
       ├─→ Success → Continue with new token
       └─→ Fail → Logout & show Login

5. User Clicks Logout
   └─→ dispatch(logout())
       ├─→ Clear AsyncStorage
       ├─→ Clear Redux state
       └─→ Navigate to Login

6. User Closes App
   └─→ Token saved in AsyncStorage

7. User Opens App Again
   └─→ Token restored from AsyncStorage
       └─→ Skip Login, show Home directly!
           🎉 Persistent login!
```

---

## 🎯 Data Flow Summary

```
Component → Hook → Redux → Service → API → Backend
    ↓                                          ↓
Navigation  ←  State  ←  Storage  ←  Response ┘
```

---

## 🏗️ Architecture Layers

```
┌─────────────────────────────────────────┐
│           UI Layer                      │
│  LoginScreen, RegisterScreen, etc.      │
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│        Hook Layer (useAuth)             │
│  Simplifies Redux usage for components  │
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│       Redux Layer (authSlice)           │
│  State management, actions, reducers    │
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│    Service Layer (authService)          │
│  Business logic, API abstraction        │
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│    HTTP Layer (apiClient/Axios)         │
│  HTTP requests, interceptors            │
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│       Storage Layer (AsyncStorage)      │
│  Persistent storage for tokens          │
└─────────────────────────────────────────┘
```

---

## ✨ Key Features Highlighted

```
┌─────────────────────────────────────────┐
│  JWT Token Management                   │
├─────────────────────────────────────────┤
│  ✅ Stored in AsyncStorage (persistent) │
│  ✅ Auto-injected in API calls          │
│  ✅ Auto-refreshed on 401 errors        │
│  ✅ Cleared on logout                   │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│  User State Management                  │
├─────────────────────────────────────────┤
│  ✅ Stored in Redux (reactive)          │
│  ✅ Backed up in AsyncStorage           │
│  ✅ Auto-restored on app restart        │
│  ✅ Accessible via useAuth hook         │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│  Navigation Integration                 │
├─────────────────────────────────────────┤
│  ✅ Watches isAuthenticated state       │
│  ✅ Auto-switches Auth/Main stacks      │
│  ✅ No manual navigation needed         │
│  ✅ Deep linking support ready          │
└─────────────────────────────────────────┘
```

---

## 🎉 Summary

Your authentication system uses:

1. **Redux Toolkit** for state management
2. **AsyncStorage** for token persistence
3. **Axios** with interceptors for API calls
4. **React Navigation** for automatic routing
5. **Custom hooks** for easy component integration

All working together seamlessly! 🚀

