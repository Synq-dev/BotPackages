# Discord Bot Packages - Project Documentation

## Overview

This is a marketing and e-commerce website for selling Discord bot development packages. The application offers three tiers of packages (Starter, Advanced, Pro) that bundle domain registration, VPS hosting, development templates, and setup resources for Discord bot developers. Built with React, Express, and modern web technologies, it features a dark-mode-first design with a tech-forward aesthetic inspired by Discord, Vercel, and Linear.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- **Framework:** React 18 with TypeScript
- **Routing:** Wouter (lightweight client-side routing)
- **State Management:** TanStack Query (React Query) for server state
- **UI Components:** Radix UI primitives with shadcn/ui component library
- **Styling:** Tailwind CSS with custom design system
- **Build Tool:** Vite

**Design System:**
The application implements a comprehensive design system based on the "new-york" style variant from shadcn/ui:
- Dark-mode-first with vibrant, tech-forward aesthetics
- Custom color palette with Discord-inspired primary blue (hsl 235 86% 65%)
- Typography using Inter (body) and Space Grotesk (headings) from Google Fonts
- Consistent spacing scale using Tailwind utilities
- Three accent colors for package tiers (purple for Starter, cyan for Advanced, green for Pro)

**Component Architecture:**
- Page components in `client/src/pages/`
- Reusable UI components in `client/src/components/ui/` (shadcn/ui)
- Feature components in `client/src/components/` (HeroSection, PackagesSection, etc.)
- Example components for development in `client/src/components/examples/`

### Backend Architecture

**Technology Stack:**
- **Framework:** Express.js
- **Runtime:** Node.js with TypeScript
- **Database ORM:** Drizzle ORM
- **Database:** PostgreSQL (configured for Neon serverless)
- **Session Management:** Planned with connect-pg-simple

**API Design:**
Currently minimal backend with placeholder routes:
- Routes defined in `server/routes.ts` with `/api` prefix convention
- Storage abstraction layer in `server/storage.ts` supporting both in-memory and database implementations
- User schema defined with username/password authentication structure

**Development Setup:**
- Vite middleware integration for HMR in development
- Custom logging middleware for API request tracking
- Error handling middleware for consistent error responses

### Data Storage Solutions

**Database Schema:**
- **Users Table:** Stores user credentials with UUID primary keys, username (unique), and password fields
- **ORM Strategy:** Drizzle ORM with Zod schema validation (drizzle-zod)
- **Migrations:** Managed via drizzle-kit in `migrations/` directory

**Storage Interface:**
Abstracted storage layer (`IStorage` interface) supports:
- User CRUD operations
- In-memory implementation (MemStorage) for development
- Database-backed implementation ready for production

**Database Configuration:**
- PostgreSQL dialect configured for Neon serverless (@neondatabase/serverless)
- Connection via DATABASE_URL environment variable
- Schema defined in `shared/schema.ts` for code sharing between client/server

### External Dependencies

**Payment Integration:**
- **Payment Gateway:** OxaPay (cryptocurrency payment processor)
- Each package has a unique payment link for direct checkout
- Email capture before payment redirect for digital product delivery

**Third-Party Services:**
- **Fonts:** Google Fonts API (Inter, Space Grotesk, DM Sans, Fira Code, Geist Mono, Architects Daughter)
- **Icons:** Lucide React icons library + React Icons (for Discord icon)
- **Image Assets:** Stored in `attached_assets/generated_images/`

**UI Component Libraries:**
- Radix UI primitives for accessible, unstyled components
- shadcn/ui configuration in `components.json` with "new-york" style
- Embla Carousel for potential carousel implementations
- CMDK for command menu functionality

**Development Tools:**
- Replit-specific plugins (runtime error overlay, cartographer, dev banner)
- React Query DevTools for state inspection
- TypeScript with strict mode enabled
- Path aliases configured (`@/`, `@shared/`, `@assets/`)

**Notable Package Features:**
- Form validation with React Hook Form + Zod resolvers
- Date manipulation with date-fns
- CSS utilities with clsx and tailwind-merge
- Class variance authority for component variants
- Vaul for drawer/bottom sheet components