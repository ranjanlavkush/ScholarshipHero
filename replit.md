# Scholarship Hero - Replit Configuration

## Overview

Scholarship Hero is a comprehensive multilingual web platform designed to educate students about the critical differences between Aadhaar-linked and DBT-enabled bank accounts for scholarship eligibility. The platform provides educational content, interactive tools, and step-by-step guidance to ensure students can successfully access government scholarships through proper account setup.

The application addresses the problem of scholarship rejections and delays caused by students opening the wrong type of bank accounts, providing clear guidance on DBT (Direct Benefit Transfer) requirements and account verification processes.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Library**: Shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query for server state management
- **Internationalization**: Custom i18n implementation supporting English, Hindi, Telugu, and Tamil
- **Theme System**: Custom React context for dark/light mode switching

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints for content, FAQs, videos, banks, and scholarships
- **Validation**: Zod schemas for request/response validation
- **Session Management**: Express sessions with PostgreSQL storage

### Database Layer
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Database**: Neon PostgreSQL (serverless)
- **Schema Design**: 
  - Content management with JSONB for multilingual support
  - User authentication and authorization
  - FAQ system with categorization
  - Video content with subtitle support
  - Bank directory with DBT enablement status
  - Scholarship information and eligibility tracking

### Development Environment
- **Build System**: Vite for frontend with hot module replacement
- **Development Server**: Custom Express setup with Vite middleware integration
- **Path Aliases**: Configured for clean imports (@/ for client, @shared/ for shared code)
- **Type Safety**: Strict TypeScript configuration across frontend and backend

### Key Features Implementation
- **Multilingual Support**: JSONB fields store translations for all user-facing content
- **Interactive Tools**: Account status checker and eligibility calculator
- **Educational Content**: Video tutorials with subtitle support
- **Bank Locator**: Geographic search for DBT-enabled bank branches
- **Progressive Enhancement**: Mobile-first responsive design

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Drizzle Kit**: Database migrations and schema management

### UI and Styling
- **Radix UI**: Accessible component primitives for complex UI patterns
- **Tailwind CSS**: Utility-first CSS framework with PostCSS processing
- **Lucide React**: Icon library for consistent iconography

### Development Tools
- **Replit Integration**: 
  - Vite plugin for runtime error modal
  - Cartographer plugin for development insights
  - Dev banner for development environment indication
- **TypeScript**: Full-stack type safety with shared schema definitions

### Frontend Libraries
- **TanStack Query**: Server state management with caching and synchronization
- **React Hook Form**: Form handling with validation integration
- **Wouter**: Minimal client-side routing
- **Date-fns**: Date manipulation and formatting

### Build and Development
- **ESBuild**: Fast bundling for production server builds
- **PostCSS**: CSS processing with Autoprefixer
- **Vite**: Frontend development server and build tool

### Authentication and Security
- **Connect PG Simple**: PostgreSQL session store for Express sessions
- **Bcrypt**: Password hashing (implied by authentication system)

The architecture emphasizes developer experience with hot reloading, type safety, and modern tooling while maintaining performance through serverless database connections and optimized build processes.