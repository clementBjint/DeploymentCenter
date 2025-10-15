# Overview

This is the Jint365 Deployment Center - a full-stack web application for managing SharePoint package deployments across multiple client organizations. The system provides a deployment center dashboard where administrators can monitor, manage, and deploy Jint365 SharePoint packages (webparts, newsletters, translators, etc.) to client sites. It's built with a React TypeScript frontend using shadcn/ui components and Chakra UI, with an Express backend and PostgreSQL database using Drizzle ORM.

**Note**: The application was recently rebranded from Mozzaik365 to Jint365 (October 2025).

## Recent Updates (October 2025)
- **Package Status Page**: Enhanced with "Out of date" status and ring filtering
  - Added filter tab for out-of-date deployments
  - Status breakdown cards now include "Out of date" count when version filter is active
  - Mock data includes examples of out-of-date deployments
  - Status badge styling uses orange for out-of-date (vs green for up-to-date, red for error, blue for in-progress)
  - Added ring filter dropdown (rings 0, 1, 2) for both Versions and Clients tabs
  - Ring filter works in combination with version and status filters

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for development/build tooling
- **UI Libraries**: Dual approach using both shadcn/ui (Radix UI primitives with Tailwind) and Chakra UI components
- **Styling**: Tailwind CSS with CSS custom properties for theming, includes dark mode support
- **State Management**: TanStack React Query for server state management, local React state for UI state
- **Routing**: Wouter for lightweight client-side routing
- **Build System**: Vite with custom alias configuration for clean imports (@/, @shared/, @assets/)

## Backend Architecture
- **Runtime**: Node.js with TypeScript and ESM modules
- **Framework**: Express.js with custom middleware for logging and error handling
- **API Design**: RESTful API with CRUD operations for clients, sites, and packages
- **Data Validation**: Zod schemas for request validation and type safety
- **Storage Layer**: Abstracted storage interface with in-memory implementation (ready for database integration)
- **Development**: Hot reload with Vite integration for seamless full-stack development

## Database Design
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Structure**: 
  - Users table for authentication
  - Clients table storing tenant information, licensed products, contacts, and configuration
  - Sites table linking to clients with SharePoint site details
  - Packages table tracking deployment status, versions, and errors per site
- **Data Types**: JSON columns for complex data (contacts, configuration, error details)
- **Migration Strategy**: Drizzle Kit for schema migrations and database management

## Key Design Patterns
- **Shared Types**: Common TypeScript interfaces and Zod schemas in `/shared` directory for type safety across frontend/backend
- **Component Composition**: Modular dashboard components with clear separation of concerns
- **Error Handling**: Centralized error boundaries and consistent error response format
- **Responsive Design**: Mobile-first approach with Tailwind responsive utilities
- **Accessibility**: Radix UI primitives provide ARIA compliance and keyboard navigation

## Authentication & Authorization
- Currently using mock user data in memory storage
- Architecture supports session-based authentication (session middleware present)
- Ready for integration with external identity providers or custom auth system

# External Dependencies

## Database & Storage
- **Neon Database**: Serverless PostgreSQL provider (@neondatabase/serverless)
- **Drizzle ORM**: Type-safe database operations with PostgreSQL support
- **Drizzle Kit**: Database migrations and schema management

## UI & Styling
- **Radix UI**: Headless component primitives for accessibility and behavior
- **Chakra UI**: Complete component library for rapid development
- **Tailwind CSS**: Utility-first CSS framework with custom design system
- **Lucide React**: Modern icon library with consistent design
- **shadcn/ui**: Pre-built component templates using Radix + Tailwind

## Development & Build Tools
- **Vite**: Fast development server and build tool with HMR
- **TypeScript**: Static typing for both frontend and backend
- **TanStack React Query**: Server state management and caching
- **Wouter**: Lightweight routing library for React
- **Replit Integration**: Development environment integration with error overlays and cartographer

## Validation & Utilities
- **Zod**: Schema validation and type inference
- **date-fns**: Date manipulation and formatting
- **class-variance-authority**: Type-safe CSS class variants
- **clsx & tailwind-merge**: Conditional CSS class composition