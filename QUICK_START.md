# 🚀 Quick Start Reference

## Commands
```bash
npm run dev       # Start dev server
npm run build     # Build for production
npm start         # Start production server
```

## URLs
| Page | URL | Purpose |
|------|-----|---------|
| Dashboard | http://localhost:3000 | Main view |
| Login | http://localhost:3000/login | Sign in |
| Register | http://localhost:3000/register | Create account |
| Finances | http://localhost:3000/financas | Expenses/income |
| Tasks | http://localhost:3000/tarefas | Task management |

## Environment Setup
```bash
# Create .env.local in project root
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
NEXT_PUBLIC_API_BASE=your-api-url-here
```

## Key Files
- `app/layout.tsx` - Main layout with providers
- `contexts/AuthContext.tsx` - Auth state
- `contexts/DataContext.tsx` - Data state
- `utils/supabase/auth.ts` - Auth functions
- `styles/globals.css` - Dark mode colors
- `.env.local` - Environment variables (don't commit!)

## Core Hooks
```tsx
// Auth
import { useAuth } from "@/contexts/AuthContext";
const { user, isAuthenticated, isLoading } = useAuth();

// Data
import { useData } from "@/contexts/DataContext";
const { transactions, tasks, addTransaction } = useData();
```

## Authentication Flow
1. **Register** → `/register` → Email + Password → Account created
2. **Login** → `/login` → Email + Password → Session established
3. **Access** → User menu appears in header
4. **Logout** → Click user menu → "Sair" → Redirected to login

## Styling
- **Dark mode**: Always on (`html` has `className="dark"`)
- **Colors**: See `styles/globals.css` (`.dark` section)
- **Framework**: Tailwind CSS with Radix UI components
- **Icons**: Lucide React

## Useful Dev Notes
```bash
# Clear Next.js cache if needed
rm -r .next

# Reinstall dependencies
rm -r node_modules package-lock.json && npm install

# Check Tailwind compilation
# Look for warnings in terminal when starting dev server
```

## Structure
```
app/                 # Pages (App Router)
├── layout.tsx      # Root layout + providers
├── page.tsx        # Dashboard (/)
├── login/          # Login page
├── register/       # Register page
├── financas/       # Finances page
└── tarefas/        # Tasks page

components/         # Reusable components
├── ui/             # Base UI components (Radix + Tailwind)
├── AuthForm.tsx    # Login/register form
└── UserMenu.tsx    # User dropdown

contexts/           # React contexts
├── AuthContext.tsx # Authentication state
└── DataContext.tsx # Global data state

utils/supabase/     # Supabase integration
├── client.ts       # Supabase client
└── auth.ts         # Auth functions

styles/             # Global styles
└── globals.css     # CSS + dark mode variables
```

## Common Issues & Fixes

| Issue | Fix |
|-------|-----|
| `Cannot find module` | Run `npm install` |
| Dark mode not showing | Clear cache, restart dev |
| Auth not working | Check `.env.local` is set |
| Compilation slow | Clear `.next` folder |
| Page 404 | Check route exists in `app/` |

## Documentation
- 📖 **README_PT.md** - Full project docs (Portuguese)
- 🔐 **AUTH_SETUP.md** - Authentication guide
- 📚 **GUIDE.md** - Code structure explanation
- 📝 **SUMMARY.md** - Detailed implementation summary

## Color Reference
```
Background: #0a0a0a
Foreground: #f5f5f5
Primary:    #60a5fa (blue)
Accent:     #8b5cf6 (purple)
Border:     #262626 (dark)
Red:        #ef4444 (error)
```

---

**Need help?** Check the README_PT.md or AUTH_SETUP.md files!
