# Repository Guidelines

## Project Rules

- Use existing components and follow the project's TypeScript conventions.
- Do not add dependencies without prior approval.
- Add a regression test when fixing a bug.
- After changes, run `npm run lint` and `npm run checkTs`.
- In the final response, list the files changed and the results of the checks.
- Do not change code unrelated to the task.

## Project Structure & Module Organization

This is a Next.js application using React and TypeScript. Routes and layouts live in `src/app/`; reusable UI and feature components are in `src/components/`. Shared hooks, utilities, types, and configuration live in `src/hooks/`, `src/utils/`, `src/types/`, and `src/config.ts`. Static images and other assets belong in `public/`. Tests are colocated with the code they cover, such as `src/utils/shareCat.test.ts`. The API client in `src/client/` is generated from OpenAPI; regenerate it using the command in `README.md` instead of editing generated files manually.

## Build, Test, and Development Commands

Use Node.js 24 and pnpm 10, as specified in `package.json`.

- `pnpm install` installs dependencies using the lockfile.
- `pnpm dev` starts the development server at `http://localhost:3000`.
- `pnpm build` creates a production build; `pnpm start` serves it.
- `pnpm checkTs` checks TypeScript without emitting files.
- `pnpm lint` runs ESLint; `pnpm verify` runs type checking, linting, and the build.
- `node --test src/utils/shareCat.test.ts` runs the existing Node test.

## Coding Style & Naming Conventions

Follow the surrounding TypeScript and React code: four-space indentation, single quotes, semicolons, and functional components. Use PascalCase for components and component directories, camelCase for functions, hooks, and utility files, and `use` prefixes for hooks. Prefer the `@/` alias for imports from `src/` where appropriate. ESLint uses the Next.js configuration and excludes the generated client. Run `pnpm lint` before submitting changes.

## Testing Guidelines

Tests use the built-in `node:test` runner and `node:assert/strict`. Name tests `*.test.ts` and place them beside the implementation. Run relevant tests directly with `node --test <path>`; there is no test script or coverage threshold configured. Add focused tests for behavior changes where practical, and run `pnpm verify` for broader validation.

## Commit & Pull Request Guidelines

Recent commits use short, lowercase, imperative descriptions such as `fix avatar render`. Keep each subject specific to the change. Pull requests should explain the problem and solution, list checks run, and link any related issue. Include screenshots for visible interface changes and note any configuration or API changes.

## Configuration

Copy `.env.local.example` to `.env.local` and set the API and image storage URLs for your environment. Do not commit local environment files or secrets. Variables prefixed `NEXT_PUBLIC_` are exposed to the browser.
