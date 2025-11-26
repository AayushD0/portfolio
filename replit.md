# Overview

This is a personal portfolio website for Aayush Dhama, a BTech CS Engineer and Full-Stack Developer. The portfolio features a rebellious brutalist-cyberpunk aesthetic with bold black and gold color scheme. It showcases projects (Power Mate and Insurezy), internships, achievements, technical skills, and includes a contact form for visitor engagement.

The application is built as a full-stack TypeScript/React application with an Express backend, utilizing shadcn/ui components for the interface and featuring heavy animations and interactive elements throughout.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

**Framework**: React 18 with TypeScript running on Vite for development and production builds.

**Routing**: Uses Wouter for client-side routing - a lightweight alternative to React Router.

**Styling**: Tailwind CSS with custom brutalist-cyberpunk theme featuring:
- Custom CSS variables for black/gold color scheme
- Google Fonts integration (Space Grotesk, JetBrains Mono, Bebas Neue)
- shadcn/ui component library (New York variant) for pre-built, customizable UI components
- Custom animations and hover effects for interactive elements

**State Management**: @tanstack/react-query for server state management and data fetching.

**Form Handling**: React Hook Form with Zod schema validation for type-safe form submissions.

**Component Structure**:
- Single-page application with section-based layout (Hero, Manifesto, Projects, Internships, Achievements, Tech Playground, Contact)
- Reusable UI components from shadcn/ui library
- Custom section components with scroll-triggered animations and intersection observers

## Backend Architecture

**Server Framework**: Express.js with TypeScript running in ESM mode.

**Development vs Production**:
- Development: Vite dev server with HMR (Hot Module Replacement) integrated as Express middleware
- Production: Static file serving from built assets

**API Structure**:
- RESTful endpoint for contact form (`POST /api/contact`)
- Form validation using Zod schemas shared between frontend and backend
- Currently logs contact form submissions to console (no persistence)

**Data Storage**: In-memory storage implementation with interface-based design allowing future database integration. Currently includes User model structure but not actively used.

## Design System

**Typography Hierarchy**:
- Hero/Manifesto: 96-128px ultra-bold with extreme letter-spacing
- Section headers: 64-72px bold uppercase
- Project titles: 32-48px medium weight
- Body text: 16-18px with increased line-height
- Code/tech labels: 14px monospace

**Layout System**:
- Asymmetric brutalist grid breaking traditional alignment
- Max-width container (max-w-7xl) for content
- Tailwind spacing units (4, 8, 12, 16, 24, 32) for consistent rhythm
- Responsive design with mobile-first approach

**Interaction Patterns**:
- Mouse-following cursor effects
- Scroll-triggered animations using Intersection Observer API
- Staggered letter reveals for text animations
- Hover effects with scale, border glitch, and gradient shifts
- Horizontal scrolling carousel with snap points for internships

# External Dependencies

## UI Component Libraries

**shadcn/ui**: Comprehensive set of accessible, customizable React components built on Radix UI primitives including accordions, dialogs, forms, toasts, tooltips, and more.

**Radix UI**: Unstyled, accessible component primitives (@radix-ui/*) providing the foundation for shadcn/ui components.

**Embla Carousel**: Carousel/slider functionality for internship section.

**cmdk**: Command menu component library.

## Form & Validation

**React Hook Form**: Form state management and validation.

**Zod**: Runtime type validation and schema definition (shared between client and server).

**@hookform/resolvers**: Integration layer between React Hook Form and Zod.

## Utilities

**date-fns**: Date formatting and manipulation.

**class-variance-authority (cva)**: Creating type-safe component variants.

**clsx & tailwind-merge**: Utility for conditional CSS class merging.

**Lucide React**: Icon library for UI elements.

## Database (Configured but Not Active)

**Drizzle ORM**: TypeScript ORM configured for PostgreSQL with migrations support.

**@neondatabase/serverless**: Serverless PostgreSQL driver for Neon database.

**connect-pg-simple**: PostgreSQL session store (imported but not currently used).

The database infrastructure is configured (drizzle.config.ts, schema location) but the application currently uses in-memory storage. The schema defines User model with potential for future authentication/session management.

## Build & Development Tools

**Vite**: Build tool and dev server with React plugin.

**esbuild**: JavaScript bundler for production server build.

**TypeScript**: Type safety across the entire stack.

**PostCSS & Autoprefixer**: CSS processing.

**@replit/* plugins**: Replit-specific development tools (error overlay, cartographer, dev banner).

## Assets

Static assets stored in `attached_assets/generated_images/` directory including project preview images (Power Mate ML dashboard, Insurezy healthcare dashboard).