# Roozchino

[![CI](https://github.com/Negarhe/Roozchino/actions/workflows/ci.yml/badge.svg)](https://github.com/Negarhe/Roozchino/actions/workflows/ci.yml)

A Persian-first, right-to-left task management application designed
to help users organize their daily tasks and manage their time.

## Project Status

Roozchino is currently under active development.

The initial application structure, development tooling, testing
infrastructure, and continuous integration pipeline are in place.

## Features

### Implemented

- Persian and right-to-left (RTL) interface
- Light and dark themes
- Application routing
- Task title validation
- Centralized design tokens
- Automated unit and component testing
- End-to-end and accessibility testing
- Continuous integration with GitHub Actions

### Planned

- Task creation, editing, and deletion
- Task completion and filtering
- Due dates and scheduling
- Local data persistence
- Responsive navigation
- Reusable UI components
- Offline functionality

## Tech Stack

| Category               | Technology            |
| ---------------------- | --------------------- |
| UI Library             | React                 |
| Language               | TypeScript            |
| Build Tool             | Vite                  |
| Styling                | Tailwind CSS          |
| UI Primitives          | Radix UI              |
| Icons                  | Lucide React          |
| Routing                | React Router          |
| State Management       | Zustand               |
| Validation             | Zod                   |
| Typography             | Estedad               |
| Linting                | ESLint                |
| Formatting             | Prettier              |
| Unit Testing           | Vitest                |
| Component Testing      | React Testing Library |
| End-to-End Testing     | Playwright            |
| Accessibility Testing  | axe-core              |
| Continuous Integration | GitHub Actions        |

## Architecture

Roozchino follows a lightweight, feature-based architecture.

The application is designed around a local-first approach, with
clear separation between application setup, feature logic,
shared resources, and infrastructure.

Local data persistence using IndexedDB and Dexie is planned
for a future development phase.

## Prerequisites

The project requires the following versions:

| Tool    | Version |
| ------- | ------- |
| Node.js | 26.7.0  |
| npm     | 11.19.0 |

The required Node.js version is also specified in `.nvmrc`.

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Negarhe/Roozchino.git
cd Roozchino
```

### 2. Configure Node.js

If you use nvm:

```bash
nvm install
nvm use
```

Install the required npm version:

```bash
npm install --global npm@11.19.0
```

### 3. Install dependencies

```bash
npm ci
```

### 4. Install the Playwright browser

```bash
npx playwright install chromium
```

On Linux, install the required system dependencies as well:

```bash
npx playwright install --with-deps chromium
```

### 5. Start the development server

```bash
npm run dev
```

Open the URL displayed in the terminal.

## Project Structure

```text
Roozchino/
├── .github/
│   └── workflows/
│       └── ci.yml
├── e2e/
│   ├── accessibility.spec.ts
│   └── app.spec.ts
├── src/
│   ├── app/
│   │   ├── styles/
│   │   ├── App.tsx
│   │   ├── AppRoutes.tsx
│   │   ├── AppRoutes.test.tsx
│   │   └── useUiStore.ts
│   ├── features/
│   │   └── tasks/
│   │       └── schemas/
│   ├── infrastructure/
│   ├── shared/
│   ├── test/
│   │   └── setup.ts
│   └── main.tsx
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── playwright.config.ts
├── tsconfig.json
└── vite.config.ts
```

| Directory            | Responsibility                                   |
| -------------------- | ------------------------------------------------ |
| `src/app`            | Application setup, routing, themes, and UI state |
| `src/features`       | Feature-specific logic and components            |
| `src/shared`         | Reusable components and utilities                |
| `src/infrastructure` | Storage and external integrations                |
| `src/test`           | Shared testing configuration                     |
| `e2e`                | End-to-end and accessibility tests               |
| `.github/workflows`  | Continuous integration workflows                 |

## Available Scripts

| Command                   | Description                             |
| ------------------------- | --------------------------------------- |
| `npm run dev`             | Start the development server            |
| `npm run build`           | Create a production build               |
| `npm run preview`         | Preview the production build            |
| `npm run typecheck`       | Check TypeScript types                  |
| `npm run lint`            | Check for ESLint errors and warnings    |
| `npm run lint:fix`        | Automatically fix supported lint issues |
| `npm run format`          | Format project files with Prettier      |
| `npm run format:check`    | Verify code formatting                  |
| `npm test`                | Run unit and component tests            |
| `npm run test:watch`      | Run tests in watch mode                 |
| `npm run test:coverage`   | Generate test coverage reports          |
| `npm run test:e2e`        | Run browser and accessibility tests     |
| `npm run test:e2e:report` | Open the Playwright HTML report         |
| `npm run check`           | Run all required project checks         |

## Testing

### Unit and Component Tests

Vitest and React Testing Library are used to test application
logic and React components.

```bash
npm test
```

### Code Coverage

Coverage reports are generated using the V8 coverage provider.

```bash
npm run test:coverage
```

The HTML report is available at:

```text
coverage/index.html
```

### End-to-End Tests

Playwright runs browser tests using Chromium.

```bash
npm run test:e2e
```

View the latest test report:

```bash
npm run test:e2e:report
```

### Accessibility Tests

Automated accessibility checks are performed using axe-core
through Playwright.

These checks are part of the end-to-end test suite.
Manual accessibility testing is also necessary.

## Continuous Integration

GitHub Actions runs automatically on every push to `main`.

The workflow installs project dependencies and Chromium before
running the following checks:

1. Code formatting
2. ESLint
3. TypeScript
4. Unit and component tests
5. End-to-end and accessibility tests
6. Production build

Run the same project checks locally:

```bash
npm run check
```

## Development Guidelines

### Code Style

- Use TypeScript with strict mode enabled.
- Use single quotes.
- Omit semicolons.
- Use two spaces for indentation.
- Follow the project's ESLint and Prettier configuration.
- Preserve RTL and accessibility support.

### Naming Conventions

- Use PascalCase for React components.
- Use camelCase for functions and variables.
- Prefix React hooks with `use`.
- Use `.test.ts` or `.test.tsx` for unit and component tests.
- Use `.spec.ts` for end-to-end tests.

### Git Workflow

Development currently takes place directly on `main`.

Before committing changes, run:

```bash
npm run check
```

Use descriptive commit messages following the Conventional
Commits format.

Examples:

```text
feat: add task creation form
fix: correct task title validation
test: add task component tests
chore: update development dependencies
docs: update project documentation
ci: improve automated project checks
```

Verify the GitHub Actions workflow after pushing changes.
