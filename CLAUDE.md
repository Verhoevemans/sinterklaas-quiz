# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Full-stack Sinterklaas Quiz application:
- **Frontend**: Angular 20.3 with zoneless change detection, signals, and standalone components (in `/client` folder)
- **Backend**: Node.js + Express.js + Socket.io + MongoDB (in `/server` folder)

## Development Commands

### Frontend (Angular)
```bash
# Start development server (http://localhost:4200)
cd client && npm start

# Build for production
cd client && npm run build

# Run unit tests (Karma + Jasmine)
cd client && npm test

# Generate new component
cd client && ng generate component component-name

# Format code (Prettier configured)
cd client && npx prettier --write .
```

### Backend (Node.js)
```bash
# Start development server (http://localhost:3000)
cd server && npm run dev

# Seed database with initial questions
cd server && npm run seed

# Build for production
cd server && npm run build
```

**Important**: See `server/SERVER_ARCHITECTURE.md` for backend architecture guidelines, folder structure, and coding conventions.

## Architecture

**Entry Point**: `client/src/main.ts` bootstraps the application with `App` component from `client/src/app/app.component.ts`

**Configuration**: `client/src/app/app.config.ts` provides:
- Zoneless change detection
- Browser global error listeners
- Router configuration

**Routing**: Defined in `client/src/app/app.routes.ts`

**Component Structure**:
- Components use separate files: `name.component.ts`, `name.component.html`, `name.component.css`
- All components are standalone with explicit imports
- Use signals (from `@angular/core`) for reactive state

## Prettier Configuration

Code formatting rules in package.json:
- Print width: 100 characters
- Single quotes preferred
- Angular parser for HTML files

## TypeScript Best Practices
- Use strict type checking
- Always use explicit type annotations with `:` and `<>` notations (e.g., `signal<string>('')`, `public foo: string = 'bar'`) on class members
- Always use explicit access modifiers (`public`, `private`, `protected`) on class members
- Avoid the `any` type; use `unknown` when type is uncertain

## Angular Best Practices
- Always use standalone components over NgModules
- Must NOT set `standalone: true` inside Angular decorators. It's the default.
- Use signals for state management
- Implement lazy loading for feature routes
- Do NOT use the `@HostBinding` and `@HostListener` decorators. Put host bindings inside the `host` object of the `@Component` or `@Directive` decorator instead

## Components
- Keep components small and focused on a single responsibility
- Use `input()` and `output()` functions instead of decorators
- Use `computed()` for derived state
- Prefer inline templates for small components
- Do NOT use `ngClass`, use `class` bindings instead
- Do NOT use `ngStyle`, use `style` bindings instead

## Forms
- Always use Reactive Forms (`FormGroup`, `FormControl`) instead of template-driven forms with `ngModel`
- For simple button interactions without forms, `ngModel` is acceptable
- Import `ReactiveFormsModule` when using reactive forms

## State Management
- Use signals for local component state
- Use `computed()` for derived state
- Keep state transformations pure and predictable
- Do NOT use `mutate` on signals, use `update` or `set` instead

## Templates
- Keep templates simple and avoid complex logic
- Use native control flow (`@if`, `@for`, `@switch`) instead of `*ngIf`, `*ngFor`, `*ngSwitch`
- Use the async pipe to handle observables
- Use built in pipes and import pipes when being used in a template, learn more https://angular.dev/guide/templates/pipes#

## Services
- Design services around a single responsibility
- Use the `providedIn: 'root'` option for singleton services
- Use the `inject()` function instead of constructor injection

## Folder Structure and Naming Conventions

**Folders are organized by functionality**, not by type, as much as possible. Instead of creating type-based folders like `/services`, `/guards`, or `/pipes`, co-locate files with the feature they belong to. 
If this is not possible because files have a generic purpose and don't fit well under existing functionality based folders, add the files under the generic 'shared' folder. 

Examples:
- Admin auth service and guard live in `pages/admin/` alongside the admin components
- Game services (api, socket, game-state) live in `shared/services/` at the app level since they are shared across multiple game-related pages

**Filenames must indicate the file type** using a `.type.ts` suffix pattern:
- Components: `home.component.ts` / `home.component.html` / `home.component.css`
- Services: `game-state.service.ts`
- Guards: `admin-auth.guard.ts`
- Routes: `admin.routes.ts`
- Models: `player.model.ts`
- Config: `app.config.ts`

## CSS Conventions

### CSS Nesting
Use native CSS nesting to group a block's states, children, and modifiers together. Never repeat the parent selector in separate flat rules.

```css
/* Correct */
.option-button {
  /* base styles */

  &:hover:not(:disabled) { ... }
  &:disabled { cursor: not-allowed; }

  &.correct {
    border-color: var(--color-correct);
    & .option-letter { background: var(--color-correct); }
  }

  & .option-text { flex: 1; }
}

/* Wrong — do not do this */
.option-button { ... }
.option-button:hover:not(:disabled) { ... }
.option-button.correct { ... }
.option-button.correct .option-letter { ... }
```

### No inline styles
Never use the `style` attribute on HTML elements. Put all styles in the appropriate (S)CSS partial under `client/src/app/styling/` or in a component's own stylesheet. The only exception is Angular property bindings that drive dynamic runtime values (e.g. `[style.width]="pct + '%'"` for a progress bar).

### Shared styles go in `styles.scss`
If a class is used in two or more components, define it in a partial under `client/src/app/styling/` (forwarded via `index.scss`), not in component files. Component stylesheets only contain overrides or layout that is specific to that one component.

## Coding Style guide
Here is a link to the most recent Angular style guide https://angular.dev/style-guide

## Resources
Here are some links to the essentials for building Angular applications. Use these to get an understanding of how some of the core functionality works

https://angular.dev/essentials/components   
https://angular.dev/essentials/signals  
https://angular.dev/essentials/templates   
https://angular.dev/essentials/dependency-injection   

