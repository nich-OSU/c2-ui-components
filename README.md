# c2-ui-components

A React + TypeScript component library for command-and-control (C2) interfaces. Built as a portfolio project demonstrating UI engineering skills relevant to autonomous vehicle operations.

## Why this exists

Modern C2 interfaces for autonomous ground vehicles share a common set of UI primitives: status indicators, alert feeds, and vehicle summary cards. This library extracts those primitives into a typed, documented, and independently testable component set — the same approach used in production frontend systems to ensure consistency across a large operational interface.

The design language draws from real-world military/aviation C2 conventions: dark-mode-first, high-contrast status colors (green/amber/red), monospace data readouts, and minimal chrome so operators can process information quickly under pressure.

## Components

| Component | Purpose |
|---|---|
| `StatusBadge` | Operational state indicator — NOMINAL / DEGRADED / OFFLINE / UNKNOWN |
| `AlertPanel` | Prioritized, dismissible alert feed with severity levels |
| `VehicleInfoCard` | At-a-glance summary for a single vehicle: position, speed, heading, battery, mission state |

## Getting started

```bash
npm install
npm run storybook   # Component explorer on http://localhost:6006
npm run build       # Production build
```

## Design tokens

All colors, spacing, and typography are defined as CSS custom properties in `src/tokens/global.css` and mirrored as TypeScript constants in `src/tokens/colors.ts`. This makes it straightforward to retheme the entire library by overriding variables at the root level.

## Project roadmap

This library is **Project 1** of a five-part portfolio series building toward a full C2 dashboard:

1. **Component Library** ← you are here
2. Fleet Status Dashboard (React + REST API)
3. Real-Time Telemetry (MQTT integration)
4. Mission Control Map View (Mapbox / deck.gl)
5. Android/ATAK Companion Panel

## Tech stack

- React 19 + TypeScript
- Vite
- CSS Modules
- Storybook 8
