# Auth Integration - Visual Flow Diagrams

## 📊 Complete Visual Guide

---

## 1. App Initialization Flow

```
┌─────────────────────────────────────────┐
│           App Starts                    │
└───────────────┬─────────────────────────┘
                │
                ▼
┌─────────────────────────────────────────┐
│         App.tsx Renders                 │
│                                         │
│  <Provider store={store}>               │
│    <AuthProvider>                       │
│      <RootNavigator />                  │
│    </AuthProvider>                      │
│  </Provider>                            │
└───────────────┬─────────────────────────┘
                │
                ▼
┌─────────────────────────────────────────┐
│    AuthProvider Mounts                  │
│    useEffect() → loadStoredAuth()       │
└───────────────┬─────────────────────────┘
                │
                ▼
        Check AsyncStorage
                │
    ┌───────────┴───────────┐
    │                       │
    ▼                       ▼
┌─────────┐           ┌─────────┐
│ Tokens  │           │   No    │
│ Found   │           │ Tokens  │
└────┬────┘           └────┬────┘
     │                     │
     │                     │
     ▼                     ▼
isLoading = true      isLoading = true
     │                     │
     ▼                     ▼
┌─────────────────────────────────┐
│      SplashScreen Shows         │
│   (Blue with loading spinner)   │
└─────────────┬───────────────────┘
              │
              ▼
     Fetch fresh user data
     (optional, if tokens exist)
              │
              ▼
      isLoading = false
              │
    ┌─────────┴─────────┐
    │                   │
    ▼                   ▼
┌─────────┐        ┌──────────┐
│  Authed │        │ Not Auth │
└────┬────┘        └────┬─────┘
     │                  │
     ▼                  ▼
┌─────────┐        ┌──────────┐
│  Main   │        │  Login   │
│  Tabs   │        │  Screen  │
└─────────┘        └──────────┘
```

---

## 2. Login Flow Detailed

```
┌──────────────────────────────┐
│      LoginScreen             │
│                              │
│  Email: [_____________]      │
│  Password: [_________]       │
│                              │
│  [ Login Button ]            │
└──────────────┬───────────────┘
               │
               ▼
      User clicks "Login"
               │
               ▼
     handleLogin() validates
               │
        ┌──────┴──────┐
        │             │
    Valid?         Invalid?
        │             │
        ▼             ▼
      YES         Show errors
        │           (stop)
        ▼
   setIsLoading(true)
        │
        ▼
   await login(email, password)
        │
        ▼
┌────────────────────────────────┐
│  AuthContext.login()           │
│                                │
│  POST /api/auth/login          │
│  {                             │
│    email: "user@example.com",  │
│    password: "password123"     │
│  }                             │
└──────────────┬─────────────────┘
               │
               ▼
      Backend processes
               │
    ┌──────────┴──────────┐
    │                     │
Success                 Error
    │                     │
    ▼                     ▼
Response:           Alert.alert()
{                   "Login Failed"
  accessToken,      (stop)
  refreshToken,
  user: {...}
}
    │
    ▼
Save to AsyncStorage:
- @tradie_access_token
- @tradie_refresh_token
- @tradie_user
    │
    ▼
Update Context State:
- setAccessToken(token)
- setUser(user)
- isAuthenticated = true
    │
    ▼
RootNavigator re-renders
    │
    ▼
Detects isAuthenticated = true
    │
    ▼
┌──────────────────────────────┐
│    Navigate to Main Tabs     │
│                              │
│  [ Home | Browse | Tasks ]   │
└──────────────────────────────┘
```

---

## 3. Register Flow Detailed

```
┌──────────────────────────────┐
│    RegisterScreen            │
│                              │
│  First Name: [__________]    │
│  Last Name: [___________]    │
│  Email: [_______________]    │
│  Phone: [_______________]    │
│  Role: ○ Poster ● Tasker     │
│  Password: [____________]    │
│  Confirm: [_____________]    │
│                              │
│  [ Register Button ]         │
└──────────────┬───────────────┘
               │
               ▼
    User clicks "Register"
               │
               ▼
    handleRegister() validates
               │
        ┌──────┴──────┐
        │             │
    Valid?         Invalid?
        │             │
        ▼             ▼
      YES         Show errors
        │           (stop)
        ▼
   setIsLoading(true)
        │
        ▼
   await register(formData)
        │
        ▼
┌────────────────────────────────┐
│  AuthContext.register()        │
│                                │
│  POST /api/auth/register       │
│  {                             │
│    email: "new@example.com",   │
│    password: "password123",    │
│    firstName: "Jane",          │
│    lastName: "Smith",          │
│    phone: "1234567890",        │
│    role: "tasker"              │
│  }                             │
└──────────────┬─────────────────┘
               │
               ▼
      Backend processes
               │
    ┌──────────┴──────────┐
    │                     │
Success                 Error
    │                     │
    ▼                     ▼
Response:           Alert.alert()
{ message:          "Registration Failed"
  "Success" }       (stop)
    │
    ▼
┌──────────────────────────────┐
│  Alert.alert()               │
│  "Registration Successful"   │
│  "Please login to continue"  │
│                              │
│        [ OK ]  ← Click       │
└──────────────┬───────────────┘
               │
               ▼
   navigation.navigate('Login')
               │
               ▼
┌──────────────────────────────┐
│      LoginScreen             │
│                              │
│  User can now login!         │
└──────────────────────────────┘
```

---

## 4. Auto-Login Flow (App Restart)

```
┌──────────────────────────────┐
│   User reopens app           │
│   (was previously logged in) │
└──────────────┬───────────────┘
               │
               ▼
      App initializes
               │
               ▼
   AuthProvider mounts
               │
               ▼
   loadStoredAuth() runs
               │
               ▼
┌────────────────────────────────┐
│  Check AsyncStorage            │
│                                │
│  getItem('@tradie_access_token')│
│  getItem('@tradie_user')       │
└──────────────┬─────────────────┘
               │
        ┌──────┴──────┐
        │             │
    Found?         Not Found?
        │             │
        ▼             ▼
      YES            NO
        │             │
        │             ▼
        │      isLoading = false
        │      isAuthenticated = false
        │             │
        │             ▼
        │      Show LoginScreen
        │
        ▼
   isLoading = true
        │
        ▼
┌──────────────────────────────┐
│    Show SplashScreen         │
│   (Blue loading screen)      │
└──────────────┬───────────────┘
               │
               ▼
   setAccessToken(storedToken)
   setUser(JSON.parse(storedUser))
               │
               ▼
   Optional: Fetch fresh user data
   GET /api/auth/me
               │
    ┌──────────┴──────────┐
    │                     │
Success                 Error
    │                     │
    ▼                     ▼
Update user         Use stored
 data               user data
    │                     │
    └──────────┬──────────┘
               │
               ▼
      isLoading = false
      isAuthenticated = true
               │
               ▼
   RootNavigator detects auth
               │
               ▼
┌──────────────────────────────┐
│    Navigate to Main Tabs     │
│                              │
│  User is auto-logged in!     │
└──────────────────────────────┘
```

---

## 5. Logout Flow Detailed

```
┌──────────────────────────────┐
│     ProfileScreen            │
│                              │
│  Name: John Doe              │
│  Email: john@example.com     │
│                              │
│  [ Logout Button ]  ← Click  │
└──────────────┬───────────────┘
               │
               ▼
     handleLogout() called
               │
               ▼
┌──────────────────────────────┐
│  Alert.alert()               │
│  "Are you sure you want      │
│   to logout?"                │
│                              │
│  [ Cancel ]  [ Logout ]      │
└──────────────┬───────────────┘
               │
        ┌──────┴──────┐
        │             │
    Logout         Cancel
        │             │
        ▼             ▼
      YES           Stop
        │
        ▼
   await logout()
        │
        ▼
┌────────────────────────────────┐
│  AuthContext.logout()          │
│                                │
│  Try:                          │
│    POST /api/auth/logout       │
│  (Backend clears refresh token)│
│                                │
│  Finally (always):             │
│    clearAuth()                 │
└──────────────┬─────────────────┘
               │
               ▼
┌────────────────────────────────┐
│  clearAuth()                   │
│                                │
│  Remove from AsyncStorage:     │
│  - @tradie_access_token        │
│  - @tradie_refresh_token       │
│  - @tradie_user                │
│                                │
│  Clear Context state:          │
│  - setAccessToken(null)        │
│  - setUser(null)               │
│  - isAuthenticated = false     │
└──────────────┬─────────────────┘
               │
               ▼
   RootNavigator re-renders
               │
               ▼
  Detects isAuthenticated = false
               │
               ▼
┌──────────────────────────────┐
│   Navigate to LoginScreen    │
│                              │
│  User is logged out!         │
└──────────────────────────────┘
```

---

## 6. Component Hierarchy

```
App.tsx
  └─ Provider (Redux)
      └─ AuthProvider (Context)
          └─ RootNavigator
              │
              ├─ isLoading = true?
              │   └─ SplashScreen
              │
              ├─ isAuthenticated = false?
              │   └─ AuthNavigator (Stack)
              │       ├─ LoginScreen
              │       ├─ RegisterScreen
              │       └─ ForgotPasswordScreen
              │
              └─ isAuthenticated = true?
                  └─ MainNavigator (Stack)
                      ├─ Main (Tabs)
                      │   ├─ Home
                      │   ├─ Browse
                      │   ├─ MyTasks
                      │   ├─ Messages
                      │   └─ Profile
                      │
                      └─ Modal Screens
                          ├─ TaskDetail
                          ├─ CreateTask
                          ├─ Chat
                          └─ etc.
```

---

## 7. State Management

```
┌───────────────────────────────────────┐
│          AuthContext State            │
├───────────────────────────────────────┤
│                                       │
│  user: User | null                    │
│  - id: string                         │
│  - email: string                      │
│  - firstName: string                  │
│  - lastName: string                   │
│  - role: 'poster' | 'tasker' | 'both' │
│  - phone?: string                     │
│                                       │
│  accessToken: string | null           │
│  - JWT token from backend             │
│                                       │
│  isAuthenticated: boolean             │
│  - true if user and token exist       │
│                                       │
│  isLoading: boolean                   │
│  - true while checking AsyncStorage   │
│                                       │
└───────────────────────────────────────┘

        ↕ sync ↕

┌───────────────────────────────────────┐
│         AsyncStorage Data             │
├───────────────────────────────────────┤
│                                       │
│  @tradie_access_token                 │
│  "eyJhbGciOiJIUzI1NiIs..."           │
│                                       │
│  @tradie_refresh_token                │
│  "eyJhbGciOiJIUzI1NiIs..."           │
│                                       │
│  @tradie_user                         │
│  "{\"id\":\"123\",\"email\":...}"    │
│                                       │
└───────────────────────────────────────┘
```

---

## 8. API Flow with Axios Interceptor

```
Component makes API call
        │
        ▼
  axios.get('/tasks')
        │
        ▼
┌─────────────────────────────┐
│  Request Interceptor        │
│                             │
│  Get token from             │
│  AsyncStorage               │
│                             │
│  Add header:                │
│  Authorization:             │
│    "Bearer <token>"         │
└──────────┬──────────────────┘
           │
           ▼
    Send to backend
           │
    ┌──────┴──────┐
    │             │
 Success        Error
    │             │
    ▼             ▼
 Return        401?
  data           │
                 ├─ YES
                 │   │
                 │   ▼
                 │ Try refresh token
                 │   │
                 │   ├─ Success → Retry
                 │   └─ Failed → Logout
                 │
                 └─ NO
                     │
                     ▼
                  Throw error
```

---

## 🎉 Summary Diagram

```
┌─────────────────────────────────────────────┐
│          AUTH INTEGRATION FLOW              │
├─────────────────────────────────────────────┤
│                                             │
│  App Start                                  │
│    ↓                                        │
│  Check AsyncStorage ← SplashScreen shows   │
│    ↓                                        │
│  ┌────────────┬──────────────┐             │
│  │            │              │             │
│  ▼            ▼              ▼             │
│ Has      No Tokens      Network            │
│ Tokens      │           Error              │
│  │          ▼              │               │
│  │    LoginScreen          │               │
│  │          │              │               │
│  │          ▼              │               │
│  │    Enter creds          │               │
│  │          │              │               │
│  └──────────┼──────────────┘               │
│             │                               │
│             ▼                               │
│     POST /api/auth/login                    │
│             │                               │
│             ▼                               │
│    Save to AsyncStorage                     │
│             │                               │
│             ▼                               │
│    Update Context State                     │
│             │                               │
│             ▼                               │
│      Navigate to Main                       │
│             │                               │
│             ▼                               │
│   ┌──────────────────────┐                 │
│   │   Main App (Tabs)    │                 │
│   │  - Browse Tasks      │                 │
│   │  - View Details      │                 │
│   │  - Make Offers       │                 │
│   │  - Chat              │                 │
│   │  - Profile           │                 │
│   └──────────┬───────────┘                 │
│              │                              │
│              ▼                              │
│         User Logout                         │
│              │                              │
│              ▼                              │
│     Clear AsyncStorage                      │
│              │                              │
│              ▼                              │
│       Back to Login                         │
│                                             │
└─────────────────────────────────────────────┘
```

---

**Visual guide complete!** 🚀

