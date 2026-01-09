# Meteorite-GQL - Hybrid Authentication Dashboard

A React application with **hybrid authentication** - local login validation + real GraphQL signup and CRUD operations.

## 🚀 Features

- 🔐 **Hybrid Authentication** - Local login validation + GraphQL signup
- 📊 **Protected Dashboard** - Route protection via localStorage
- ⚡ **Full CRUD Operations** - Create, Read, Update, Delete users via GraphQL
- 🎨 **Pitch Black Theme** - Modern dark UI with Roboto Mono font
- 🔌 **Strapi GraphQL** - Direct connection to backend API
- 🎭 **Smooth Animations** - Framer Motion throughout

## 🛠️ Tech Stack

- React 18 + TypeScript + Vite
- React Router DOM (routing + protection)
- Tailwind CSS v4
- Apollo Client v3 + GraphQL
- Framer Motion

## 🎯 Installation

```bash
npm install
npm run dev
```

Open `http://localhost:5173/` (redirects to `/login`)

## 🔑 Demo Credentials

**Login (Local Validation Only)**
- Email: `test@gmail.com`
- Password: `1234567989`

## 📁 Structure

```
src/
├── components/
│   ├── ui/              # shadcn components
│   └── ProtectedRoute.tsx  # Route protection
├── pages/
│   ├── Login.tsx        # Local validation login
│   ├── Signup.tsx       # Real GraphQL signup
│   └── Dashboard.tsx    # Protected CRUD dashboard
├── graphql/
│   ├── client.ts        # Apollo Client config
│   ├── queries.ts       # GET_USERS query
│   └── mutations.ts     # CRUD mutations
└── App.tsx              # Router with protected routes
```

## 🎨 Features

### Hybrid Authentication Flow

1. **Login** (`/login`)
   - Validates credentials **locally only**
   - Hardcoded: `test@gmail.com` / `1234567989`
   - Sets `localStorage.isAuthenticated = "true"`
   - No backend authentication API used
   - Redirects to `/dashboard` on success

2. **Signup** (`/signup`)
   - Creates **real users** via GraphQL `createUserDb` mutation
   - Fields: Name, email, phone, is_active
   - Stores in actual Strapi database
   - Redirects to `/login` after success

3. **Protected Routes**
   - `/dashboard` requires `localStorage.isAuthenticated = "true"`
   - Automatic redirect to `/login` if not authenticated
   - Logout clears localStorage and redirects

### Dashboard CRUD (Protected)
- **Create**: Add new users with Name, email, phone, is_active
- **Read**: View all users from userDbs collection
- **Update**: Edit user details by documentId
- **Delete**: Remove users by documentId
- **Real-time**: Auto-refetch after mutations
- **Logout**: Clear authentication and return to login

## 🔌 GraphQL Endpoint

`http://13.200.172.225:1337/graphql`

### Routes
- `/` - Redirects to `/login`
- `/login` - Local authentication (demo credentials)
- `/signup` - Real GraphQL user creation
- `/dashboard` - Protected CRUD interface (requires login)

### Query
- `userDbs` - Fetch all users with documentId, Name, email, phone, is_active, createdAt

### Mutations
- `createUserDb(Name, email, phone, is_active)` - Create new user (used in signup + dashboard)
- `updateUserDb(documentId, Name, email, phone, is_active)` - Update existing user
- `deleteUserDb(documentId)` - Delete user

## 📝 Schema

Uses Strapi's UserDb schema with fields:
- `documentId` - Unique identifier (not `id`)
- `Name` - User name (capital N)
- `email` - Email address
- `phone` - Phone number (Int type)
- `is_active` - Active status boolean
- `createdAt` - Creation timestamp

**Note**: Does NOT use `id`, `role`, `attributes`, or `data` fields

## ⚠️ Important Notes

**This is a DEMO authentication flow:**
- Login credentials are hardcoded (local validation only)
- localStorage is NOT secure for production
- Backend authentication APIs are intentionally bypassed
- Suitable for demos, prototypes, or restricted backend environments

**Production-Ready Features:**
- All CRUD operations use real GraphQL
- Proper error handling and loading states
- TypeScript type safety throughout
- Responsive design with Tailwind CSS
- Route protection with React Router
- Optimistic UI updates

## ✅ Assignment Requirements

- [x] Hybrid authentication (local login + GraphQL signup)
- [x] Protected dashboard with localStorage
- [x] Fetch from userDbs collection via GraphQL
- [x] Display all user fields in table
- [x] Complete CRUD with documentId
- [x] GraphQL endpoint integration
- [x] React + TypeScript + Apollo Client
- [x] React Router for navigation
- [x] Pitch black theme + Roboto Mono
- [x] Production-ready build
- [x] Graceful error handling
- [x] Login validation (test@gmail.com / 1234567989)
- [x] Signup creates real database entries

## 🐛 Troubleshooting

### Vite Cache Issues
```bash
Remove-Item .vite -Recurse -Force
npm run dev
```

### Apollo Client Version
- Uses v3.8.10 (not v4) for TypeScript compatibility
- v4 has module export issues with Vite

### Phone Field Type
- Backend expects `Int` type
- Converted with `parseInt()` in mutations

---

**Built with React, TypeScript, React Router, and GraphQL**
