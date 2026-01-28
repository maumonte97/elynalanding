# ELYNA - Clean Architecture Implementation

## 📁 Architecture Overview

Este proyecto implementa una arquitectura limpia hexagonal (Clean Architecture) con Domain-Driven Design (DDD) y una organización basada en features.

### Estructura de Carpetas

```
src/
├── design-system/           # Sistema de diseño centralizado
│   ├── tokens.ts           # Tokens de color, tipografía, espaciado
│   ├── colors.css          # Variables CSS del sistema de diseño
│   └── index.ts            # Exports del design system
│
├── features/               # Features del dominio (crecimiento hacia abajo)
│   ├── header/             # Feature: Header
│   │   ├── domain/         # Lógica de negocio (DDD)
│   │   │   └── HeaderEntity.ts
│   │   ├── infrastructure/ # Adaptadores externos
│   │   │   └── HeaderRepository.ts
│   │   ├── presentation/   # Capa de presentación (UI)
│   │   │   ├── components/
│   │   │   │   └── HeaderComponent.tsx
│   │   │   └── index.ts
│   │   └── index.ts        # Barrel export
│   │
│   ├── [future-features]/  # Próximas features
│   │   ├── domain/
│   │   ├── infrastructure/
│   │   └── presentation/
│   │
│   └── index.ts            # Barrel export
│
└── shared/                 # Código compartido
    ├── hooks/              # React custom hooks
    ├── utils/              # Funciones utilitarias
    └── index.ts            # Barrel export
```

## 🏗️ Principios de Arquitectura

### 1. **Hexagonal Architecture (Ports & Adapters)**
- **Dominio**: Lógica de negocio independiente
- **Puertos**: Interfaces que definen contratos
- **Adaptadores**: Implementaciones específicas (React, API, BD)

### 2. **Domain-Driven Design (DDD)**
- **Entities**: Objetos con identidad única (`HeaderEntity`)
- **Value Objects**: Objetos inmutables sin identidad
- **Repositories**: Abstracciones de persistencia
- **Use Cases**: Lógica de aplicación

### 3. **Feature-Based Organization**
Cada feature crece verticalmente en su carpeta:
```
feature/
├── domain/         (lógica pura)
├── infrastructure/ (datos y APIs)
├── presentation/   (componentes UI)
└── application/    (use cases - próximo)
```

## 🎨 Design System

### Tokens de Diseño
Los tokens centralizados en `src/design-system/tokens.ts` incluyen:

- **Colores**: Primarios, neutrales, semánticos
- **Tipografía**: Sizes, weights, line heights
- **Espaciado**: Escala consistente (xs, sm, md, lg, xl, 2xl, 3xl, 4xl)
- **Border Radius**: Valores standardizados
- **Shadows**: Elevación visual
- **Breakpoints**: Responsive design

### Uso de Tokens

```typescript
import { colors, typography, spacing } from "@/src/design-system/tokens";

// En componentes
const backgroundColor = colors.primary.orange;
const fontSize = typography.fontSize.lg;
const padding = spacing.md;
```

### Variables CSS

Disponibles en `src/design-system/colors.css`:
```css
background-color: var(--color-primary-orange);
font-size: var(--font-size-lg);
padding: var(--spacing-md);
```

## 🔄 Flujo de Datos

```
User Interaction
    ↓
Presentation Component (React)
    ↓
Domain Entity (Business Logic)
    ↓
Repository Interface (Port)
    ↓
Infrastructure Repository (Adapter)
    ↓
Data Source (API, Database, etc.)
```

## 📦 Agregación de Features

### Feature Header (Implementada)
```
Ubicación: src/features/header/
Components: HeaderComponent
Domain: HeaderEntity
Repository: HeaderRepository
```

### Cómo Agregar Nueva Feature

1. Crear estructura de carpetas:
```bash
mkdir -p src/features/[feature-name]/{domain,infrastructure,presentation/components}
```

2. Crear Domain Entity:
```typescript
// src/features/[feature-name]/domain/[Feature]Entity.ts
export class [Feature]Entity {
  // Lógica de negocio
}
```

3. Crear Repository (Infrastructure):
```typescript
// src/features/[feature-name]/infrastructure/[Feature]Repository.ts
export class [Feature]Repository implements I[Feature]Repository {
  // Implementación
}
```

4. Crear Presentation Component:
```typescript
// src/features/[feature-name]/presentation/components/[Feature]Component.tsx
export const [Feature]Component: React.FC<Props> = (props) => {
  // Componente React
};
```

5. Exportar del feature:
```typescript
// src/features/[feature-name]/presentation/index.ts
export { [Feature]Component } from "./components/[Feature]Component";
export { [Feature]Entity } from "../../domain/[Feature]Entity";
```

6. Exportar de features:
```typescript
// src/features/index.ts
export * from "./[feature-name]/presentation";
```

## 🚀 Próximos Pasos

- [ ] Agregar layer Application con Use Cases
- [ ] Implementar más features (Hero, Footer, Navigation)
- [ ] Agregar tests con arquitectura limpia
- [ ] Implementar integración de API
- [ ] Theme system (light/dark mode)
- [ ] Storybook para design system
- [ ] Error handling y logging

## 📚 Referencias

- [Clean Architecture](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
- [Hexagonal Architecture](https://www.happycoders.eu/software-architecture/hexagonal-architecture/)
- [Domain-Driven Design](https://martinfowler.com/bliki/DomainDrivenDesign.html)
- [Feature-Based Architecture](https://www.scalablecss.com/feature-based-architecture/)
