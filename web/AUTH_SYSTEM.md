# Ghost Factory Authentication System

## Overview

The Ghost Factory Simulator includes a simple authentication system with login/logout functionality and protected routes.

## Features

### User Authentication
- Login page with email/password
- Demo accounts for testing
- User session persistence (localStorage)
- Protected routes requiring authentication
- User profile display in navbar
- Logout functionality

### Demo Accounts

Three demo accounts are available for testing:

1. **Factory Manager**
   - Email: `manager@ghostfactory.com`
   - Password: `ghost123`
   - Role: Manager

2. **System Admin**
   - Email: `admin@ghostfactory.com`
   - Password: `admin123`
   - Role: Admin

3. **Operator**
   - Email: `operator@ghostfactory.com`
   - Password: `operator123`
   - Role: Operator

## Usage

### Login Flow

1. Navigate to `/login`
2. Enter credentials or click a demo account to auto-fill
3. Click "Sign In"
4. Redirected to dashboard on success

### Logout Flow

1. Click user avatar in navbar
2. Click "Logout" in dropdown menu
3. Redirected to login page

### Protected Routes

All main application routes are protected and require authentication:
- `/` (Dashboard)
- `/ai-lab`
- `/simulation-room`
- `/analytics`
- `/settings`

Public routes:
- `/login`
- `/logout`

## Implementation

### AuthContext

The `AuthContext` provides authentication state and methods:

```typescript
const {
  user,              // Current user object or null
  isAuthenticated,   // Boolean authentication status
  isLoading,         // Loading state during initialization
  login,             // Login function (email, password)
  logout,            // Logout function
} = useAuth();
```

### ProtectedRoute Component

Wraps protected pages to ensure authentication:

```typescript
<ProtectedRoute>
  <YourProtectedContent />
</ProtectedRoute>
```

### User Object

```typescript
interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar: string;  // Initials for avatar display
}
```

## Security Notes

⚠️ **Important**: This is a demo authentication system for a client-side simulation app.

- Passwords are stored in plain text in the code (demo only)
- No backend API or database
- Session stored in localStorage (not secure for production)
- No password hashing or encryption
- No token-based authentication

**For production use**, implement:
- Backend API with secure authentication
- Password hashing (bcrypt, argon2)
- JWT or session-based tokens
- HTTPS only
- CSRF protection
- Rate limiting
- Password reset functionality
- Email verification

## Customization

### Adding New Users

Edit `DEMO_USERS` array in `web/src/lib/context/AuthContext.tsx`:

```typescript
const DEMO_USERS = [
  {
    id: '4',
    name: 'Your Name',
    email: 'your@email.com',
    password: 'yourpassword',
    role: 'Your Role',
    avatar: 'YN',
  },
];
```

### Changing Session Persistence

Modify the localStorage key in `AuthContext.tsx`:

```typescript
localStorage.getItem('ghost-factory-user');
localStorage.setItem('ghost-factory-user', JSON.stringify(userData));
```

## UI Components

### Login Page
- Full-screen centered form
- Email and password inputs
- Error message display
- Demo account quick-fill buttons
- Animated ghost logo

### Navbar User Menu
- User avatar with initials
- Dropdown menu with:
  - User name, email, role
  - Settings link
  - Logout button
- Click-outside to close

### Loading State
- Animated ghost spinner
- Shown during auth check
- Prevents flash of unauthenticated content

## Future Enhancements

- [ ] Remember me functionality
- [ ] Password strength indicator
- [ ] Multi-factor authentication
- [ ] Role-based access control (RBAC)
- [ ] User profile editing
- [ ] Session timeout
- [ ] Activity logging
- [ ] OAuth integration (Google, GitHub)
