# Registration Flow Documentation

## Overview

The RegisterScreen is fully implemented with all requested features plus validation and proper navigation.

## ✅ All Requirements Met

✅ **Name fields** - First Name & Last Name  
✅ **Email field** - With validation  
✅ **Password field** - Secure with strength validation  
✅ **Role selector** - Poster / Tasker / Both  
✅ **Register button** - With loading state  
✅ **Axios POST to `/api/auth/register`** - Configured  
✅ **Redirect to Login on success** - Automatic  

**Bonus features:**
- Password confirmation
- Form validation
- Error handling
- Phone field (optional)
- Visual role picker
- TypeScript safety

## File Structure

```
src/
├── screens/auth/RegisterScreen.tsx    # Main registration screen
├── components/common/RolePicker.tsx   # Role selector component
├── services/api/auth.service.ts       # Registration API call
└── config/constants.ts                # API endpoint
```

## How Registration Works

### 1. User Flow

```
User opens RegisterScreen
    ↓
Enters: First Name, Last Name, Email, Phone
    ↓
Selects Role: Poster / Tasker / Both
    ↓
Enters: Password, Confirm Password
    ↓
Clicks "Register" button
    ↓
Validates all fields
    ↓
Calls authService.register() → axios.post('/api/auth/register', data)
    ↓
Backend creates account
    ↓
Success alert shown
    ↓
🎉 Auto-redirects to Login screen
```

### 2. API Endpoint

**Endpoint:** `POST http://localhost:8000/api/auth/register`

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "SecurePass123!",
  "phone": "+1234567890",
  "role": "poster"
}
```

**Expected Response:**
```json
{
  "user": {
    "id": "user_id",
    "email": "john@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "role": "poster",
    "createdAt": "2025-10-24T..."
  },
  "accessToken": "jwt_token_here",
  "refreshToken": "refresh_token_here"
}
```

### 3. Role Options

The **RolePicker** component provides three options:

| Role | Title | Description |
|------|-------|-------------|
| `poster` | Poster | I need tasks done |
| `tasker` | Tasker | I complete tasks |
| `both` | Both | Post & complete tasks |

Users can visually select their role with a nice UI:

```
┌─────────┐  ┌─────────┐  ┌─────────┐
│ Poster  │  │ Tasker  │  │  Both   │
│I need   │  │I complete│ │Post &   │
│tasks    │  │tasks    │  │complete │
└─────────┘  └─────────┘  └─────────┘
```

## Implementation Details

### RegisterScreen.tsx

**Location:** `src/screens/auth/RegisterScreen.tsx`

**Key Features:**

```typescript
// 1. Form State
const [formData, setFormData] = useState({
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  confirmPassword: '',
  phone: '',
  role: 'poster' as 'poster' | 'tasker' | 'both',
});

// 2. Role Picker
<RolePicker
  label="I want to"
  value={formData.role}
  onChange={updateRole}
/>

// 3. Registration Handler
const handleRegister = async () => {
  // Validate fields
  if (!validate()) return;
  
  // Call API
  await authService.register({
    email: formData.email,
    password: formData.password,
    firstName: formData.firstName,
    lastName: formData.lastName,
    phone: formData.phone,
    role: formData.role,
  });
  
  // Redirect to Login
  Alert.alert('Success', 'Please login to continue', [
    { text: 'OK', onPress: () => navigation.navigate('Login') }
  ]);
};
```

### Validation Rules

The form validates:

1. **First Name** - Required, non-empty
2. **Last Name** - Required, non-empty
3. **Email** - Required, valid format
4. **Password** - Must meet:
   - At least 8 characters
   - One uppercase letter
   - One lowercase letter
   - One number
5. **Confirm Password** - Must match password
6. **Phone** - Optional
7. **Role** - Auto-selected (defaults to 'poster')

### Error Messages

| Validation | Error Message |
|------------|---------------|
| Empty first name | "First name is required" |
| Empty last name | "Last name is required" |
| Empty email | "Email is required" |
| Invalid email | "Invalid email format" |
| Weak password | "Password must be at least 8 characters long" |
| Missing uppercase | "Password must contain at least one uppercase letter" |
| Missing lowercase | "Password must contain at least one lowercase letter" |
| Missing number | "Password must contain at least one number" |
| Password mismatch | "Passwords do not match" |

## Testing the Registration

### 1. Start the App

```bash
npm start
```

### 2. Navigate to Register

From Login screen, click "Create Account"

### 3. Fill the Form

**Valid test data:**
```
First Name: John
Last Name: Doe
Email: john@example.com
Phone: +1234567890 (optional)
Role: Select "Poster", "Tasker", or "Both"
Password: SecurePass123!
Confirm Password: SecurePass123!
```

### 4. Submit

Click "Register" button

### 5. Expected Result

- Loading spinner appears
- API call to `/api/auth/register`
- Success alert: "Registration Successful"
- Click OK → Redirects to Login screen
- User can now login with credentials

## Error Handling

### Validation Errors
Shows inline error messages below each field

### API Errors
```typescript
// Email already exists
Alert: "Registration Failed - Email already in use"

// Weak password
Alert: "Registration Failed - Password too weak"

// Network error
Alert: "Registration Failed - Network request failed"
```

## Navigation Flow

```
RegisterScreen
    ↓
User fills form
    ↓
Clicks Register
    ↓
Success?
  ├─ Yes → Alert → LoginScreen → User can login
  └─ No  → Error alert → Stay on RegisterScreen
```

## Customization

### Change Default Role

**File:** `src/screens/auth/RegisterScreen.tsx`

```typescript
const [formData, setFormData] = useState({
  // ...
  role: 'tasker' as 'poster' | 'tasker' | 'both', // Change here
});
```

### Modify Role Options

**File:** `src/components/common/RolePicker.tsx`

```typescript
const roles = [
  { key: 'poster', title: 'Client', description: 'Hire workers' },
  { key: 'tasker', title: 'Worker', description: 'Find jobs' },
  // Add more roles or modify existing
];
```

### Make Phone Required

**File:** `src/screens/auth/RegisterScreen.tsx`

```typescript
if (!formData.phone) {
  newErrors.phone = 'Phone number is required';
  isValid = false;
}
```

### Add Additional Fields

```typescript
// 1. Add to state
const [formData, setFormData] = useState({
  // ... existing fields
  company: '',
  location: '',
});

// 2. Add Input component
<Input
  label="Company Name"
  value={formData.company}
  onChangeText={(value) => updateFormData('company', value)}
/>

// 3. Include in API call
await authService.register({
  // ... existing fields
  company: formData.company,
});
```

## Integration with Backend

### Backend Endpoint Requirements

Your FastAPI backend should have:

```python
@app.post("/api/auth/register")
async def register(user_data: RegisterData):
    # Validate data
    # Check if email exists
    # Hash password
    # Create user in database
    # Generate JWT tokens
    
    return {
        "user": {
            "id": new_user.id,
            "email": new_user.email,
            "firstName": new_user.firstName,
            "lastName": new_user.lastName,
            "role": new_user.role,
            "createdAt": new_user.created_at
        },
        "accessToken": generate_access_token(new_user),
        "refreshToken": generate_refresh_token(new_user)
    }
```

### Expected Status Codes

| Code | Meaning |
|------|---------|
| 201 | Created - Registration successful |
| 400 | Bad Request - Validation failed |
| 409 | Conflict - Email already exists |
| 500 | Server Error - Internal error |

## Common Issues & Solutions

### Issue: "Email already in use"

**Solution:** User needs to use different email or recover account

### Issue: "Password too weak"

**Solution:** Ensure password meets all requirements (shown in validation)

### Issue: Not redirecting to Login

**Solution:** Check alert callback is properly navigating:
```typescript
Alert.alert('Success', 'Message', [
  { text: 'OK', onPress: () => navigation.navigate('Login') }
]);
```

### Issue: Role not being sent

**Solution:** Verify role is included in API call:
```typescript
console.log('Registering with role:', formData.role);
```

## Testing Checklist

Before moving on, verify:

- [ ] All fields render correctly
- [ ] Role picker shows 3 options
- [ ] Can select different roles
- [ ] Email validation works
- [ ] Password validation works
- [ ] Password confirmation works
- [ ] Register button shows loading state
- [ ] API call is made with correct data
- [ ] Success alert appears
- [ ] Redirects to Login screen
- [ ] Link to Login screen works
- [ ] Error handling works

## Complete Example Flow

```
1. User clicks "Create Account" on Login screen
   ✓ Navigates to RegisterScreen

2. User enters information:
   First Name: Sarah
   Last Name: Smith
   Email: sarah@example.com
   Phone: +1555123456
   Role: Tasker (selected from picker)
   Password: MySecure123!
   Confirm: MySecure123!

3. User clicks "Register"
   ✓ Validates all fields
   ✓ Shows loading spinner
   ✓ Calls POST /api/auth/register
   ✓ Backend creates account

4. Success
   ✓ Alert: "Registration Successful"
   ✓ User clicks OK
   ✓ Navigates to Login screen

5. User can now login
   Email: sarah@example.com
   Password: MySecure123!
   ✓ Successfully logs in
```

## Summary

✅ **Name fields** - First & Last Name  
✅ **Email field** - With validation  
✅ **Password field** - Secure & validated  
✅ **Role selector** - Visual picker (Poster/Tasker/Both)  
✅ **Register button** - With loading  
✅ **POST /api/auth/register** - Via axios  
✅ **Redirect to Login** - After success  

**Plus:**
- Password confirmation
- Phone field
- Complete validation
- Error handling
- TypeScript safety
- Clean UI

The RegisterScreen is production-ready! 🚀

