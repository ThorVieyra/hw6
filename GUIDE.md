# Understanding this project — complete guide for beginners

This guide explains every important part of the converted Next.js App Router application in this folder:

Root: `controle-de-gastos-e-tarefas-nextjs`

Contents
- Quick start (run the app locally)
- Project structure (what each folder and file does)
- App Router basics (how pages and layout work)
- Key files explained line-by-line (high-level, with pointers to read)
- DataContext (detailed explanation of state, API calls, and how to extend it)
- UI components (how the tiny component library is organized)
- Styling and Tailwind (what is needed to get the UI styling working)
- Adding authentication later (high-level plan for login/register with Supabase)
- Debugging and common errors
- Next steps and learning resources

---

## Quick start

1. Open a terminal and cd into this folder:

```powershell
cd c:\Users\thorv\Documents\GitHub\controle-de-gastos-e-tarefas\controle-de-gastos-e-tarefas-nextjs
```

2. Install dependencies:

```powershell
npm install
```

3. Start the dev server:

```powershell
npm run dev
```

Open http://localhost:3000 in your browser.

Note: styling requires Tailwind CSS configuration. The pages will still render but look unstyled until Tailwind is set up.

---

## Project structure (what's important)

- `app/` — Next.js App Router directory. Files here are treated as routes.
  - `layout.tsx` — top-level layout (common header/footer). Wraps every page.
  - `page.tsx` — the dashboard page mapped to `/`.
  - `financas/page.tsx` — finances page mapped to `/financas`.
  - `tarefas/page.tsx` — tasks page mapped to `/tarefas`.
- `components/ui/` — small UI building blocks (Button, Input, Card, etc.). These are shared components used by pages.
- `contexts/DataContext.tsx` — central place for app data (transactions and tasks). Exposes functions like `fetchTransactions`, `addTask`, etc.
- `styles/globals.css` — global styles and theme variables (copied from the original project). It contains Tailwind directives and tokens.
- `package.json`, `next.config.js`, `tsconfig.json` — project configuration and scripts.

---

## App Router basics (how routing works)

In the Next.js App Router, files under `app/` map to routes automatically:

- `app/page.tsx`  -> `/`
- `app/financas/page.tsx` -> `/financas`
- `app/tarefas/page.tsx` -> `/tarefas`

`app/layout.tsx` wraps all pages. Put things here you want on every page (navigation, header, footer, providers).

Important details:
- Files that use `"use client"` run on the browser (client components). Server components are the default in Next.js App Router.
- We used `"use client"` in pages and components that need browser APIs or React state.

---

## Key files explained (high-level)

### `app/layout.tsx`
- Wraps the whole app in `<DataProvider>` so any component can access the app data via `useData()`.
- Renders the header navigation. It uses `usePathname()` to highlight the active page.

Tips for beginners:
- If you want to add a top-level menu item, add an item to the `navItems` array.

### `app/page.tsx` (Dashboard)
- Uses `useData()` to read `transactions` and `tasks`.
- Calls `refreshAll()` in an effect to load data when the page mounts.
- Calculates simple metrics (total income, total expenses, active/finished tasks) and renders charts.

### `app/financas/page.tsx` (Finances)
- Renders a form to add transactions and a list of transactions.
- Uses functions from the context: `fetchTransactions`, `addTransaction`, `deleteTransaction`.

### `app/tarefas/page.tsx` (Tasks)
- Renders a task form and a day schedule.
- Uses `addTask`, `updateTask`, and `deleteTask` from the context.

---

## DataContext in detail (the central piece)

File: `contexts/DataContext.tsx`

Purpose:
- Keep the client-side copy of server data so pages/components don't repeat API logic.
- Provide simple functions for the UI to call (e.g. `addTask`) that handle network calls + error/toast handling.

Key concepts for beginners:

- React Context: a way to share data/functions across the tree without passing props through every component.
  - `createContext()` creates the context object.
  - `DataProvider` is a React component that holds state and passes it down via `<DataContext.Provider value={...}>`.
  - `useData()` is a small helper that reads the context and throws a helpful error if used outside the provider.

- State: we store `transactions`, `tasks`, and `isLoading` in `useState` hooks.

- Data fetching functions:
  - `fetchTransactions` and `fetchTasks` call the server endpoints and `setTransactions`/`setTasks`.
  - `refreshAll` loads both datasets (used by the dashboard).

- Mutation helpers:
  - `addTransaction`, `deleteTransaction`, `addTask`, `updateTask`, `deleteTask`.
  - They call the server, show a toast, then refresh the relevant data.

Where to change the API endpoint and token:
- Right now `API_BASE` and `AUTH_HEADER` are hard-coded near the top. For a real app, move them to env vars:

  - Create `.env.local` at project root:

    ```text
    NEXT_PUBLIC_API_BASE=https://YOUR_API_BASE
    NEXT_PUBLIC_API_KEY=your-anon-key
    ```

  - Read them in code as `process.env.NEXT_PUBLIC_API_BASE`.

---

## UI components — how they are organized

- `components/ui/` contains small, focused components similar to a design system:
  - `button.tsx`, `input.tsx`, `card.tsx`, etc.
  - `utils.ts` provides `cn()` which is a tiny helper that merges Tailwind classes safely.

Why this is useful for beginners:
- Re-using small components keeps pages clean — pages focus on layout and data, not styling.
- You can edit the look/behavior of a component (e.g., Button) and it updates across the app.

---

## Styling and Tailwind

This project uses Tailwind CSS classes already in components and `styles/globals.css` (design tokens are defined there). However, Tailwind itself is not set up in the new folder. To restore full styling:

1. install Tailwind and its dependencies:

```powershell
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

2. Configure `tailwind.config.cjs` to include the `app` and `components` folders and use the `globals.css` file.

3. Import `globals.css` in `app/layout.tsx` (already done) and restart the dev server.

I can add these files and run the install if you want — say "Add Tailwind + run".

---

## Adding authentication (Login/Register) — plan for later

Goal: add login/register so each user's data is private.

Simple plan (Supabase example since you already use Supabase):

1. Create a Supabase project and enable Auth (email/password provider).
2. Move the current serverless functions or API to be scoped by user (so queries filter by user id).
3. Add an `auth` provider (e.g. Supabase client) and wrap `DataProvider` so it reads the current user.
4. Update `DataProvider` API calls to pass user identity or accept a server-side session token.
5. Add UI pages (`/login`, `/register`) and protect routes using middleware or client checks.

If you want, I can scaffold `auth` pages and minimal Supabase wiring next.

---

## Debugging & common fixes

- "Cannot find module ..." in editor: run `npm install` to fetch packages. TypeScript will complain until dependencies are present.
- Styling looks broken: you don't have Tailwind configured. See the Styling section.
- Backend errors when fetching: check `API_BASE` and `AUTH_HEADER` — if the server rejects the token, requests will fail.

Quick checks to run in terminal:

```powershell
# install packages
npm install
# start dev server
npm run dev
# watch the terminal for errors; open http://localhost:3000 when ready
```

---

## Next steps I can help with (pick one)

- Install dependencies and run the dev server locally (I can do this for you here if you give the go-ahead).
- Add Tailwind config and enable full styling.
- Scaffold login/register with Supabase and protect routes.
- Copy remaining `components/ui/` files from the original repository to make the UI complete.

---

If any part is unclear, tell me which file or concept you want me to expand (e.g. explain `useCallback`, `useEffect`, or how `fetch` works) and I'll add a focused sub-section or code comments.

Happy learning — we'll take this step-by-step.
