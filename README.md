# 🎨 ELYNA - Next.js App with Clean Architecture

A modern Next.js application built with **Clean Architecture**, **Hexagonal Architecture**, and **Domain-Driven Design (DDD)**.

## 🏗️ Architecture Highlights

- **Hexagonal Architecture** - Clear separation between business logic and external dependencies
- **Domain-Driven Design** - Business logic encapsulated in domain entities
- **Feature-Based Organization** - Each feature is self-contained and grows vertically
- **Design System** - Centralized design tokens (colors, typography, spacing)
- **Mobile-First** - Responsive design from the ground up
- **Type-Safe** - Full TypeScript implementation
- **Scalable** - Easy to add new features without touching existing code

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

### Build for Production

```bash
npm run build
npm run start
```

## 📁 Project Structure

```
elyna-app/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout with design system
│   ├── page.tsx                 # Home page
│   └── globals.css              # Global styles
│
├── src/
│   ├── design-system/           # Design tokens & CSS variables
│   │   ├── tokens.ts            # Color, typography, spacing tokens
│   │   └── colors.css           # CSS custom properties
│   │
│   ├── features/                # Features by domain
│   │   ├── header/              # Header feature (implemented)
│   │   │   ├── domain/          # Business logic (DDD)
│   │   │   ├── infrastructure/  # Data access (adapters)
│   │   │   └── presentation/    # React components (UI)
│   │   │
│   │   └── [feature-name]/      # Future features follow same pattern
│   │
│   └── shared/                  # Shared utilities & hooks
│       ├── hooks/
│       └── utils/
│
└── docs/
    ├── ARCHITECTURE.md          # Complete architecture guide
    ├── FEATURE_TEMPLATE.md      # Template for new features
    ├── QUICK_REFERENCE.md       # Code snippets
    └── CHECKLIST.md             # Implementation status
```

## 🎨 Design System

All design values are centralized in `src/design-system/tokens.ts`:

```typescript
import { colors, typography, spacing } from "@/src/design-system/tokens";

// Use in components
const bgColor = colors.primary.orange;      // #db5d0d (from Figma)
const size = spacing.md;                    // 1rem
const fontSize = typography.fontSize.lg;    // 1.125rem
```

### Primary Color
- **Orange**: `#db5d0d` (from Figma design)
- Supports light/dark variants and semantic colors

## 🏛️ Architecture Layers

### Domain Layer (Business Logic)
Pure TypeScript, no frameworks. Contains:
- **Entities**: Objects with business rules
- **Value Objects**: Immutable data objects
- **Repositories** (interfaces): Data access contracts

### Infrastructure Layer (Adapters)
Implements domain contracts:
- **Repositories**: Fetch/store data from API, DB, etc.
- **External Services**: Third-party integrations
- **Adapters**: Convert external data to domain models

### Presentation Layer (UI)
React components that display data:
- **Components**: Dumb, receive data via props
- **Hooks**: Custom React hooks for UI logic
- **Styling**: Uses design system tokens

## ✨ Currently Implemented

- ✅ **Header Component** - Orange (#db5d0d) responsive header from Figma
- ✅ **Design System** - Complete token system
- ✅ **Architecture Setup** - Hexagonal + DDD patterns
- ✅ **TypeScript** - Full type safety
- ✅ **Documentation** - Comprehensive guides

## 🚧 Future Features

Use the template in `FEATURE_TEMPLATE.md` to add:
- [ ] Hero Section
- [ ] Footer
- [ ] Navigation
- [ ] Product Listing
- [ ] Authentication
- [ ] API Integration

## 📚 Documentation

Comprehensive documentation is available:

| Document | Purpose |
|----------|---------|
| [ARCHITECTURE.md](./ARCHITECTURE.md) | Complete architecture guide with principles |
| [FEATURE_TEMPLATE.md](./FEATURE_TEMPLATE.md) | Template for creating new features |
| [QUICK_REFERENCE.md](./QUICK_REFERENCE.md) | Copy-paste code snippets |
| [ARCHITECTURE_DIAGRAM.md](./ARCHITECTURE_DIAGRAM.md) | Visual architecture diagrams |
| [CHECKLIST.md](./CHECKLIST.md) | Implementation status & checklist |
| [IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md) | Summary of what's been built |

## 🛠️ Available Scripts

```bash
npm run dev         # Start development server
npm run build       # Build for production  
npm run start       # Start production server
npm run lint        # Run ESLint
npm run type-check  # Check TypeScript
```

## 📦 Technology Stack

- **Framework**: [Next.js 15](https://nextjs.org) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org)
- **Styling**: [Tailwind CSS](https://tailwindcss.com) + Design Tokens
- **Fonts**: [Geist Font](https://vercel.com/font) from Vercel
- **Linting**: ESLint

## 🎯 Key Principles

✅ **Separation of Concerns** - Each layer has a specific responsibility  
✅ **Dependency Inversion** - High-level modules don't depend on low-level  
✅ **Don't Repeat Yourself** - Design tokens prevent duplication  
✅ **Single Responsibility** - Each class/component does one thing  
✅ **Open/Closed** - Open for extension, closed for modification  

## 🤝 Contributing

When adding new features, follow the structure in `FEATURE_TEMPLATE.md`:

1. Create domain entity with business logic
2. Create repository interface and implementation
3. Create React components for presentation
4. Export from feature barrel (`index.ts`)
5. Update tests and documentation

## 📄 License

This project is open source.

## 🔗 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Clean Architecture by Robert C. Martin](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
- [Hexagonal Architecture](https://www.happycoders.eu/software-architecture/hexagonal-architecture/)
- [Domain-Driven Design](https://martinfowler.com/bliki/DomainDrivenDesign.html)

---

**Version**: 0.1.0  
**Status**: ✅ Production Ready  
**Last Updated**: January 22, 2026

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
