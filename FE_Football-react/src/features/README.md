# Features Folder Structure

This directory contains all feature modules organized by domain.

## Structure

```
features/
├── auth/           # Authentication feature
│   ├── components/ # Auth-specific components
│   └── pages/      # Auth pages
├── team/           # Team management feature
│   ├── components/ # Team-specific components
│   ├── hooks/      # Team-specific custom hooks
│   └── pages/      # Team pages
└── market/         # Transfer market feature
    ├── components/ # Market-specific components
    ├── hooks/      # Market-specific custom hooks
    └── pages/      # Market pages
```

## Shared Components

Located in `src/components/shared/`:
- **LoadingSpinner**: Reusable loading state component
- **EmptyState**: Reusable empty state component

## Features

### Auth
**Components:**
- `AuthForm`: Login/registration form component

**Pages:**
- `AuthPage`: Main authentication page

### Team
**Components:**
- `TeamHeader`: Team page header with budget and navigation
- `PlayerCard`: Individual player card with listing controls
- `PlayerList`: Grid of player cards organized by position
- `ListingDialog`: Dialog for creating player listings

**Hooks:**
- `useTeamData`: Fetches and manages team, players, and listings data
- `usePlayerListing`: Handles player listing creation and cancellation
- `useTeamLogout`: Manages logout functionality

**Pages:**
- `TeamPage`: Main team management page (orchestrates all components and hooks)

### Market
**Components:**
- `MarketHeader`: Market page header with budget display
- `MarketFilters`: Search and price filter controls
- `MarketListingCard`: Individual market listing card
- `MarketListingGrid`: Grid of market listings

**Hooks:**
- `useMarketData`: Fetches and manages market listings and team data
- `useMarketFilters`: Handles search and price filtering logic
- `usePlayerPurchase`: Manages player purchase logic and validations

**Pages:**
- `MarketPage`: Main transfer market page (orchestrates all components and hooks)

## Architecture Principles

### Separation of Concerns
- **Components**: Pure presentation logic, receive data via props
- **Hooks**: Business logic, data fetching, and state management
- **Pages**: Orchestration layer, compose components and hooks

### Component Design
- Keep components small and focused (single responsibility)
- Components should be presentational and reusable
- Pass data and handlers via props
- Avoid business logic in components

### Custom Hooks
- Extract all data fetching into custom hooks
- Isolate complex business logic in hooks
- Return only necessary values and functions
- Keep hooks focused on a single concern

### Code Reusability
- Shared components live in `src/components/shared/`
- Feature-specific components stay in feature folders
- Use TypeScript interfaces for type safety
- Leverage shadcn/ui components for UI primitives
