# Authentication System Implementation Guide

## Overview
A complete JWT-based authentication system has been added to the NGO Transparency Platform with:
- User registration
- Secure login
- Token-based API authentication
- Protected routes
- User session management

---

## Backend Setup

### 1. **New Dependencies**
Added to `requirements.txt`:
```
Flask==3.0.0
Flask-CORS==4.0.0
PyJWT==2.11.0
```

### 2. **Authentication Endpoints**

#### Register User
```
POST /auth/register
Content-Type: application/json

{
  "email": "user@ngo.com",
  "password": "secure_password",
  "name": "User Name"
}

Response (201):
{
  "message": "User registered successfully"
}
```

#### Login
```
POST /auth/login
Content-Type: application/json

{
  "email": "user@ngo.com",
  "password": "secure_password"
}

Response (200):
{
  "message": "Login successful",
  "token": "eyJhbGc...",
  "user": {
    "email": "user@ngo.com",
    "name": "User Name",
    "role": "user"
  }
}
```

#### Verify Token
```
GET /auth/verify
Authorization: Bearer <token>

Response (200):
{
  "message": "Token is valid",
  "user_email": "user@ngo.com"
}
```

### 3. **Protected Routes**
All existing donation endpoints now require authentication:
```
GET /donations
Authorization: Bearer <token>

POST /donations
Authorization: Bearer <token>
Content-Type: application/json
{...donation data...}
```

---

## Frontend Implementation

### 1. **Login Page** (`src/pages/Login.tsx`)
- Clean, modern login/registration form
- Email and password validation
- Loading states
- Demo credentials for testing:
  - Email: `admin@ngo.com`
  - Password: `admin123`
- Toggle between login and registration modes
- Security information display

### 2. **Protected Routes** (`src/components/ProtectedRoute.tsx`)
Routes that require authentication:
- `/dashboard` - Analytics and overview
- `/blockchain` - Blockchain records
- `/add-donation` - Donation form
- `/verify` - Donation verification

Unauthenticated users are automatically redirected to `/login`

### 3. **Authentication Utils** (`src/utils/auth.ts`)
Helper functions:
```typescript
- getAuthToken()           // Get stored JWT token
- getUser()                // Get logged-in user info
- isAuthenticated()        // Check if user is logged in
- logout()                 // Clear session
- getAuthHeaders()         // Get headers with token
```

### 4. **Layout Enhancements** (`src/components/Layout.tsx`)
- Display logged-in user info (name and email)
- User avatar in sidebar
- Logout button with redirect to home
- Mobile logout support

---

## Default Test Accounts

### Admin Account
- Email: `admin@ngo.com`
- Password: `admin123`
- Role: admin

### Regular User Account
- Email: `user@ngo.com`
- Password: `user123`
- Role: user

---

## User Flow

### Registration
1. User clicks "Sign Up" on login page
2. Enters name, email, and password
3. Backend validates and creates account
4. Success message shown
5. Auto-switch to login mode

### Login
1. User enters email and password
2. Backend validates credentials
3. JWT token issued
4. Token stored in localStorage
5. User redirected to dashboard
6. All API calls include token in header

### Using the App
1. User accesses protected pages (dashboard, donations, etc.)
2. Frontend checks for valid token
3. Requests include `Authorization: Bearer <token>`
4. Backend validates token before processing
5. Automatic logout on token expiration

### Logout
1. User clicks "Logout" button
2. Token removed from localStorage
3. User info cleared
4. Redirect to home page
5. Protected routes blocked

---

## Session Management

### Token Storage
- JWT token stored in localStorage
- User info (name, email) also stored
- Survives page refreshes
- Cleared on logout

### Token Expiration
- Tokens valid for 24 hours
- Expired tokens rejected by backend
- User must re-login after expiration

### Security Features
- Passwords hashed using Werkzeug security
- JWT signed with server secret key
- CORS enabled for frontend communication
- Token required for all protected endpoints
- Automatic token validation on each request

---

## API Integration

### Making Authenticated Requests
```typescript
import { getAuthHeaders } from "../utils/auth";

// GET request
const response = await fetch("http://127.0.0.1:5000/donations", {
  method: "GET",
  headers: getAuthHeaders(),
});

// POST request
const response = await fetch("http://127.0.0.1:5000/donations", {
  method: "POST",
  headers: getAuthHeaders(),
  body: JSON.stringify(donationData),
});
```

---

## Error Handling

### Common Errors

| Status | Message | Solution |
|--------|---------|----------|
| 400 | Missing required fields | Fill in all form fields |
| 401 | Invalid email or password | Check credentials |
| 401 | Token is missing | Login again |
| 401 | Token has expired | Login again |
| 409 | Email already registered | Use different email |

---

## Development Notes

### To Test Authentication:

1. **Start Backend**
   ```bash
   cd backend
   python app.py
   ```

2. **Start Frontend**
   ```bash
   cd frontend
   npm run dev
   ```

3. **Test Flow**
   - Navigate to http://localhost:5175
   - Click "Get Started" or "Log In"
   - Use demo credentials to login
   - Try adding/verifying donations
   - Click logout to end session

### Backend Security (Production Notes)
- Change `SECRET_KEY` to a strong random value
- Use database instead of in-memory storage
- Add password complexity requirements
- Implement rate limiting
- Add email verification
- Use HTTPS in production
- Store tokens in secure HTTP-only cookies

### Frontend Security (Production Notes)
- Move token to HTTP-only cookie (instead of localStorage)
- Add CSRF protection
- Implement token refresh mechanism
- Add session timeout warnings
- Add 2FA/MFA support
- Validate all user inputs

---

## File Structure

```
backend/
├── app.py                 # Flask app with auth endpoints
└── requirements.txt       # Dependencies including PyJWT

frontend/
├── src/
│   ├── pages/
│   │   └── Login.tsx     # Login/Registration page
│   ├── components/
│   │   ├── Layout.tsx    # Updated with logout button
│   │   └── ProtectedRoute.tsx # Route protection
│   ├── utils/
│   │   └── auth.ts       # Auth utilities
│   ├── routes.tsx        # Updated routes with protection
│   └── App.tsx
```

---

## Next Steps (Optional Enhancements)

- [ ] Add password reset functionality
- [ ] Implement email verification
- [ ] Add 2-factor authentication
- [ ] Create admin panel for user management
- [ ] Add role-based access control (RBAC)
- [ ] Implement donation approval workflow
- [ ] Add audit logs for all actions
- [ ] Create user profile/settings page

---

## Support

For issues or questions:
1. Check browser console for error messages
2. Check backend logs (`python app.py` output)
3. Verify PyJWT is installed: `pip list | grep PyJWT`
4. Test endpoints with Postman/Insomnia
5. Check localStorage for token: `localStorage.getItem('auth_token')`

