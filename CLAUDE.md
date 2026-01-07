# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **pnpm monorepo** frontend framework built with React 18, TypeScript, and Ant Design. It supports both PC and mobile platforms with a unified form schema system. The core is `ui-components` (UI library) and `packages` (utilities); `bs-components` (business components) and `apps` are developed based on requirements.

**Technology Stack:**
- Build: Rsbuild
- UI: Ant Design (PC), Ant Design Mobile (mobile)
- Package Manager: pnpm 9+

## Package Naming Convention

All packages use the `@coding-web/*` namespace:

```
@coding-web/root          # Root package
@coding-web/ui-types      # Shared type definitions
@coding-web/ui-pc         # PC UI components
@coding-web/ui-mobile     # Mobile UI components (TODO)
@coding-web/utils         # Utility functions
@coding-web/api           # HTTP client (Axios)
@coding-web/form-core     # Form core logic
@coding-web/salary-pc     # Salary business module (PC)
@coding-web/user-pc       # User business module (PC)
@coding-web/app-pc        # PC application
```

## Common Commands

```bash
# Development
pnpm --filter @coding-web/app-pc dev
pnpm dev:pc                           # alias

# Building
pnpm build:pc                         # Build PC app
pnpm build:all                        # Build all apps
pnpm build:ui                         # Build UI components
pnpm build:bs                         # Build business components
pnpm build:packages                   # Build packages

# Linting & Formatting
pnpm lint                             # ESLint
pnpm format                           # Prettier
pnpm type-check                       # TypeScript check

# Install dependencies
pnpm install                          # Install all workspace dependencies
```

## Monorepo Architecture

```
apps/                    # Applications (entry points)
  └── app-pc/            # Depends on: bs-modules, ui-pc, packages

bs-components/           # Business modules (independent packages)
  ├── salary-pc/         # Depends on: ui-pc, ui-types, packages
  └── user-pc/           # Depends on: ui-pc, ui-types, packages

ui-components/           # UI component library
  ├── ui-types/          # Type definitions (no dependencies)
  ├── ui-pc/             # PC UI components (depends on: ui-types, antd)
  └── ui-mobile/         # Mobile UI components (depends on: ui-types, antd-mobile)

packages/                # Utility libraries
  ├── utils/             # Utility functions
  ├── api/               # HTTP client (Axios)
  └── form-core/         # Form core logic
```

**Dependency Direction:** `apps → bs-components → ui-components → packages` (one-way, no circular dependencies)

## Import Pattern

**Always use `@coding-web/*` package names for cross-package imports:**

```typescript
// ✅ Correct
import { Form } from '@coding-web/ui-pc';
import type { FormSchema } from '@coding-web/ui-types';
import { http } from '@coding-web/api';

// ❌ Wrong - don't use aliases or relative paths
import { Form } from '@ui-pc';
import { Form } from '../../ui-components/ui-pc/src';
```

**For internal module imports (within a package):**
- Use relative paths: `import { foo } from './bar'`
- Or configure a `@/` alias in tsconfig (package-specific)

## Adding Workspace Dependencies

In `package.json`, use `workspace:*` for internal dependencies:

```json
{
  "name": "@coding-web/app-pc",
  "dependencies": {
    "@coding-web/ui-pc": "workspace:*",
    "@coding-web/ui-types": "workspace:*",
    "@coding-web/utils": "workspace:*"
  }
}
```

After modifying dependencies, run `pnpm install` to update links.

## Form System Architecture (Core Feature)

The form system uses a **three-layer component architecture**:

```
Form Component (Schema renderer)
  ├── Renders FormXxx components based on schema
  └── Exposes FormRef for control

FormXxx Components (Form field wrappers)
  ├── Wraps Form.Item around base components
  └── Handles name, label, rules, etc.

Base Components (UI wrappers)
  └── Wraps Ant Design components
```

### Type Definitions (ui-types/src/form/)

- `base.ts` - Base component Props (inherited from antd)
- `field.ts` - Form field component Props (FormXxx)
- `schema.ts` - Schema types and FormRef interface

### Creating a New Form Field Type

1. **Add types** in `ui-types/src/form/`:
   - `base.ts`: Export antd Props
   - `field.ts`: Add `FormXxxProps extends FormFieldProps`
   - `schema.ts`: Add type to `FieldType`

2. **Create components** in `ui-pc/src/`:
   - `Xxx/Xxx.tsx`: Base component (wrap antd)
   - `FormXxx/FormXxx.tsx`: Form wrapper (wrap Form.Item)
   - Export from both `index.ts` files

3. **Register** in `ui-pc/src/Form/Form.tsx`:
   - Add to `FIELD_COMPONENTS` mapping

4. **Export** from `ui-pc/src/index.ts`

### Schema Example

```typescript
import { Form } from '@coding-web/ui-pc';
import type { FormSchema } from '@coding-web/ui-types';

const schema: FormSchema = {
  formProps: { layout: 'horizontal' },
  fields: [
    {
      type: 'input',
      name: 'username',
      label: 'Username',
      required: true,
      props: { placeholder: 'Enter username' }
    },
    {
      type: 'select',
      name: 'role',
      label: 'Role',
      props: {
        options: [
          { label: 'Admin', value: 'admin' }
        ]
      }
    }
  ],
  actions: {
    onSubmit: (values) => console.log(values)
  }
};

<Form schema={schema} />
```

## Creating a New Business Module

1. Create directory: `bs-components/{module}-pc/`
2. Initialize `package.json`:
   ```json
   {
     "name": "@coding-web/{module}-pc",
     "dependencies": {
       "@coding-web/ui-pc": "workspace:*",
       "@coding-web/ui-types": "workspace:*"
     }
   }
   ```
3. Develop components in `src/`
4. Export from `src/index.ts`
5. Add as dependency in `apps/app-pc/package.json`

## Tsconfig Project References

This monorepo uses TypeScript project references. Each package has a `tsconfig.json` with:
- `extends: "../../tsconfig.base.json"`
- `composite: true`
- `references: []` for workspace dependencies

Do not use `paths` for cross-package imports - use `@coding-web/*` package names instead.

## Build System

- **Rsbuild** for apps (apps/app-pc/rsbuild.config.ts)
- No alias configuration needed - package imports work via workspace protocol
- For library packages, `main` and `types` point to source (`.ts` files) for direct imports

## Package Manager

- **pnpm 9+** required
- Use `pnpm --filter <package-name>` to run commands in specific packages
- Workspace protocol (`workspace:*`) automatically links internal dependencies
