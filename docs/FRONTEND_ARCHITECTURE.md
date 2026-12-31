# Re-Mine AI Frontend Architecture Documentation

## Overview

The Re-Mine AI frontend has been refactored into a scalable, feature-first, backend-ready architecture using React 19, Vite, and React Router 7.

## Architecture & Directory Structure

```text
src/
├── app/
│   ├── App.jsx                 # Application entry point with Providers
│   └── routes.jsx              # Centralized route configuration & guards
├── assets/                     # Media files (videos, images, icons)
├── components/
│   ├── common/                 # Shared UI primitives & interactive cursor visuals
│   ├── layout/                 # Page wrappers, AppShell, Navbar, Sidebar, Topbar
│   ├── landing/                # Landing section components (Hero, Scrollytelling, Botanical)
│   ├── auth/                   # Form input controls
│   ├── device/                 # Device presentation & progress stepper components
│   ├── upload/                 # Upload slot & guidelines components
│   ├── analysis/               # Processing pipeline & analysis headers
│   ├── materials/              # Material list, item, & landscape visualization
│   ├── recovery/               # Recovery profile & evidence ledger
│   ├── valuation/              # Valuation breakdown table
│   └── assessment/             # Final summary & historical assessment components
├── context/
│   └── AuthContext.jsx         # Global authentication state context
├── data/
│   ├── mock/                   # Demo mock dataset & initial state generators
│   └── constants.js            # Central constants & options definitions
├── hooks/
│   ├── useAuth.js              # Access AuthContext
│   ├── useAssessment.js        # Current assessment data management
│   ├── useAnalysis.js          # Pipeline simulation & progress polling
│   ├── useUpload.js            # Image upload state & validation
│   ├── useDevice.js            # Manual device entry form handling
│   ├── useScrollReveal.js      # Scroll animations & hero parallax
│   └── useNumberCounter.js     # Animated numeric counter hook
├── pages/                      # Pure composition page views
│   ├── landing/
│   ├── auth/
│   ├── dashboard/
│   ├── device/
│   ├── analysis/
│   ├── materials/
│   ├── recovery/
│   ├── valuation/
│   └── assessment/
├── services/
│   ├── api/                    # Single integration layer for REST/GraphQL API
│   └── storage/                # LocalStorage safe persistence layer
├── styles/                     # Clean CSS modular styles
└── utils/                      # Pure helper utilities
```

## Key Architecture Principles

1. **Separation of Concerns**: Pages compose UI; hooks encapsulate frontend business logic; `services/api/` handles external network calls; `services/storage/` handles local storage fallback.
2. **Preserved UI/UX**: Magnetic cursor physics, WebGL point cloud particles, green-screen chroma keying, and 3D device tilt interactions remain 100% intact.
3. **Backend Readiness**: All data requests route through `services/api/` functions configured to read `VITE_API_BASE_URL`.
