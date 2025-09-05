# Overview

This is a professional portfolio application for Pittala Abhishek, a Software Development Engineer. The application is built as a single-page React portfolio showcasing personal information, technical skills, professional experience, projects, education, and contact details. It's designed as a modern, responsive web application with a dark theme and smooth scrolling navigation between sections.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing (though primarily single-page)
- **Styling**: Tailwind CSS with custom CSS variables for theming and responsive design
- **UI Components**: Radix UI primitives with shadcn/ui component library for consistent, accessible components
- **State Management**: React Query (TanStack Query) for server state management and caching
- **Build Tool**: Vite for fast development and optimized production builds

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript for full-stack type safety
- **Architecture Pattern**: RESTful API design with modular route organization
- **Storage Interface**: Abstracted storage layer with in-memory implementation (MemStorage)
- **Development Setup**: Hot module replacement and development middleware integration

## Data Storage
- **Database**: PostgreSQL configured via Drizzle ORM
- **Connection**: Neon Database serverless PostgreSQL
- **Schema Management**: Drizzle Kit for migrations and schema management
- **ORM**: Drizzle ORM with TypeScript-first approach
- **Validation**: Zod schemas for runtime type validation integrated with Drizzle

## Development and Build System
- **Bundler**: Vite with React plugin and custom development enhancements
- **TypeScript**: Strict configuration with path mapping for clean imports
- **CSS Processing**: PostCSS with Tailwind CSS and Autoprefixer
- **Development Tools**: Runtime error overlay and Replit-specific development enhancements

## Component Architecture
- **Design System**: shadcn/ui components built on Radix UI primitives
- **Theming**: CSS custom properties with dark theme as default
- **Typography**: Inter font family for UI and JetBrains Mono for code
- **Icons**: Font Awesome for consistent iconography
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints

# External Dependencies

## Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, React Query for state management
- **Routing**: Wouter for lightweight client-side routing
- **TypeScript**: Full TypeScript support across frontend and backend

## UI and Styling
- **UI Components**: Complete Radix UI component suite (dialogs, dropdowns, forms, etc.)
- **Styling**: Tailwind CSS with class-variance-authority for component variants
- **Icons**: Font Awesome via CDN for comprehensive icon library
- **Fonts**: Google Fonts (Inter and JetBrains Mono) via CDN

## Backend and Database
- **Database**: Neon Database (serverless PostgreSQL)
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Session Management**: connect-pg-simple for PostgreSQL session storage
- **Validation**: Zod for schema validation and type inference

## Development Tools
- **Build Tools**: Vite with React plugin and development enhancements
- **Replit Integration**: Specialized plugins for Replit development environment
- **Development Utilities**: Runtime error overlay and cartographer for enhanced debugging

## Utility Libraries
- **Date Handling**: date-fns for date manipulation and formatting
- **Class Management**: clsx and tailwind-merge for conditional class names
- **Form Handling**: React Hook Form with Hookform resolvers for form validation
- **Carousel**: Embla Carousel React for image/content carousels
- **Command Interface**: cmdk for command palette functionality