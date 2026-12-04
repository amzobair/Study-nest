# 📚 StudyNest — Study Planner SPA

A React single page application where students sign up, log in and plan their study tasks.
Built with **React + Vite + Tailwind CSS + Firebase Authentication**.

## Features

- **Firebase Authentication**
  - Email/password sign up (saves the user's name with `updateProfile`)
  - Email/password log in
  - Google sign-in (popup)
  - Forgot password (reset email)
  - Log out
  - Auth state kept in a React Context (`onAuthStateChanged`)
- **Private routes** — Dashboard and Profile redirect to Login when signed out,
  and send you back to the page you wanted after logging in
- **Controlled forms** — every input's value lives in React state
- **Form validation**
  - Register: name length, email format, strong password (6+ chars, upper, lower, number),
    confirm password match, accept terms
  - Login: required fields + email format
  - Add task: title, subject, due date (not in the past), hours (0–24)
  - Profile: name, photo URL format
  - Friendly messages for Firebase error codes
- **Dashboard** — add / complete / delete tasks, search, filter by subject and status,
  progress bar and stats. Tasks are saved per user (by Firebase `uid`) in localStorage.

## Tech

React 19 · Vite · Tailwind CSS v4 · React Router · Firebase Auth

## Run it locally

```bash
npm install
cp .env.example .env   # then fill in your Firebase web app keys
npm run dev
```

### Firebase setup

1. Create a project at <https://console.firebase.google.com>
2. Add a **Web app** and copy its config values into `.env`
3. **Authentication → Sign-in method**: enable **Email/Password** and **Google**
4. **Authentication → Settings → Authorized domains**: add your deploy domain (localhost is already there)

## Project structure

```
src/
  firebase/firebase.config.js   Firebase init (keys from .env)
  context/                      AuthContext, AuthProvider, useAuth hook
  routes/Router.jsx             createBrowserRouter routes
  components/                   Navbar, PrivateRoute, GuestRoute, FormField, TaskForm, TaskItem...
  pages/                        Home, Login, Register, Dashboard, Profile, NotFound
  utils/validate.js             Validation rules + Firebase error messages
```
