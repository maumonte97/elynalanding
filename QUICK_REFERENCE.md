# Quick Reference Guide - ELYNA Architecture

## 📋 Copy-Paste Ready Code Snippets

### 1️⃣ IMPORT DESIGN TOKENS

```typescript
import { colors, typography, spacing, borderRadius, shadows } from "@/src/design-system/tokens";

// Usage in components
const backgroundColor = colors.primary.orange;        // #db5d0d
const textColor = colors.neutral.white;               // #ffffff
const padding = spacing.md;                           // 1rem
const fontSize = typography.fontSize.lg;              // 1.125rem
const borderRad = borderRadius.lg;                    // 0.5rem
const elevation = shadows.md;                         // box shadow
```

---

### 2️⃣ CREATE NEW COMPONENT FROM FIGMA

```typescript
// File: src/features/[feature]/presentation/components/[Feature]Component.tsx

import React from "react";
import { colors } from "@/src/design-system/tokens";

interface [Feature]ComponentProps {
  // Your props
}

export const [Feature]Component: React.FC<[Feature]ComponentProps> = (props) => {
  return (
    <div
      style={{
        backgroundColor: colors.primary.orange,
      }}
      data-node-id="figma-node-id"
    >
      {/* Component content */}
    </div>
  );
};
```

---

### 3️⃣ CREATE NEW DOMAIN ENTITY (DDD)

```typescript
// File: src/features/[feature]/domain/[Feature]Entity.ts

export interface I[Feature]Props {
  // Data structure
}

export class [Feature]Entity {
  constructor(readonly data: I[Feature]Props) {}

  static create(props: I[Feature]Props): [Feature]Entity {
    // Validation & transformation logic here
    return new [Feature]Entity(props);
  }

  // Business logic methods
  someBusinessLogic(): boolean {
    // Pure logic, no side effects
    return true;
  }
}
```

---

### 4️⃣ CREATE REPOSITORY (Infrastructure)

```typescript
// File: src/features/[feature]/infrastructure/[Feature]Repository.ts

import type { I[Feature]Props } from "../domain/[Feature]Entity";

export interface I[Feature]Repository {
  get[Feature](): Promise<I[Feature]Props>;
  save[Feature](data: I[Feature]Props): Promise<void>;
}

export class [Feature]Repository implements I[Feature]Repository {
  async get[Feature](): Promise<I[Feature]Props> {
    // Call API, database, etc.
    const response = await fetch("/api/[feature]");
    return response.json();
  }

  async save[Feature](data: I[Feature]Props): Promise<void> {
    // Persist data
    await fetch("/api/[feature]", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }
}
```

---

### 5️⃣ EXPORT FROM FEATURE (Barrel Exports)

```typescript
// File: src/features/[feature]/domain/index.ts
export * from "./[Feature]Entity";

// File: src/features/[feature]/infrastructure/index.ts
export * from "./[Feature]Repository";

// File: src/features/[feature]/presentation/index.ts
export { [Feature]Component } from "./components/[Feature]Component";
export type { I[Feature]Props } from "../domain/[Feature]Entity";
export { [Feature]Entity } from "../domain/[Feature]Entity";
export { [Feature]Repository } from "../infrastructure/[Feature]Repository";

// File: src/features/index.ts
export * from "./[feature]/presentation";
```

---

### 6️⃣ USE COMPONENT IN APP

```typescript
import { [Feature]Component } from "@/src/features";

export default function Page() {
  return (
    <div>
      <[Feature]Component prop1="value" />
    </div>
  );
}
```

---

### 7️⃣ CSS VARIABLES (in .css files)

```css
.my-element {
  background-color: var(--color-primary-orange);
  color: var(--color-white);
  padding: var(--spacing-md);
  font-size: var(--font-size-lg);
  border-radius: var(--border-radius-lg);
  box-shadow: var(--shadow-md);
}
```

---

### 8️⃣ REACT COMPONENT WITH DESIGN SYSTEM

```typescript
import { colors, typography, spacing } from "@/src/design-system/tokens";

const MyComponent: React.FC<Props> = (props) => {
  return (
    <button
      style={{
        backgroundColor: colors.primary.orange,
        color: colors.neutral.white,
        padding: `${spacing.md} ${spacing.lg}`,
        fontSize: typography.fontSize.base,
        fontWeight: typography.fontWeight.semibold,
        borderRadius: "0.5rem",
      }}
    >
      Click me
    </button>
  );
};
```

---

### 9️⃣ TYPE CHECKING

```typescript
import type { I[Feature]Props } from "@/src/features";

const data: I[Feature]Props = {
  // TypeScript will validate this
};
```

---

### 🔟 FOLDER STRUCTURE SETUP

```bash
# Create a new feature structure
mkdir -p src/features/hero/{domain,infrastructure,presentation/components}
mkdir -p src/features/footer/{domain,infrastructure,presentation/components}
mkdir -p src/features/navigation/{domain,infrastructure,presentation/components}

# Then follow the patterns above for each feature!
```

---

### 1️⃣1️⃣ TAILWIND + DESIGN TOKENS (Hybrid Approach)

```typescript
// For spacing/sizing - use Tailwind
<div className="p-4 rounded-lg shadow-md">
  {/* Uses standard Tailwind classes */}
</div>

// For colors - use design tokens (more control)
<div
  className="rounded-lg"
  style={{
    backgroundColor: colors.primary.orange,
    padding: spacing.md,
    boxShadow: shadows.md,
  }}
>
  {/* Uses design system tokens */}
</div>
```

---

## 🚀 CLI Commands

```bash
npm run dev        # Start development server on http://localhost:3000
npm run build      # Build for production
npm run lint       # Run ESLint checks
npm run type-check # Check TypeScript compilation
```

---

## 📚 Documentation Files

| Archivo | Contenido |
|---------|-----------|
| **ARCHITECTURE.md** | Guía completa de arquitectura limpia |
| **FEATURE_TEMPLATE.md** | Template para crear nuevas features |
| **IMPLEMENTATION_SUMMARY.md** | Resumen visual de lo implementado |
| **CHECKLIST.md** | Checklist de implementación |
| **QUICKSTART.sh** | Script de referencia rápida |
| **THIS FILE** | Snippets de código listos para copiar |

---

## 🎨 Color Tokens Quick Reference

```typescript
// Primary (from Figma)
colors.primary.orange       // #db5d0d (main brand color)
colors.primary.orangeDark   // #c24a00
colors.primary.orangeLight  // #e67e2f

// Neutrals
colors.neutral.white        // #ffffff
colors.neutral.black        // #000000
colors.neutral.gray[50]     // #f9fafb
// ... gray[100-900]

// Semantic
colors.semantic.success     // #10b981
colors.semantic.error       // #ef4444
colors.semantic.warning     // #f59e0b
colors.semantic.info        // #3b82f6
```

---

## 📐 Spacing Scale

```
xs  = 0.25rem (4px)
sm  = 0.5rem  (8px)
md  = 1rem    (16px)
lg  = 1.5rem  (24px)
xl  = 2rem    (32px)
2xl = 3rem    (48px)
3xl = 4rem    (64px)
4xl = 6rem    (96px)
```

---

## 🎯 Typical Feature Creation Workflow

1. **Figma** → Screenshot/design details
2. **Domain** → Create `[Feature]Entity` with business logic
3. **Infrastructure** → Create `[Feature]Repository` for data
4. **Presentation** → Create `[Feature]Component` for UI
5. **Export** → Add to barrel exports
6. **Use** → Import in pages/layouts

---

## 💡 Pro Tips

✅ Always start with the domain layer (business rules)  
✅ Never put business logic in components  
✅ Use interfaces (I[Feature]) for ports  
✅ Keep components dumb - pass data via props  
✅ Use design tokens instead of hardcoding colors  
✅ Create index.ts files for clean imports  
✅ One feature = One responsibility  

---

**Last Updated**: January 22, 2026  
**Status**: ✅ Ready to Use
