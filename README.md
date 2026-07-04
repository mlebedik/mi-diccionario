# Mi Diccionario

A personal Spanish vocabulary tracker and quiz app. Save words as you learn them, filter by
category, and quiz yourself on English → Spanish translation with instant, accent-tolerant grading.

Originally prototyped as a Claude artifact (plain HTML/CSS/JS); this version is rebuilt with a
standard modern front-end stack so it can run, and be tested, like a real project.

## Tech stack

- **React 18** + **TypeScript** (strict mode)
- **Vite** for dev server and build
- **CSS Modules** for scoped component styling
- **Vitest** + **React Testing Library** for unit and component tests
- **ESLint** for linting
- Data persists in the browser via `localStorage` (no backend required)

## Getting started

```bash
npm install
npm run dev       # start the dev server
npm run build     # type-check and produce a production build in dist/
npm run test      # run the test suite once
npm run test:watch
npm run lint
```

## Project structure

```
src/
  components/       # Presentational + container components
  hooks/
    useVocabulary.ts # Owns vocab list + quiz stats, persists to localStorage
  utils/
    text.ts          # Accent/case-insensitive answer grading, with tests
  data/
    seedWords.ts      # Starter vocabulary
  types.ts           # Shared TypeScript types
```

## Notable design decisions

- **Answer grading is a pure function** (`gradeAnswer` in `utils/text.ts`), separated from the
  Quiz component so it's independently unit-testable without rendering anything.
- **State lives in one hook** (`useVocabulary`) rather than scattered `useState` calls across
  components, so persistence logic has a single source of truth.
- **CSS Modules** keep styles scoped per component while sharing design tokens (colors, fonts)
  through CSS custom properties defined once in `styles/tokens.css`.

## Possible next steps

- Swap `localStorage` for a real backend (e.g. Supabase/Firebase) to sync across devices.
- Add end-to-end tests (Playwright/Cypress) covering the full add-word → quiz → persistence flow.
- Add a spaced-repetition algorithm that prioritizes words you get wrong more often.
