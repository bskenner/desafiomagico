# Animal Wizards - Alphabet Magic

## Overview

Animal Wizards is an educational game designed to teach children the alphabet through interactive magic spells. Players select an animal wizard character, customize their appearance, and explore different locations while battling enemies by typing letter and number combinations to cast spells. The game features progression systems including achievements, a marketplace for items, and boss battles across multiple locations.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript, built using Vite as the build tool and development server.

**UI Component Library**: Radix UI primitives with custom styling through Tailwind CSS. The component system follows a shadcn/ui pattern with reusable components in `client/src/components/ui/`.

**3D Graphics**: Three.js integration via `@react-three/fiber` and `@react-three/drei` for 3D visualizations and effects. The `@react-three/postprocessing` library handles visual effects and shaders (GLSL support via vite-plugin-glsl).

**State Management**: Zustand stores manage game state across multiple domains:
- `useGame` - Core game state (battle state, boss defeats, location tracking)
- `useCharacter` - Player character customization (animal type, clothing, name)
- `useGameResources` - Resource management (mana, gold, items, potions)
- `useAudio` - Audio controls and music state
- `useSpells` - Spell discovery and casting history
- `useAchievements` - Achievement tracking and unlocks

**Routing**: Client-side routing with keyboard-based spell input system using `@react-three/drei`'s `KeyboardControls` for capturing letter and number inputs.

**Styling**: Tailwind CSS with custom theme configuration supporting dark mode and CSS variables for theming. Custom fonts include Inter and Press Start 2P for retro gaming aesthetics.

**Data Fetching**: React Query (`@tanstack/react-query`) for server state management with custom query client configuration.

### Backend Architecture

**Server Framework**: Express.js running on Node.js with TypeScript.

**API Structure**: RESTful API with routes defined in `server/routes.ts`:
- `/api/health` - Health check endpoint
- `/api/user/:username` - User retrieval by username

**Development Server**: Vite middleware integration for hot module replacement during development. Production builds serve static files from the `dist/public` directory.

**Session Management**: Uses `connect-pg-simple` for PostgreSQL-backed session storage (configured but not fully implemented in current codebase).

**Error Handling**: Centralized error handling middleware that normalizes error responses with appropriate HTTP status codes.

### Data Storage Solutions

**Database ORM**: Drizzle ORM with PostgreSQL dialect configured for type-safe database operations.

**Schema Definition**: Database schema defined in `shared/schema.ts` using Drizzle's schema builder:
- `users` table with id, username, and password fields
- Zod integration for runtime validation via `drizzle-zod`

**Migration Strategy**: Migrations stored in `/migrations` directory, managed via Drizzle Kit with push commands.

**Storage Abstraction**: `IStorage` interface in `server/storage.ts` provides CRUD operations. Current implementation uses `MemStorage` (in-memory storage) as a placeholder, designed to be swapped with a database-backed implementation (`DbStorage` using Drizzle).

**Client-Side Persistence**: LocalStorage utilities in `client/src/lib/utils.ts` for persisting game state (character customization, progress, achievements).

### Authentication and Authorization

**Current State**: Basic user schema exists but authentication is not fully implemented. The system has placeholders for username/password authentication.

**Session Storage**: Configured to use PostgreSQL sessions via `connect-pg-simple`, though session middleware is not yet active.

**Future Implementation**: Designed to support cookie-based sessions with credentials included in API requests.

## External Dependencies

### Database Services

- **Neon Database** (`@neondatabase/serverless`) - Serverless PostgreSQL database provider
- **PostgreSQL** - Primary database (dialect configured in Drizzle)

### Audio Services

- **Tone.js** - Web audio framework for music and sound effects (loaded via CDN)

### UI Libraries

- **Radix UI** - Comprehensive set of accessible UI primitives (accordion, dialog, dropdown, popover, etc.)
- **Lucide React** - Icon library
- **Sonner** - Toast notification system
- **cmdk** - Command palette component

### Animation Libraries

- **Framer Motion** - Animation library for transitions and interactive animations
- **class-variance-authority** - Utility for managing component variants

### 3D Graphics

- **Three.js** - 3D graphics library (via React Three Fiber)
- **@react-three/fiber** - React renderer for Three.js
- **@react-three/drei** - Helper components and abstractions for React Three Fiber
- **@react-three/postprocessing** - Post-processing effects

### Build Tools

- **Vite** - Frontend build tool and dev server
- **esbuild** - JavaScript bundler for server-side code
- **TypeScript** - Type system and compiler
- **Tailwind CSS** - Utility-first CSS framework
- **PostCSS** - CSS processing with autoprefixer

### Development Tools

- **Drizzle Kit** - Database migration and schema management tool
- **tsx** - TypeScript execution environment for development
- **@replit/vite-plugin-runtime-error-modal** - Development error overlay for Replit environment

### Font Resources

- **Google Fonts** (Inter) - Main UI font
- **Press Start 2P** - Retro gaming font for specific UI elements
- **@fontsource/inter** - Self-hosted Inter font files