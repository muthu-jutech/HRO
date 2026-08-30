# HRO Project - Monorepo Structure

## Project Overview
This is a monorepo containing a separated frontend and backend for the HRO (Human Resources Optimization) recruitment platform.

## Directory Structure
```
HRO/
├── frontend/           # React/TanStack Start frontend application
├── backend/            # Express.js backend API server
├── package.json        # Root monorepo configuration
├── .gitignore          # Root gitignore
├── .env.example        # Example environment variables
├── README.md           # This file
├── SEPARATION-GUIDE.md # Guide for frontend/backend separation
└── PROFILE-IMPLEMENTATION-SUMMARY.md # Implementation details
```

## Frontend (`frontend/`)
- **Framework**: React with TanStack Start
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **State Management**: TanStack Query
- **Routing**: TanStack Router
- **UI Components**: Radix UI + custom components

### Frontend Structure
```
frontend/
├── src/
│   ├── components/     # React components (ui/, site/)
│   ├── hooks/          # Custom React hooks
│   ├── lib/            # Utilities (api.ts, auth.ts, supabase.ts)
│   ├── routes/         # Page routes
│   ├── router.tsx      # Router configuration
│   ├── server.ts       # Server configuration
│   ├── start.ts        # Entry point
│   └── styles.css      # Global styles
├── package.json        # Frontend dependencies
├── vite.config.ts      # Vite configuration
├── tsconfig.json       # TypeScript configuration
└── .env.example        # Frontend environment variables
```

## Backend (`backend/`)
- **Framework**: Express.js
- **Database**: Supabase (PostgreSQL)
- **Authentication**: JWT tokens
- **Validation**: Joi

### Backend Structure
```
backend/
├── src/
│   ├── controllers/    # Route handlers (admin, auth, candidate, job, recruiter)
│   ├── middleware/     # Custom middleware (auth.js)
│   ├── models/         # Data models
│   ├── routes/         # API route definitions
│   ├── utils/          # Utility functions
│   └── server.js       # Express server entry point
├── config/             # Configuration files
├── database-schema.sql # Database schema
├── package.json        # Backend dependencies
└── .env.example        # Backend environment variables
```

## Development

### Install Dependencies
```bash
# Install root dependencies (for concurrently)
npm install

# Install frontend dependencies
cd frontend && npm install

# Install backend dependencies  
cd backend && npm install
```

### Run Development Servers
```bash
# Run both frontend and backend concurrently
npm run dev

# Or run individually:
npm run dev:frontend  # Frontend on http://localhost:5173
npm run dev:backend   # Backend on http://localhost:3001
```

### Build for Production
```bash
# Build both frontend and backend
npm run build

# Build individually:
npm run build:frontend
npm run build:backend
```

### Production Deployment
```bash
# Start both services
npm run start

# Start individually:
npm run start:frontend
npm run start:backend
```

## Environment Variables

### Frontend (.env)
```env
VITE_API_BASE_URL=http://localhost:3001/api
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Backend (.env)
```env
PORT=3001
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_service_key
JWT_SECRET=your_jwt_secret
```

## API Communication
- Frontend communicates with backend via REST API using Axios
- Base URL configured in `frontend/src/lib/api.ts`
- Authentication handled via JWT tokens stored in localStorage
- All API requests include Authorization header when token is available

## Key Features
- **User Roles**: Admin, Recruiter, Candidate
- **Job Management**: Post, view, and manage job listings
- **User Profiles**: Complete profile management for all user types
- **Authentication**: Secure login/registration with JWT
- **Database**: Supabase integration for data persistence
- **Responsive Design**: Mobile-friendly UI with Tailwind CSS

## Status
✅ **Frontend and backend are properly separated**
✅ **Monorepo structure with shared scripts**
✅ **Clean directory organization**
✅ **Independent dependency management**
✅ **Production-ready configuration**