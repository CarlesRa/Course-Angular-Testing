# AGENTS.md — Angular Testing In Depth

This is a course companion repo (Angular University). Angular 21, standalone components (no NgModules), Vitest test runner, Express backend.

## Commands

| Command | Purpose |
|---------|---------|
| `npm start` / `ng serve` | Dev server on port 4200; proxies `/api` to backend on port 9000 |
| `npm test` / `ng test` | Run Vitest tests (via `@angular/build:unit-test`) |
| `npm run server` | Start Express backend on port 9000 |
| `npm run build` / `ng build` | Production build |

## Testing

- **Framework**: Vitest (not Karma/Jasmine). Import helpers from `vitest`: `describe`, `it`, `expect`, `vi`, `beforeEach`.
- **Config**: `vitest-base.config.ts` — `globals: false` (always import from vitest), `environment: jsdom`, `restoreMocks/clearMocks/mockReset: true`.
- **Test files**: `src/**/*.spec.ts` per `tsconfig.spec.json`.
- **Angular TestBed**: Use `@angular/core/testing` (`TestBed`, `ComponentFixture`). Components are standalone — import them directly in `TestBed.configureTestingModule({ imports: [...] })`.
- **HTTP mocking**: `HttpTestingController` from `@angular/common/http/testing`.
- **Test utilities**: `src/app/testing/testing-data.ts` (factory `createCourse()`, mock data `MOCK_COURSES`, `MOCK_LESSONS`, `MOCK_TABS`) and `src/app/testing/testing-utils.ts` (`clickButton`, `getTableContent`).
- **Test data from server**: `src/app/common/setup-test-data.ts` imports `COURSES` from `server/db-data`.

## Architecture

- **Entrypoint**: `src/main.ts` bootstraps `App` standalone component with `appConfig`.
- **Routing**: `src/app/app.routes.ts` — `/courses`, `/courses/:id`, `/about`.
- **Services**: `CoursesService` in `src/app/services/courses.service.ts` — uses signals + `HttpClient`, returns promises via `firstValueFrom`.
- **Backend**: Express server in `server/server.ts`, routes on port 9000: `GET /api/courses`, `GET /api/courses/:id`, `GET /api/lessons`, `PUT /api/courses/:id`.

## Code style

- Prettier (config in `package.json`): single quotes, printWidth 100.
- EditorConfig: 2-space indent, UTF-8.
- SCSS for component styles.
- TypeScript strict mode on.
