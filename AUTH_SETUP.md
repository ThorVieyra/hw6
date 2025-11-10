# 🔐 Authentication & Supabase Setup Guide

This Next.js app now includes complete Supabase authentication integration with login/register flows and environment configuration.

## 📋 Features Added

### 1. **Environment Variables** (`.env.local`)
- `NEXT_PUBLIC_SUPABASE_URL` - Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Public anonymous key for client-side auth
- `NEXT_PUBLIC_API_BASE` - Serverless function endpoint

### 2. **Authentication System**
- **Sign Up** - Create new accounts with email/password validation
- **Sign In** - Login with email and password
- **Sign Out** - Logout functionality via user menu
- **Session Management** - Automatic session detection and user state

### 3. **Auth Pages**
- `/login` - Login form with validation and error handling
- `/register` - Registration form with password confirmation

### 4. **User Menu**
- Displays logged-in user email in header
- Quick access to sign out
- Shows login button for unauthenticated users

### 5. **Dark Mode Improvements**
- Better color contrast for readability
- Enhanced primary colors (#60a5fa - blue)
- Improved accent colors (#8b5cf6 - purple, #ec4899 - pink)
- More visible borders and input fields

## 🚀 How to Use

### Initial Setup

1. **Verify `.env.local`** exists with your Supabase credentials:
   ```bash
   cat .env.local
   ```

2. **Start the dev server**:
   ```bash
   npm run dev
   ```

3. **Visit the app**:
   - Dashboard: `http://localhost:3000`
   - Login: `http://localhost:3000/login`
   - Register: `http://localhost:3000/register`

### Authentication Flow

#### Register New User
1. Go to `/register`
2. Enter email and password (min 6 characters)
3. Confirm password matches
4. Click "Criar Conta"
5. Check email for verification link (if enabled in Supabase)

#### Login
1. Go to `/login`
2. Enter registered email and password
3. Click "Entrar"
4. Redirected to dashboard on success

#### Logout
1. Click user menu in top-right header
2. Select "Sair" to logout
3. Redirected to login page

## 📁 File Structure

```
contexts/
  ├── DataContext.tsx          # Global data state (now with env vars)
  └── AuthContext.tsx          # Auth state management (NEW)

utils/supabase/
  ├── client.ts                # Supabase client initialization (NEW)
  └── auth.ts                  # Auth utility functions (NEW)

components/
  ├── AuthForm.tsx             # Reusable login/register form (NEW)
  └── UserMenu.tsx             # User profile dropdown menu (NEW)

app/
  ├── login/page.tsx           # Login page (NEW)
  ├── register/page.tsx        # Register page (NEW)
  └── layout.tsx               # Updated with AuthProvider & UserMenu

styles/
  └── globals.css              # Improved dark mode colors (UPDATED)
```

## 🔒 Security Best Practices

✅ **Environment Variables**: Sensitive keys stored in `.env.local` (not committed)
✅ **Client-Side Auth**: Using Supabase's secure session management
✅ **Password Validation**: Minimum 6 characters, confirmation check
✅ **Error Handling**: User-friendly error messages via toast notifications
✅ **Auto Logout**: Sessions can expire and are automatically detected

## 🎨 Dark Mode Color Scheme

- **Background**: `#0a0a0a` (near black)
- **Foreground**: `#f5f5f5` (light gray)
- **Primary**: `#60a5fa` (sky blue)
- **Secondary**: `#3b82f6` (blue)
- **Accent**: `#8b5cf6` (purple)
- **Destructive**: `#ef4444` (red)
- **Border**: `#262626` (dark gray)

## 📚 Key Hooks & Functions

### useAuth() Hook
```tsx
import { useAuth } from "@/contexts/AuthContext";

export function MyComponent() {
  const { user, isAuthenticated, isLoading } = useAuth();
  
  if (isLoading) return <div>Loading...</div>;
  if (!isAuthenticated) return <div>Please login</div>;
  
  return <div>Welcome, {user?.email}</div>;
}
```

### Auth Functions
```tsx
import { signIn, signUp, signOut, getCurrentUser } from "@/utils/supabase/auth";

// Sign up
const { data, error } = await signUp("user@example.com", "password");

// Sign in
const { data, error } = await signIn("user@example.com", "password");

// Sign out
const { error } = await signOut();

// Get current user
const user = await getCurrentUser();
```

## 🔄 Protected Routes (Next Steps)

To protect routes that require authentication, you can:

1. **Client-side guard** in page components:
   ```tsx
   const { isAuthenticated } = useAuth();
   if (!isAuthenticated) return <redirect href="/login" />;
   ```

2. **Middleware** (advanced):
   - Create `middleware.ts` in project root
   - Check session before allowing access to routes

## 🐛 Troubleshooting

### "Cannot find module 'autoprefixer'"
- Already fixed! Run `npm install` to ensure all dev dependencies are installed.

### Auth state not updating
- Make sure `AuthProvider` wraps your app in `layout.tsx` ✓
- Check browser console for errors
- Verify `.env.local` variables are set correctly

### Tailwind dark mode not applying
- The `html` element has `className="dark"` in `layout.tsx` ✓
- Colors use CSS variables that switch in `.dark` context

## 📞 Next Steps

1. **Connect to live Supabase** - Update `.env.local` with production credentials when ready
2. **Add protected routes** - Implement middleware for route protection
3. **Email verification** - Enable email confirmations in Supabase
4. **Password reset** - Add forgot password functionality
5. **OAuth providers** - Add Google/GitHub login options

---

**Built with**: Next.js 16 • TypeScript • Supabase • Tailwind CSS
