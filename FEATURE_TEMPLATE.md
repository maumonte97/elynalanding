/**
 * Feature Template
 * Use this template to create new features following Clean Architecture + DDD
 * 
 * Steps:
 * 1. Copy this file to: src/features/[feature-name]/
 * 2. Replace [Feature] with your feature name (e.g., Hero, Footer, Navigation)
 * 3. Implement domain logic, repository, and components
 * 4. Export from src/features/[feature-name]/presentation/index.ts
 * 5. Update src/features/index.ts with the new export
 */

// ============================================================
// 1. DOMAIN LAYER - Business Logic (Pure TypeScript)
// ============================================================

// File: src/features/[feature-name]/domain/[Feature]Entity.ts

export interface I[Feature]Props {
  // Define your data structure
}

export class [Feature]Entity {
  constructor(readonly data: I[Feature]Props) {}

  static create(props: I[Feature]Props): [Feature]Entity {
    return new [Feature]Entity(props);
  }

  // Add domain methods for business logic
}

// ============================================================
// 2. INFRASTRUCTURE LAYER - External Adapters
// ============================================================

// File: src/features/[feature-name]/infrastructure/[Feature]Repository.ts

import type { I[Feature]Props } from "../domain/[Feature]Entity";

export interface I[Feature]Repository {
  get[Feature](): Promise<I[Feature]Props>;
}

export class [Feature]Repository implements I[Feature]Repository {
  async get[Feature](): Promise<I[Feature]Props> {
    // Implementation: fetch from API, database, etc.
    return {};
  }
}

// ============================================================
// 3. PRESENTATION LAYER - React Components
// ============================================================

// File: src/features/[feature-name]/presentation/components/[Feature]Component.tsx

import React from "react";
import type { I[Feature]Props } from "../../domain/[Feature]Entity";

interface [Feature]ComponentProps extends I[Feature]Props {
  className?: string;
}

export const [Feature]Component: React.FC<[Feature]ComponentProps> = (props) => {
  return (
    <div className={props.className}>
      {/* Your component JSX */}
    </div>
  );
};

export default [Feature]Component;

// ============================================================
// 4. FEATURE EXPORTS
// ============================================================

// File: src/features/[feature-name]/presentation/index.ts

// export { [Feature]Component } from "./components/[Feature]Component";
// export type { I[Feature]Props } from "../domain/[Feature]Entity";
// export { [Feature]Entity } from "../domain/[Feature]Entity";
// export { [Feature]Repository } from "../infrastructure/[Feature]Repository";

// File: src/features/index.ts
// Add: export * from "./[feature-name]/presentation";

// ============================================================
// KEY PRINCIPLES
// ============================================================

/*
✓ DOMAIN LAYER (domain/)
  - Pure TypeScript/JavaScript
  - No external dependencies
  - Contains business logic and rules
  - Defined through Entities, Value Objects, Repositories (interface)

✓ INFRASTRUCTURE LAYER (infrastructure/)
  - Implements domain interfaces (Repositories)
  - Handles external connections (API, DB, file system)
  - Should not contain business logic
  - Can import from domain, but domain shouldn't know about it

✓ PRESENTATION LAYER (presentation/)
  - React components only
  - Should be "dumb" - receive data via props
  - No business logic beyond UI state
  - Uses design tokens and system

✓ GROWTH
  - Each feature grows DOWNWARD from presentation
  - New features start simple and scale with requirements
  - Use sub-folders for complex features
  
✓ COMMUNICATION FLOW
  Component → Domain Entity → Repository Interface → Infrastructure Adapter
*/
