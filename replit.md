# TrendHub - Social Media Trending Aggregator

## Overview

TrendHub is a real-time social media aggregator that displays trending content from Reddit, Hacker News, and Twitter in a unified dashboard. The application fetches trending posts from multiple platforms and presents them in a clean, scannable interface with platform-specific color coding and filtering capabilities. Built as a full-stack TypeScript application with React frontend and Express backend, it emphasizes content-first design with automatic refresh capabilities.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast HMR and optimized production builds
- Wouter for lightweight client-side routing (alternative to React Router)

**UI Component System**
- shadcn/ui component library with Radix UI primitives for accessible, customizable components
- Tailwind CSS for utility-first styling with custom design tokens
- Design system follows Linear/Product Hunt aesthetic with content-first hierarchy
- Custom theme system supporting light/dark modes with CSS variables

**State Management**
- TanStack Query (React Query) for server state management, caching, and data fetching
- Local component state for UI interactions (filters, toggles)
- Query client configured with custom fetch wrapper for centralized API communication

**Design Principles**
- Content-first layout with generous whitespace
- Platform color-coding for instant visual recognition (Reddit: orange, Hacker News: amber, Twitter: blue)
- Card-based UI with hover effects and elevation states
- Responsive grid layout adapting from single column to 3-column grid

### Backend Architecture

**Server Framework**
- Express.js for HTTP server and API routing
- Dual entry points: development (with Vite middleware) and production (serving static assets)
- Custom logging middleware for request/response tracking

**API Design**
- RESTful endpoint structure (`/api/trending`)
- Server-side caching with 5-minute TTL to reduce external API calls
- Aggregates data from multiple third-party APIs into unified response format

**Data Fetching Strategy**
- Concurrent fetching from Reddit, Hacker News APIs
- Twitter integration prepared but not yet implemented
- Error handling with graceful degradation (returns empty arrays on API failures)
- Response normalization to common `TrendingItem` schema

**Development Workflow**
- Hot module replacement in development via Vite integration
- Production build compiles both client and server into `dist/` directory
- TypeScript compilation with strict mode enabled across client, server, and shared code

### External Dependencies

**Third-Party APIs**
- **Reddit API**: Public JSON endpoints (`https://www.reddit.com/r/all/hot.json`) for trending posts
- **Hacker News API**: Firebase-hosted REST API (`https://hacker-news.firebaseio.com/v0/`) for top stories
- **Twitter API**: Planned integration (schema defined, implementation pending)

**Database & ORM**
- Drizzle ORM configured for PostgreSQL via Neon serverless driver
- Database schema defines user authentication tables (currently unused by trending feature)
- Migration system using `drizzle-kit` for schema versioning
- Session storage configured with `connect-pg-simple` for PostgreSQL-backed sessions

**UI Component Library**
- **Radix UI**: Comprehensive set of unstyled, accessible primitives (dialogs, dropdowns, tooltips, etc.)
- **shadcn/ui**: Pre-built components combining Radix primitives with Tailwind styling
- **Lucide React**: Icon library for consistent iconography
- **class-variance-authority**: Type-safe component variant management
- **cmdk**: Command palette component (imported but not yet utilized)

**Utility Libraries**
- **date-fns**: Date formatting and relative time display ("2 hours ago")
- **zod**: Runtime schema validation for API responses and forms
- **drizzle-zod**: Integration between Drizzle schemas and Zod validation
- **nanoid**: Unique ID generation for cache busting and component keys

**Development Tools**
- **tsx**: TypeScript execution for development server
- **esbuild**: Fast bundling for production server builds
- **Replit plugins**: Runtime error overlay, cartographer for code navigation, dev banner

### Data Flow

1. Client requests trending data via TanStack Query
2. Query executes GET request to `/api/trending?platform={filter}`
3. Server checks cache; if expired or missing, fetches from external APIs
4. External API responses normalized to `TrendingItem[]` schema
5. Aggregated response cached and returned to client
6. Client filters and displays items in card grid
7. Optional auto-refresh re-triggers query every 30 seconds

### Authentication System

Database schema includes user authentication tables with username/password fields, but authentication is not currently implemented in the application routes. The storage layer provides in-memory user management as a placeholder for future PostgreSQL integration.

### Monetization (Google AdSense)

The app includes AdSense ad placements ready for activation:

**Ad Placement Locations:**
- Top banner (below filters, above content grid)
- In-feed ads (after every 6 trending cards)
- Footer banner (above footer text)

**How to Activate Ads:**
1. Apply for Google AdSense at https://adsense.google.com
2. Once approved, get your Publisher ID (format: `ca-pub-XXXXXXXXXX`)
3. Create ad units in AdSense dashboard for each placement
4. Add the environment variable: `VITE_ADSENSE_CLIENT_ID=ca-pub-XXXXXXXXXX`
5. Update ad slot values in AdBanner components with your actual slot IDs

**Files:**
- `client/src/components/AdBanner.tsx` - Reusable ad component with placeholder fallback
- `client/index.html` - AdSense script loaded in head

**Note:** Until configured, placeholder boxes will display showing "Ad Space" with setup instructions.