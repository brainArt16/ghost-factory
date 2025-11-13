# Authentication System Documentation

## Overview

Ghost Factory includes a simple authentication system for demo purposes. Users must log in to access the factory dashboard and other features. Authentication state is persisted to localStorage for convenience.

## Login Page

**Route**: `/login`

The login page provides a clean, themed interface for user authentication with the following features:

- Email and password input fields
- Form validation (required fields)
- Error messaging for invalid credentials
- Loading state during authentication
- Demo account quick-fill buttons
- Sound effects for success/failure feedback
- Automatic redirect if already authenticated

### Demo Accounts

Three demo accounts are available for testing different user roles:

| Role | Email | Password |
|------|-------|----------|
| Manager | manager@ghostfactory.com | ghost123 |
| Admin | admin@ghostfactory.com | admin123 |
| Operator | operator@ghostfactory.com | operator123 |

**Quick Fill**: Click any demo account button to automatically populate the login form.

## Authentication Context

**Location**: `src/lib/context/AuthContext.tsx`

The AuthContext provides authentication state and methods throughout the application.

### Context API

**State**:
- `user`: Current user object or null
- `isAuthenticated`: Boolean indicating login status
- `isLoading`: Boolean for initial load state

**Methods**:
- `login(email, password)`: Authenticate user (returns Promise<boolean>)
- `logout()`: Clear session and redirect to login

**User Object**:
```typescript
{
  id: string;
  name: string;
  email: string;
  role: string;
  avatar: string;
}
```

### Usage Example

```typescript
import { useAuth } from '@/lib/context/AuthContext';

function MyComponent() {
  const { user, isAuthenticated, login, logout } = useAuth();
  
  if (!isAuthenticated) {
    return <div>Please log in</div>;
  }
  
  return (
    <div>
      <p>Welcome, {user.name}!</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

## Data Persistence

Authentication state is stored in localStorage under the key `ghost-factory-user`:

```typescript
{
  id: string;
  name: string;
  email: string;
  role: string;
  avatar: string;
}
```

**Persistence Behavior**:
- User data saved on successful login
- Data loaded automatically on app initialization
- Data cleared on logout
- Survives page refreshes and browser restarts

## Navigation Integration

### Sidebar Logout

The sidebar includes a logout button that:
- Calls the `logout()` method from AuthContext
- Clears user data from localStorage
- Redirects to `/login` page
- Appears at the bottom of the navigation menu

### Protected Routes

Currently, the application does not enforce route protection. All pages are accessible without authentication. Future enhancements may include:

- Route guards for protected pages
- Automatic redirect to login for unauthenticated users
- Role-based access control

## Security Notes

**⚠️ Important**: This is a demo authentication system for development and testing purposes only.

**Current Limitations**:
- No actual backend authentication
- Passwords stored in plain text in code
- No token-based authentication
- No session expiration
- No password hashing
- No HTTPS requirement

**For Production Use**:
- Implement proper backend authentication (JWT, OAuth, etc.)
- Use secure password hashing (bcrypt, argon2)
- Implement HTTPS/TLS
- Add session expiration and refresh tokens
- Use environment variables for secrets
- Implement rate limiting
- Add CSRF protection
- Use secure cookie storage

## User Flows

### First-Time Login

1. User navigates to application
2. Redirected to `/login` page
3. User enters credentials or clicks demo account
4. On success: redirected to dashboard (`/`)
5. On failure: error message displayed

### Returning User

1. User navigates to application
2. AuthContext loads user from localStorage
3. If valid: user stays on current page
4. If invalid: redirected to `/login`

### Logout

1. User clicks logout button in sidebar
2. `logout()` method called
3. User data cleared from localStorage
4. Redirected to `/login` page
5. Must log in again to access features

## Sound Integration

The login page integrates with the sound system:

- **Success Sound**: Plays on successful login
- **Warning Sound**: Plays on failed login attempt

Sounds respect the global sound settings (enabled/disabled, volume).

## Styling & Design

The login page follows the Ghost Factory design system:

**Colors**:
- Background: Gradient from `#111111` to `#0B0B0C`
- Primary: `#00FFB2` (neon green)
- Error: Red tones for error messages
- Borders: `#00FFB2` with 20% opacity

**Animations**:
- Page entry: Fade + slide up
- Logo: Scale animation with spring physics
- Error messages: Fade + slide down
- Form elements: Border color transitions

**Typography**:
- Headings: Orbitron font (futuristic)
- Body: Inter font (readable)
- Monospace: For passwords in demo accounts

## Future Enhancements

Planned improvements for the authentication system:

- **Backend Integration**: Connect to real authentication API
- **Route Protection**: Middleware for protected routes
- **Role-Based Access**: Different permissions per role
- **Password Reset**: Forgot password functionality
- **Registration**: New user signup
- **Profile Management**: Edit user profile and avatar
- **Session Timeout**: Automatic logout after inactivity
- **Multi-Factor Auth**: 2FA/MFA support
- **Social Login**: OAuth providers (Google, GitHub, etc.)
- **Remember Me**: Persistent login option

## Technical Implementation

### Provider Setup

The AuthProvider wraps the entire application in `src/app/layout.tsx`:

```typescript
<AuthProvider>
  <SoundProvider>
    <FactoryProvider>
      <SimulationProvider>
        {children}
      </SimulationProvider>
    </FactoryProvider>
  </SoundProvider>
</AuthProvider>
```

### Login Flow

1. User submits form
2. `handleSubmit` prevents default
3. `login()` method called with credentials
4. Simulated 500ms delay (mimics API call)
5. Credentials matched against demo users
6. On success: user data saved, sound played, redirect
7. On failure: error message shown, warning sound played

### Logout Flow

1. User clicks logout button
2. `logout()` method called
3. User state set to null
4. localStorage cleared
5. Router pushes to `/login`

## Testing

To test the authentication system:

1. Start the development server: `pnpm dev`
2. Navigate to `http://localhost:3000`
3. Should redirect to `/login`
4. Try invalid credentials (should show error)
5. Try valid demo account (should redirect to dashboard)
6. Click logout (should return to login)
7. Refresh page (should stay logged in)
8. Clear localStorage (should require login again)

## Troubleshooting

**Issue**: Stuck on login page after successful login
- **Solution**: Check browser console for errors, verify router is working

**Issue**: User data not persisting
- **Solution**: Check localStorage is enabled, verify data is being saved

**Issue**: Redirect loop between login and dashboard
- **Solution**: Check authentication logic, verify isAuthenticated state

**Issue**: Sound effects not playing
- **Solution**: Verify sound is enabled in settings, check browser audio permissions
