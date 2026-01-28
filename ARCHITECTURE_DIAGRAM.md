# 🏗️ ELYNA Architecture Diagram

## Complete System Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                          APPLICATION LAYER (app/)                          │
│                                                                             │
│  ┌────────────────────────────────────────────────────────────────────┐   │
│  │                     Next.js Pages & Layout                        │   │
│  │                                                                    │   │
│  │  page.tsx  ──────────┐                      layout.tsx            │   │
│  │  (Home)              │ imports design-system/colors.css           │   │
│  │                      │                                            │   │
│  │  ┌──────────────────▼────────────────────┐                       │   │
│  │  │  <HeaderComponent />                  │                       │   │
│  │  │  from @/src/features                  │                       │   │
│  │  └───────────────────────────────────────┘                       │   │
│  └────────────────────────────────────────────────────────────────────┘   │
└──────────────────────────────────┬──────────────────────────────────────────┘
                                   │ uses
                                   ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                    PRESENTATION LAYER (Features)                           │
│                                                                             │
│  ┌──────────────────────────────────────────────────────────────────────┐  │
│  │  src/features/header/presentation/components/                       │  │
│  │                                                                      │  │
│  │  ┌────────────────────────────────────────────────────────┐        │  │
│  │  │ HeaderComponent (React.FC)                             │        │  │
│  │  │                                                        │        │  │
│  │  │ - Receives: IHeaderProps                              │        │  │
│  │  │ - Returns: JSX with design system tokens              │        │  │
│  │  │ - No business logic (dumb component)                  │        │  │
│  │  │ - Uses: colors.primary.orange (#db5d0d)              │        │  │
│  │  └────────────────────────────────────────────────────────┘        │  │
│  │                              │                                     │  │
│  │                              │ imports from                        │  │
│  │                              ▼                                     │  │
│  │         ┌────────────────────────────────┐                        │  │
│  │         │  Design System Tokens           │                        │  │
│  │         │  @/src/design-system            │                        │  │
│  │         │                                 │                        │  │
│  │         │ - colors                        │                        │  │
│  │         │ - typography                    │                        │  │
│  │         │ - spacing                       │                        │  │
│  │         │ - borderRadius                  │                        │  │
│  │         │ - shadows                       │                        │  │
│  │         │ - breakpoints                   │                        │  │
│  │         └────────────────────────────────┘                        │  │
│  └──────────────────────────────────────────────────────────────────────┘  │
└──────────────────────────────────┬──────────────────────────────────────────┘
                                   │ depends on
                                   ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                      DOMAIN LAYER (DDD - Business Logic)                   │
│                                                                             │
│  src/features/header/domain/                                              │
│                                                                             │
│  ┌──────────────────────────────────────────────────────────┐             │
│  │ HeaderEntity                                             │             │
│  │                                                          │             │
│  │ ✓ Pure TypeScript (no React, no framework)              │             │
│  │ ✓ Business rules & logic                                │             │
│  │                                                          │             │
│  │ - IHeaderProps (interface - data structure)             │             │
│  │ - HeaderEntity (class - business entity)                │             │
│  │   - constructor(title, subtitle, actions)               │             │
│  │   - create(): HeaderEntity (factory)                    │             │
│  │   - hasActions(): boolean                               │             │
│  │   - getActionCount(): number                            │             │
│  │                                                          │             │
│  └──────────────────────────────────────────────────────────┘             │
│                                                                             │
│  ┌──────────────────────────────────────────────────────────┐             │
│  │ IHeaderRepository (Interface/Port)                       │             │
│  │                                                          │             │
│  │ ✓ Defines contract for data access                      │             │
│  │ ✓ Domain doesn't know implementation                    │             │
│  │                                                          │             │
│  │ - getHeader(): Promise<IHeaderProps>                    │             │
│  │                                                          │             │
│  └──────────────────────────────────────────────────────────┘             │
└──────────────────────────────────┬──────────────────────────────────────────┘
                                   │ implements
                                   ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                   INFRASTRUCTURE LAYER (Adapters/Ports)                    │
│                                                                             │
│  src/features/header/infrastructure/                                       │
│                                                                             │
│  ┌──────────────────────────────────────────────────────────┐             │
│  │ HeaderRepository (Adapter)                               │             │
│  │                                                          │             │
│  │ ✓ Implements IHeaderRepository interface                │             │
│  │ ✓ Handles external data sources                         │             │
│  │ ✓ Can be swapped without affecting domain               │             │
│  │                                                          │             │
│  │ - getHeader(): Promise<IHeaderProps>                    │             │
│  │   └─> fetch from API / Database / Static data           │             │
│  │                                                          │             │
│  └──────────────────────────────────────────────────────────┘             │
│                                   │                                        │
│                                   ▼                                        │
│  ┌──────────────────────────────────────────────────────────┐             │
│  │ External Sources                                         │             │
│  │ - REST API                                               │             │
│  │ - Database                                               │             │
│  │ - File System                                            │             │
│  │ - Third-party Services                                   │             │
│  └──────────────────────────────────────────────────────────┘             │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## Feature Structure (Vertical Growth)

```
src/features/header/
│
├── domain/                          ← BUSINESS LOGIC (Pure)
│   ├── HeaderEntity.ts             (Entity + interfaces)
│   └── index.ts                    (Barrel export)
│
├── infrastructure/                  ← DATA ACCESS (Adapters)
│   ├── HeaderRepository.ts         (Implements IHeaderRepository)
│   └── index.ts                    (Barrel export)
│
├── presentation/                    ← UI LAYER (React)
│   ├── components/
│   │   └── HeaderComponent.tsx     (React component)
│   └── index.ts                    (Barrel export)
│
└── index.ts                         ← FEATURE EXPORT


Features grow DOWNWARD when new requirements are added:

src/features/header/
├── domain/
│   ├── entities/                   ← (future) More entities
│   ├── value-objects/              ← (future) DDD value objects
│   ├── interfaces/                 ← (future) More contracts
│   └── ...
├── infrastructure/
│   ├── repository/
│   │   ├── HeaderRepository.ts
│   │   └── HeaderCacheRepository.ts ← (future) Caching adapter
│   ├── http/                       ← (future) HTTP client
│   └── ...
├── presentation/
│   ├── components/
│   │   ├── HeaderComponent.tsx
│   │   ├── HeaderTitle.tsx         ← (future) Sub-components
│   │   └── HeaderActions.tsx       ← (future) Sub-components
│   ├── hooks/                      ← (future) Custom hooks
│   ├── pages/                      ← (future) Page-level
│   └── ...
└── application/                    ← (future) Use cases/orchestration
    ├── use-cases/
    │   ├── GetHeaderUseCase.ts
    │   └── UpdateHeaderUseCase.ts
    └── ...
```

---

## Dependency Flow (Unidirectional)

```
User Interaction
    │
    ▼
React Component (Presentation)
    │ depends on
    ▼
Domain Entity (Business Logic)
    │ uses (via interface)
    ▼
Repository Interface (Port)
    │ implemented by
    ▼
Repository Implementation (Adapter)
    │ connects to
    ▼
External Data Source (API, DB, File, etc.)
```

**Key**: Domain doesn't depend on anything except itself.

---

## Design System Integration

```
Design Tokens (Single Source of Truth)
│
├── src/design-system/tokens.ts
│   ├── colors
│   │   ├── primary.orange (#db5d0d) ← From Figma
│   │   ├── primary.orangeDark
│   │   ├── primary.orangeLight
│   │   ├── neutral.white, black, gray[50-900]
│   │   └── semantic.success, error, warning, info
│   │
│   ├── typography
│   │   ├── fontSize (xs-5xl)
│   │   ├── fontWeight (300-700)
│   │   └── lineHeight (1.25-2)
│   │
│   ├── spacing
│   │   └── xs, sm, md, lg, xl, 2xl, 3xl, 4xl
│   │
│   ├── borderRadius
│   │   └── sm, md, lg, xl, 2xl, full
│   │
│   ├── shadows
│   │   └── sm, md, lg, xl
│   │
│   └── breakpoints
│       └── mobile (320), tablet (768), desktop (1024), wide (1280)
│
├── src/design-system/colors.css
│   └── CSS custom properties (--color-*, --font-*, --spacing-*, etc.)
│
└── Consumed by:
    ├── Components (via import)
    ├── CSS files (via var(--)
    └── TypeScript files (via constants)
```

---

## Project Structure Summary

```
elyna-app/
│
├── app/                            ← Next.js App Router
│   ├── globals.css                (Tailwind + custom props)
│   ├── layout.tsx                 (Root layout)
│   └── page.tsx                   (Home page)
│
├── src/
│   ├── design-system/             ← Design Tokens
│   │   ├── tokens.ts
│   │   ├── colors.css
│   │   └── index.ts
│   │
│   ├── features/                  ← Features (Domain-organized)
│   │   ├── header/                (First feature - IMPLEMENTED ✅)
│   │   │   ├── domain/
│   │   │   │   ├── HeaderEntity.ts
│   │   │   │   └── index.ts
│   │   │   ├── infrastructure/
│   │   │   │   ├── HeaderRepository.ts
│   │   │   │   └── index.ts
│   │   │   ├── presentation/
│   │   │   │   ├── components/
│   │   │   │   │   └── HeaderComponent.tsx
│   │   │   │   └── index.ts
│   │   │   └── index.ts
│   │   │
│   │   └── [future-features]/     (Growth pattern)
│   │       ├── domain/
│   │       ├── infrastructure/
│   │       └── presentation/
│   │
│   └── shared/                    ← Shared Code
│       ├── hooks/                 (Custom React hooks)
│       ├── utils/                 (Utility functions)
│       └── index.ts
│
├── Documentation
│   ├── ARCHITECTURE.md            ← Complete guide
│   ├── FEATURE_TEMPLATE.md        ← Template for new features
│   ├── IMPLEMENTATION_SUMMARY.md  ← Visual summary
│   ├── CHECKLIST.md               ← Implementation checklist
│   ├── QUICK_REFERENCE.md         ← Code snippets
│   └── QUICKSTART.sh              ← CLI reference
│
├── next.config.ts
├── tsconfig.json
├── package.json
└── ...
```

---

## Key Architectural Benefits

```
┌─────────────────────────────────────────────────────────────┐
│ SCALABILITY                                                 │
│ ✓ New features added as new folders                        │
│ ✓ Each feature independent                                 │
│ └─ Can work on multiple features in parallel              │
├─────────────────────────────────────────────────────────────┤
│ TESTABILITY                                                 │
│ ✓ Domain logic tested without React                        │
│ ✓ Components tested in isolation                           │
│ ✓ Mock repositories easily                                 │
│ └─ High test coverage possible                             │
├─────────────────────────────────────────────────────────────┤
│ MAINTAINABILITY                                             │
│ ✓ Clear separation of concerns                             │
│ ✓ Business logic separate from UI                          │
│ ✓ Design changes don't affect domain                       │
│ └─ Easy to debug and refactor                              │
├─────────────────────────────────────────────────────────────┤
│ FLEXIBILITY                                                 │
│ ✓ Swap repositories (API, DB, Mock)                        │
│ ✓ Change UI framework (React → Vue → etc.)                │
│ ✓ Business logic stays the same                            │
│ └─ Future-proof architecture                               │
├─────────────────────────────────────────────────────────────┤
│ COLLABORATION                                               │
│ ✓ Clear code organization                                  │
│ ✓ Less merge conflicts                                     │
│ ✓ Easy to onboard new developers                           │
│ └─ Reduced communication overhead                          │
└─────────────────────────────────────────────────────────────┘
```

---

## Communication Between Features

```
Feature A                          Feature B
├── domain/                        ├── domain/
│   └── EntityA                    │   └── EntityB
└── presentation/                  └── presentation/
    └── ComponentA    ────────────>    └── ComponentB
         │                              │
         └──► imports from shared       │
              (hooks, utils)            │
              ◄──────────────────────────┘

Via src/features/index.ts:
export * from "./header/presentation"
export * from "./footer/presentation"  ← (future)
export * from "./hero/presentation"    ← (future)
```

---

**Diagram Version**: 1.0  
**Last Updated**: January 22, 2026  
**Architecture**: Clean Hexagonal + DDD + Feature-Based
