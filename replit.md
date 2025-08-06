# Receipt Scanner & Expense Tracker

## Overview

This is a mobile-first web application that helps users manage personal expenses by scanning receipts, categorizing purchases, and tracking spending against budgets. The app uses OCR technology to automatically extract receipt data and provides analytics dashboards for spending insights.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React with TypeScript** for the main UI framework, providing type safety and component-based architecture
- **Vite** for fast development builds and hot module replacement
- **Wouter** for lightweight client-side routing, chosen over React Router for smaller bundle size
- **TanStack Query** for server state management, caching, and data synchronization
- **shadcn/ui** component library built on Radix UI primitives for accessible, customizable components
- **Tailwind CSS** for utility-first styling with a dark theme design system
- **Chart.js** for data visualization in analytics dashboards

### Backend Architecture
- **Express.js** server providing RESTful API endpoints
- **TypeScript** throughout the backend for type safety and better developer experience
- **In-memory storage** implementation with interface abstraction, allowing easy migration to persistent databases
- **Multer** for handling file uploads (receipt images)
- **Session-based architecture** prepared for user authentication

### Data Storage Solutions
- **Drizzle ORM** configured for PostgreSQL with schema definitions
- **Neon Database** integration ready for production deployment
- **Schema-first approach** with Zod validation for type-safe data handling
- **In-memory storage layer** currently implemented for development, easily replaceable with database persistence

### Key Features
- **OCR Processing**: Tesseract.js integration for client-side receipt text extraction
- **Automatic Categorization**: Keyword-based system for categorizing receipt items
- **Budget Tracking**: Monthly budget setting with spending progress monitoring
- **Analytics Dashboard**: Category spending breakdown and trend analysis
- **Mobile-First Design**: Responsive design optimized for mobile devices with bottom navigation

### API Structure
- **RESTful endpoints** following conventional patterns
- **Structured error handling** with consistent response formats
- **File upload support** for receipt image processing
- **Query parameter support** for filtering and date-based operations

### Design Patterns
- **Repository pattern** with storage interface abstraction
- **Component composition** using Radix UI primitives
- **Custom hooks** for shared logic (mobile detection, toast notifications)
- **Type-safe schema validation** using Zod throughout the application
- **Modular component architecture** with clear separation of concerns

## External Dependencies

### Core Framework Dependencies
- **React 18** with TypeScript for the frontend framework
- **Express.js** for the backend server
- **Vite** for build tooling and development server

### UI and Styling
- **Radix UI** component primitives for accessible UI components
- **Tailwind CSS** for utility-first styling
- **Lucide React** for consistent iconography
- **Chart.js** for data visualization

### Database and ORM
- **Drizzle ORM** for type-safe database operations
- **Neon Database** (@neondatabase/serverless) for PostgreSQL hosting
- **connect-pg-simple** for PostgreSQL session storage

### Data Processing
- **Tesseract.js** for optical character recognition (OCR)
- **Zod** for schema validation and type inference
- **date-fns** for date manipulation and formatting

### State Management
- **TanStack Query** for server state management and caching
- **React Hook Form** with Hookform Resolvers for form handling

### Development Tools
- **TypeScript** for type safety across the application
- **ESBuild** for production bundling
- **PostCSS** with Autoprefixer for CSS processing

### Utilities
- **clsx** and **class-variance-authority** for conditional CSS classes
- **cmdk** for command palette functionality
- **nanoid** for generating unique identifiers