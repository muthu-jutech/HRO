# HRO Project Complete Code Analysis & Merge Guide

## Project Overview
This is a comprehensive HR/Recruitment platform called "TalentGrid" built with React, TypeScript, TanStack Router, PostgreSQL, and a custom Dark Magenta/Neon Pink theme. The platform serves as a multi-sided marketplace connecting candidates, employers/recruiters, and freelance recruiters.

## Tech Stack & Architecture

### Core Technologies
- **Frontend Framework**: React 19.2.0 with TypeScript 5.8.3
- **Routing**: TanStack Router 1.168.25 with TanStack Start 1.167.50
- **Data Fetching**: TanStack React Query 5.83.0
- **Styling**: Tailwind CSS 4.2.1 with custom Dark Magenta theme
- **Database**: PostgreSQL 8.23.0 with direct connection (no ORM)
- **UI Components**: Radix UI primitives with shadcn/ui components
- **Build Tool**: Vite 8.0.16 with Nitro for SSR
- **Forms**: React Hook Form 7.71.2 with Zod validation
- **Icons**: Lucide React 0.575.0

### Project Structure
```
HRO/
├── src/
│   ├── components/
│   │   ├── site/          # Public layout components
│   │   └── ui/            # Reusable UI components (40+ components)
│   ├── hooks/             # Custom React hooks
│   ├── lib/               # Core utilities and database helpers
│   ├── routes/            # All page routes (18 routes)
│   ├── router.tsx         # Router configuration
│   ├── server.ts          # SSR entry point
│   ├── start.ts           # TanStack Start configuration
│   └── styles.css         # Global styles and theme
├── package.json           # Dependencies and scripts
├── tsconfig.json          # TypeScript configuration
├── vite.config.ts         # Vite build configuration
└── database-schema-extension.sql  # Database schema
```

## Database Schema & Structure

### Core Tables
1. **users** - Authentication base table
   - id (UUID, primary key)
   - email (TEXT, unique)
   - password (TEXT, hashed)
   - user_role (TEXT: 'candidate', 'recruiter', 'admin')
   - full_name (TEXT)
   - created_at (TIMESTAMP)

2. **candidates** - Extended candidate profiles
   - id (UUID, references users.id)
   - Basic: full_name, email, phone, city, profile_photo, date_of_birth, gender
   - Professional: professional_title, current_job_title, current_company, total_experience
   - Financial: current_salary, expected_salary
   - Preferences: preferred_job_location, job_type, work_mode, notice_period
   - Content: about_me, skills (TEXT[]), resume_url
   - JSONB Fields: education, work_experience, certifications, projects, career_preferences, social_links
   - Metrics: profile_completion (INTEGER), views (INTEGER)
   - Timestamps: created_at, updated_at

3. **recruiters** - Extended recruiter profiles
   - id (UUID, references users.id)
   - Basic: company_name, full_name, email, phone, location, profile_photo
   - Professional: job_title, recruiter_type, recruitment_experience, specialization
   - Arrays: industries (TEXT[]), hiring_locations (TEXT[])
   - Company: company_logo, company_website, company_industry, company_size, company_location, company_description
   - Content: about_recruiter
   - JSONB Fields: hiring_preferences, professional_links
   - Status: status (TEXT), verification_status (TEXT)
   - Metrics: profile_completion (INTEGER)
   - Timestamps: created_at, updated_at

4. **jobs** - Job postings
   - id (UUID, primary key)
   - title, type, location, description, skills (TEXT[]), experience_required, salary
   - recruiter_id (UUID, references users.id)
   - status (TEXT: 'active', 'draft')
   - Timestamps: created_at, updated_at

5. **applications** - Job applications
   - id (UUID, primary key)
   - job_id (UUID, references jobs.id)
   - candidate_id (UUID, references users.id)
   - status (TEXT)
   - created_at (TIMESTAMP)

### Database Functions
- `calculate_candidate_profile_completion(candidate_id UUID)` - Returns INTEGER (0-100)
- `calculate_recruiter_profile_completion(recruiter_id UUID)` - Returns INTEGER (0-100)
- `update_updated_at_column()` - Trigger function for automatic timestamp updates

### Security
- Row Level Security (RLS) enabled on candidates and recruiters tables
- Candidates can view/edit own profile only
- Recruiters can view/edit own profile; can view candidate profiles if approved
- Admins have full access to all profiles and can change verification status

## Core Library Files

### src/lib/db.ts
PostgreSQL connection pool and database initialization:
- Connection pool configuration from environment variables
- Automatic table creation on startup
- Helper functions: `query()`, `getRow()`, `getRows()`
- Creates all required tables with proper indexes

### src/lib/auth.ts
Authentication functions:
- `loginUser(email, password)` - SHA256 password hashing
- `registerCandidate(email, password, fullName, phone)` - Creates user + candidate profile
- `registerEmployer(email, password, companyName)` - Creates user + recruiter profile
- `logoutUser()` - Client-side logout
- `getCurrentUser(userId)` - Session management helper

### src/lib/db-helpers.ts
Database CRUD operations:
- **Candidate**: `getCandidateById()`, `updateCandidate()`, `getCandidates()`, `getCandidatesCount()`
- **Recruiter**: `getRecruiterById()`, `updateRecruiter()`, `getRecruiters()`, `getRecruitersCount()`
- **Jobs**: `getJobs()`, `getJobById()`, `createJob()`, `updateJob()`, `deleteJob()`, `getJobsByRecruiter()`
- **Profile Completion**: `calculateCandidateProfileCompletion()`, `calculateRecruiterProfileCompletion()`

### src/lib/utils.ts
Utility functions:
- `cn()` - Tailwind CSS class merger using clsx and tailwind-merge

### src/lib/error-capture.ts
Error handling for SSR:
- Captures global errors for server-side rendering recovery
- `consumeLastCapturedError()` - Retrieves last captured error

### src/lib/error-page.ts
Fallback error page:
- `renderErrorPage()` - Returns HTML error page for SSR failures

### src/lib/lovable-error-reporting.ts
Error reporting integration:
- `reportLovableError()` - Reports errors to Lovable platform

### src/lib/test-db.ts
Database connection testing:
- Tests PostgreSQL connection and reports table status

## UI Components

### Site Components (src/components/site/)
1. **AdminLayout.tsx** - Admin dashboard layout with sidebar navigation
   - Navigation: Operations Dashboard, Database Management, Advertisement Center, Bulk Mail System
   - System status indicator
   - Responsive sidebar with active state highlighting

2. **PublicHeader.tsx** - Public site header
   - Logo and branding
   - Navigation links (Browse Jobs, Login)
   - Authentication buttons (Login, Get Started)
   - PublicFooter component included

### UI Components (src/components/ui/) - 40+ Components
Complete shadcn/ui component library with custom Dark Magenta theme:
- **Form Components**: accordion, alert-dialog, alert, badge, button, calendar, checkbox, collapsible, command, context-menu, dialog, drawer, dropdown-menu, form, input, input-otp, label, select, separator, slider, switch, textarea, toggle, toggle-group
- **Navigation**: breadcrumb, menubar, navigation-menu, pagination, tabs
- **Data Display**: avatar, card, chart, progress, resizable, scroll-area, sidebar, skeleton, table, tooltip
- **Feedback**: popover, sheet, sonner (toasts)
- **Layout**: aspect-ratio, carousel

## Routes & Pages

### Public Routes
1. **/** (index.tsx) - Landing page
   - Hero section with search interface
   - Split CTA panels for candidates and employers
   - Advertisement placeholder
   - Public header and footer

2. **/login** (login.tsx) - Authentication page
   - Email/password login with role selection (candidate/recruiter/admin)
   - Password visibility toggle
   - Role-based navigation after login
   - Recruiter approval status check

3. **/jobs** (jobs.tsx) - Job browsing page
   - Filter controls (search, job type, location)
   - Job cards with company, location, skills, salary
   - "Apply" functionality (redirects to login)
   - Responsive grid layout

4. **/search** (search.tsx) - Talent search page
   - Advanced candidate search with filters
   - Results table with masked contact information
   - "Unlock" and "Download CV" functionality
   - View counter display

### Registration Routes
5. **/register/candidate** (register.candidate.tsx) - Candidate registration
   - Skills selection from predefined pool
   - Experience level selection
   - Resume upload with drag-and-drop
   - Location and contact information
   - Password creation

6. **/register/employer** (register.employer.tsx) - Employer/recruiter registration
   - Company name and contact details
   - Account type selection (Corporate Employer/Freelance Recruiter)
   - Redirects to waiting approval page

7. **/waiting-approval** (waiting-approval.tsx) - Approval status page
   - Displays pending approval status
   - Logout functionality
   - Clean, centered layout

### Candidate Routes
8. **/candidate** (candidate.tsx) - Candidate dashboard
   - Profile overview with completion percentage
   - Job recommendations with match scores
   - Application tracking
   - Quick actions (search jobs, update profile)
   - Statistics and metrics display
   - Tab-based navigation (Overview, Jobs, Applications, Settings)

9. **/candidate/profile** (candidate.profile.tsx) - Comprehensive candidate profile
   - **Tabs**: Overview, Personal, Professional, Skills, Experience, Education, Resume, Certifications, Projects, Career
   - **Profile Completion**: Visual progress bar with percentage calculation
   - **Editable Sections**: Each section has Edit/Save/Cancel functionality
   - **Skills Management**: Add/edit/delete skills with tag interface
   - **Experience**: Multiple work entries with company, role, dates, responsibilities
   - **Education**: Multiple education entries with degree, institution, dates
   - **Certifications**: Add certifications with issuing organization and links
   - **Projects**: Add projects with descriptions, technologies, and links
   - **Career Preferences**: Job preferences, location, salary, work mode
   - **Social Links**: LinkedIn, GitHub, Portfolio, Website
   - **Resume**: View, download, replace functionality
   - **Responsive Design**: Mobile-first responsive layout

### Recruiter Routes
10. **/recruiter** (recruiter.tsx) - Recruiter dashboard
    - Company profile overview
    - Posted jobs management
    - Talent search integration
    - Candidate management
    - Statistics and analytics
    - Modal-based job posting and candidate viewing
    - Tab-based navigation with advanced features

11. **/recruiter/profile** (recruiter.profile.tsx) - Comprehensive recruiter profile
    - **Tabs**: Overview, Personal, Professional, Company, Hiring, Verification, Links
    - **Profile Completion**: Visual progress bar
    - **Verification Status**: Display with badges (pending/verified/rejected)
    - **Personal Info**: Full name, email, phone, location, job title
    - **Professional Details**: Recruiter type, experience, specialization
    - **Company Information**: Complete company details with logo, website, industry, size
    - **Hiring Preferences**: Job categories, required skills, experience levels, locations
    - **Professional Links**: LinkedIn, company website, other links
    - **Industries & Locations**: Array-based management with add/remove
    - **About Recruiter**: Editable professional summary
    - **Responsive Design**: Mobile-first responsive layout

12. **/recruiter/post-job** (recruiter.post-job.tsx) - Job creation page
    - Job title, type, location
    - Rich text description with formatting toolbar
    - Skills and experience requirements
    - Salary range (optional)
    - Draft/Publish functionality
    - Form validation

### Admin Routes
13. **/admin** (admin.tsx) - Admin operations dashboard
    - **Analytics Cards**: Candidates enrolled, approved employers, total requests, declined applications
    - **Recruiter Verification**: List of pending recruiter applications
    - **Approval Actions**: View, Edit, Approve, Decline recruiters
    - **Status Management**: Change recruiter status with decline messages
    - **Search & Filter**: Search by company name, contact name, email; filter by status
    - **Modal Views**: Detailed recruiter information display
    - **Real-time Updates**: Live count updates and status changes

14. **/admin/database** (admin.database.tsx) - Database management
    - Master records view (candidates + recruiters)
    - Table with name, role, phone, email, views
    - Add new record functionality
    - Export to Excel capability
    - Edit and delete actions

15. **/admin/ads** (admin.ads.tsx) - Advertisement management
    - Campaign creation form
    - Target placement zones (Header, Footer, Sidebar)
    - Creative asset upload
    - Campaign scheduling (activation/expiration dates)
    - Active campaigns list with status

16. **/admin/mailer** (admin.mailer.tsx) - Bulk email system
    - Audience segment selection (all candidates, filtered, all recruiters)
    - Message composition with variable insertion
    - Rich text editor with formatting toolbar
    - Test email functionality
    - Production dispatch with safety warnings

## Server & Configuration

### src/server.ts
SSR entry point with error handling:
- Imports TanStack Start server entry
- Normalizes catastrophic SSR responses
- Renders error page for 500 errors
- Global error capture integration

### src/start.ts
TanStack Start configuration:
- Error middleware for request handling
- Custom error page rendering
- Integration with router context

### src/router.tsx
Router configuration:
- TanStack Router setup with route tree
- QueryClient integration
- Scroll restoration enabled
- Default preload stale time configuration

### Configuration Files

#### package.json
Key dependencies:
- React ecosystem: React 19.2.0, React DOM 19.2.0
- TanStack: Router 1.168.25, React Query 5.83.0, React Start 1.167.50
- UI: Radix UI components, shadcn/ui, Tailwind CSS 4.2.1
- Database: PostgreSQL (pg) 8.23.0
- Forms: React Hook Form 7.71.2, Zod 3.24.2
- Utilities: date-fns, clsx, tailwind-merge, lucide-react

Scripts:
- `dev` - Development server
- `build` - Production build
- `build:dev` - Development build
- `preview` - Preview production build
- `lint` - ESLint
- `format` - Prettier

#### tsconfig.json
TypeScript configuration:
- Target: ES2022
- JSX: react-jsx
- Module: ESNext with Bundler resolution
- Strict mode enabled
- Path alias: `@/*` maps to `./src/*`

#### vite.config.ts
Vite configuration:
- TanStack Start integration
- Custom server entry point (src/server.ts)
- Development server on port 8080
- Strict port enforcement

## Styling & Theming

### src/styles.css
Custom Dark Magenta/Neon Pink theme:
- **Color Scheme**: Dark background (oklch(0.13 0.03 310)) with neon pink accents (oklch(0.72 0.27 330))
- **Typography**: DM Sans (body), Space Grotesk (display), JetBrains Mono (code)
- **Radius**: Custom radius system (0.625rem base)
- **CSS Variables**: Complete design system with OKLCH color format
- **Background Effects**: Radial gradient overlays for depth
- **Component Styling**: Custom glow-card effect, glassmorphism
- **Responsive**: Mobile-first responsive design

### Theme Features
- Dark-first design with consistent dark mode
- High contrast neon pink accents for primary actions
- Subtle gradient backgrounds for visual depth
- Glassmorphism effects with backdrop blur
- Custom border and input styling
- Chart color palette for data visualization

## Custom Hooks

### src/hooks/use-mobile.tsx
Responsive design hook:
- Detects mobile viewport (breakpoint: 768px)
- Returns boolean for mobile detection
- Event listener for window resize

## Key Functionality Patterns

### Authentication Flow
1. User registers (candidate or employer)
2. System creates user record in `users` table
3. System creates corresponding profile record (candidates or recruiters)
4. Email/password stored with SHA256 hashing
5. User role assigned (candidate/recruiter/admin)
6. Session stored in localStorage
7. Role-based routing after login

### Profile Management
1. Profile data stored in JSONB fields for complex structures
2. Profile completion calculated automatically
3. Edit mode with inline forms
4. Save/Cancel functionality
5. Real-time validation
6. Optimistic UI updates

### Data Fetching
1. Direct PostgreSQL queries via connection pool
2. Helper functions for common operations
3. Error handling with user-friendly messages
4. Loading states for better UX
5. Cached data where appropriate

### Admin Operations
1. Real-time dashboard statistics
2. Recruiter approval workflow
3. Database management interface
4. Bulk email capabilities
5. Advertisement management
6. Status tracking and reporting

## Integration Points

### Navigation Structure
- Public: Home, Jobs, Login, Register (Candidate/Employer)
- Candidate: Dashboard, Profile
- Recruiter: Dashboard, Profile, Post Job
- Admin: Dashboard, Database, Ads, Mailer

### Data Flow
1. Registration → Authentication → Role-based Dashboard
2. Profile completion → Enhanced visibility
3. Job posting → Candidate applications
4. Recruiter approval → Full platform access
5. Admin verification → Status updates

### State Management
- React hooks for local component state
- localStorage for session persistence
- Direct database queries for data operations
- No global state management library

## Build & Deployment

### Development
- Run `npm run dev` for development server
- Server runs on http://localhost:8080
- Hot module replacement enabled
- Error boundaries and debugging

### Production
- Run `npm run build` for production build
- Nitro for SSR deployment
- Cloudflare Workers support (default)
- Optimized bundle size

### Environment Variables
Required in `.env`:
- `PG_HOST` - PostgreSQL host
- `PG_PORT` - PostgreSQL port (default: 5432)
- `PG_USER` - PostgreSQL username
- `PG_PASSWORD` - PostgreSQL password
- `PG_DATABASE` - Database name (default: hro_db)

## Security Considerations

### Authentication
- SHA256 password hashing
- Role-based access control
- Session management via localStorage
- Protected routes based on user role

### Database Security
- Row Level Security (RLS) policies
- User-specific data access
- Admin override capabilities
- SQL injection prevention via parameterized queries

### Input Validation
- React Hook Form with Zod schemas
- Client-side validation
- Server-side validation
- XSS prevention

## Merge Guidelines for Integration

### When Merging This Project:

#### DO NOT MERGE if Target Project Already Has:
1. **Authentication System** - If target has existing auth, keep target's auth
2. **Database Schema** - If target has existing database, adapt schema instead of replacing
3. **UI Component Library** - If target has shadcn/ui, merge selectively
4. **Routing System** - If target has different router, adapt routes to target's system
5. **Styling/Theme** - If target has existing theme, adapt styling to match

#### SAFE TO MERGE (Unique Features):
1. **Business Logic** - Candidate/recruiter profile management, job posting, admin operations
2. **Database Helpers** - Profile completion calculations, CRUD operations
3. **Page Components** - Specific business pages (candidate profile, recruiter dashboard, admin panels)
4. **Custom Components** - Business-specific UI components (admin layout, profile tabs)
5. **SQL Schema Extensions** - Add to existing schema rather than replace

#### ADAPTATION STRATEGIES:
1. **Authentication** - Adapt business logic to use target's auth system
2. **Database** - Merge schema extensions into existing database
3. **Routing** - Convert routes to target's routing system
4. **Styling** - Apply target's design system to business components
5. **State Management** - Adapt to target's state management approach

#### INTEGRATION CHECKLIST:
- [ ] Review target project's tech stack
- [ ] Identify conflicting dependencies
- [ ] Plan database schema integration
- [ ] Adapt authentication integration
- [ ] Convert routing structure
- [ ] Merge business logic components
- [ ] Apply target's styling system
- [ ] Test integrated functionality
- [ ] Resolve any conflicts
- [ ] Optimize for target's deployment

## Key Differentiators

This project provides:
1. **Complete HR/Recruitment Platform** - End-to-end hiring workflow
2. **Multi-sided Marketplace** - Candidates, employers, freelance recruiters
3. **Comprehensive Profile System** - Detailed profiles with completion tracking
4. **Admin Operations Center** - Database management, bulk email, advertisements
5. **Custom Dark Theme** - Professional Dark Magenta/Neon Pink design
6. **Direct Database Integration** - PostgreSQL without ORM layer
7. **Profile Completion Logic** - Automatic calculation and tracking
8. **Role-based Access Control** - Granular permissions system

## Notes for AI Integration

When using this prompt to merge with another project:

1. **Analyze Target Project First** - Understand existing architecture, dependencies, and patterns
2. **Identify Conflicts** - Look for overlapping functionality that should not be duplicated
3. **Prioritize Business Logic** - Focus on unique HR/recruitment features
4. **Adapt, Don't Replace** - Modify code to work with target's existing systems
5. **Maintain Functionality** - Ensure all business features work after integration
6. **Test Thoroughly** - Verify integrated system works as expected
7. **Document Changes** - Record what was merged and how it was adapted

This project represents a complete, production-ready HR platform with sophisticated business logic that can be adapted to integrate with various existing codebases while preserving the unique recruitment marketplace functionality.