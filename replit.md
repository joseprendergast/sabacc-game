# Sabacc Card Game

## Overview

A browser-based implementation of Corellian Spike Sabacc, the legendary Star Wars card game. This single-player experience pits the player against AI opponents in an immersive cantina atmosphere, featuring authentic Sabacc gameplay with betting phases, card drawing, and the dramatic Sabacc Shift mechanic.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript, utilizing a component-based architecture organized into reusable game components and UI primitives.

**Routing**: Wouter for lightweight client-side routing. The application is currently a single-page game (main route at `/`), with a 404 fallback.

**State Management**: React hooks (useState, useCallback, useEffect) for local component state. No global state management library is used - game state is managed within the main `SabaccGame` component and passed down to children.

**UI Component Library**: Radix UI primitives with shadcn/ui styling system, providing accessible, pre-built components (dialogs, buttons, sliders, etc.) styled with Tailwind CSS.

**Styling Approach**: 
- Tailwind CSS utility-first framework
- Custom CSS variables for theme colors following Star Wars cantina aesthetics
- Dark mode by default (`class="dark"` on HTML element)
- Design guidelines specify Star Wars-inspired color palette: Primary (#FFE81F gold), Accent (#4A90E2 blue), Destructive (#FF3B30 red), Background (#1C1C1E dark)

**Build Tool**: Vite for fast development and optimized production builds, with custom configuration for path aliases (@/ for client, @shared for shared code, @assets for attached assets).

### Backend Architecture

**Server Framework**: Express.js running on Node.js, serving both API endpoints and static files.

**Server Structure**:
- `server/index.ts`: Main entry point with middleware setup and logging
- `server/routes.ts`: API route registration (currently empty scaffold)
- `server/static.ts`: Static file serving for production builds
- `server/vite.ts`: Vite middleware integration for development mode
- `server/storage.ts`: Data access layer with in-memory storage implementation

**API Design**: RESTful API pattern with `/api` prefix for all application routes (currently no routes implemented - game logic runs client-side).

**Session Management**: Infrastructure prepared for session handling (express-session in dependencies), though not currently implemented.

**Development vs Production**:
- Development: Vite dev server with HMR (Hot Module Replacement)
- Production: Pre-built static assets served by Express
- Build process handled by custom script (`script/build.ts`) that bundles both client (Vite) and server (esbuild)

### Data Storage

**Current Implementation**: In-memory storage (`MemStorage` class) with Map-based data structures. Suitable for the current client-side game but not persistent.

**Schema Definition**: Drizzle ORM schema defined in `shared/schema.ts` with a basic `users` table (id, username, password) for future authentication.

**Database Configuration**: PostgreSQL configured via Drizzle Kit (`drizzle.config.ts`), though not actively used in current implementation. The application is designed to work with or without a database connection.

**Migration Strategy**: Drizzle Kit migrations configured to output to `./migrations` directory, with schema-driven migration generation.

### Game Logic Architecture

**Core Game Components**:
- `SabaccGame.tsx`: Main game orchestrator managing deck, players, betting rounds, and game flow
- `PlayerArea.tsx`: Displays individual player state (hand, credits, bets)
- `BettingControls.tsx`: User interface for betting and drawing actions
- `SabaccCard.tsx`: Card rendering with suit symbols and values (-10 to +10)
- `ChipStack.tsx`: Visual representation of credit amounts using stacked chip graphics

**Game State**: Managed through React state in the main component, including:
- Deck of 62 cards (three suits × 21 values each, with duplicate zeros)
- Player objects with hands, credits, betting state
- Game phase tracking (betting, drawing, showdown, waiting)
- Round tracking and pot management

**AI Logic**: Placeholder for opponent decision-making (currently in client-side code, would need implementation).

**Game Mechanics**:
- Deck creation with shuffle algorithm
- Hand value calculation (sum of card values)
- Pure Sabacc detection (exactly zero with positive/negative pairs)
- Sabacc Shift mechanic (random card redistribution event)
- Bombing out detection (exceeding ±23 threshold)

## External Dependencies

### UI & Component Libraries
- **Radix UI**: Headless UI primitives (@radix-ui/react-*) for accessible components
- **shadcn/ui**: Pre-styled component patterns built on Radix
- **Lucide React**: Icon library for UI elements
- **Tailwind CSS**: Utility-first CSS framework with custom configuration

### React Ecosystem
- **React 18**: Core framework with createRoot API
- **Wouter**: Lightweight routing (alternative to React Router)
- **TanStack Query**: Data fetching and caching (setup present but minimal usage)
- **React Hook Form**: Form management with Zod validation (@hookform/resolvers)

### Backend Services
- **Express**: Web server framework
- **Drizzle ORM**: TypeScript ORM with PostgreSQL dialect
- **pg**: PostgreSQL client library
- **connect-pg-simple**: PostgreSQL session store (configured but not actively used)

### Development Tools
- **TypeScript**: Type safety across client and server
- **Vite**: Build tool and dev server
- **esbuild**: Fast server-side bundling
- **Replit Plugins**: Development banner, error overlay, and cartographer for Replit integration

### Build & Deployment
- **Build Script**: Custom TypeScript build process (`script/build.ts`)
- **Output**: Client bundled to `dist/public`, server to `dist/index.cjs`
- **Deployment Target**: Node.js production server with static file serving

### Asset Management
- **Generated Images**: Character avatars stored in `attached_assets/generated_images/` (Lando, Qi'ra, Tobias portraits)
- **Fonts**: Google Fonts via CDN (Architects Daughter, DM Sans, Fira Code, Geist Mono)
- **Path Aliases**: Vite configured with `@assets` alias pointing to `attached_assets` directory