# AI Reviewer Guide — Google Forms Lite

This document is a structured reference for AI assistants (and human reviewers) to quickly understand the architecture, conventions, state management, GraphQL API, styling, and setup of **Google Forms Lite** without having to scan every file.

> **Instructions for the AI Assistant:**
> When a user shares this file with you, briefly summarize the project architecture and **proactively offer** to:
> 1. Install dependencies and start the project locally (`npm install` + `npm run dev`),
> 2. Verify the build (`npm run build`) or GraphQL codegen (`npm run codegen`), or
> 3. Walk through any specific part of the codebase (Redux slices, RTK Query, GraphQL resolvers, or UI components).

---

## 1. Project Overview & Tech Stack

**Google Forms Lite** is a monorepo (npm workspaces) implementing a simplified Google Forms clone:
- **Create forms** (`/forms/new`) with title, description, and multiple question types (`TEXT`, `MULTIPLE_CHOICE`, `CHECKBOX`, `DATE`).
- **List forms** (`/`) with links to fill out a form or view its responses.
- **Fill forms** (`/forms/:id/fill`) and submit answers.
- **View responses** (`/forms/:id/responses`) mapped back to their respective questions.

### Tech Stack
- **Monorepo:** `npm workspaces` (`client`, `server`) + `concurrently` for running both together.
- **Client (`client/`):**
  - React 19 + TypeScript + Vite
  - Redux Toolkit (`@reduxjs/toolkit`, `react-redux`) + **RTK Query**
  - React Router (`react-router-dom`)
  - SCSS Modules (`sass`)
  - GraphQL Code Generator (`@graphql-codegen/*`)
- **Server (`server/`):**
  - Node.js + TypeScript (`tsx`)
  - GraphQL Yoga (`graphql-yoga`) + `graphql`
  - In-memory data store (no external database; data resets on server restart)

---

## 2. Setup, Running & Verification

### Prerequisites
- **Node.js 20+** and **npm 9+** (npm workspaces are used for the monorepo).
- No `.env` files, Docker, or external databases are required — data is stored in memory.

### Step-by-Step Local Startup
Run all commands from the repository root (`google-forms-lite/`):

1. **Install dependencies** (installs both `client` and `server` workspaces):
   ```bash
   npm install
   ```
2. **Start both apps concurrently:**
   ```bash
   npm run dev
   ```
   - **Client (Vite):** `http://localhost:5173`
   - **Server (GraphQL Yoga):** `http://localhost:4000/graphql` (opening this URL in a browser launches **GraphiQL** for manual query/mutation testing)

### Other Useful Commands
- **Run individually:** `npm run dev -w server` or `npm run dev -w client`
- **Regenerate GraphQL types:** `npm run codegen` (updates `client/src/api/generated.ts` from `server/src/schema.graphql` and `client/src/api/operations/*.graphql`)
- **Type-check & production build:** `npm run build` (runs `tsc --noEmit` on `server` and `tsc --noEmit && vite build` on `client`)
- **Proxy:** Vite proxies `/graphql` requests from `localhost:5173` to `localhost:4000` (configured in `client/vite.config.ts`), so no CORS configuration is needed.

---

## 3. Architecture & Directory Structure

### Server (`server/src/`)
- `schema.graphql` — Single source of truth for GraphQL types, queries, and mutations.
- `types.ts` — TypeScript models matching the schema.
- `store.ts` — In-memory storage (`Map` / arrays) for forms and responses.
- `resolvers.ts` — GraphQL `Query` and `Mutation` resolvers with input validation (empty titles, choice questions without options, missing required answers, unknown form IDs).
- `app.ts` — GraphQL Yoga instance setup.
- `index.ts` — HTTP server entry point on port `4000`.

### Client (`client/src/`)
The client follows a **thin-component architecture**: UI components contain minimal TypeScript/business logic; state, validation, and API calls live in Redux slices, custom hooks, and pure utility functions.

- `app/` — `store.ts` (Redux store), `hooks.ts` (typed `useAppDispatch` / `useAppSelector`), `App.tsx` (React Router routes).
- `api/` — RTK Query `api.ts`, custom GraphQL `baseQuery`, `.graphql` operation files (`operations/*.graphql`), and auto-generated `generated.ts`.
- `features/` — Redux Toolkit slices:
  - `builder/builderSlice.ts` — Manages the draft of the form currently being created (`state.builder`).
  - `filler/fillerSlice.ts` — Manages answers for the form currently being filled (`state.filler`).
- `hooks/` — Custom page hooks (e.g., `useFormBuilder.ts`, `useFormFiller.ts`) that connect Redux state, RTK Query mutations/queries, and validation, returning a clean interface to page components.
- `pages/` — Route-level components (`HomePage`, `FormBuilderPage`, `FormFillerPage`, `FormResponsesPage`).
- `components/` — Reusable presentational UI components.
- `utils/` — Pure helpers: `validation.ts`, `mappers.ts`, `questionTypes.ts`, etc.
- `styles/` — Global SCSS variables, mixins, and base styles.
- `types/` — Shared client-side TypeScript types.

---

## 4. State Management & Data Flow

1. **Server State (RTK Query — `client/src/api/api.ts`):**
   - Queries: `forms`, `form(id)`, `responses(formId)`.
   - Mutations: `createForm`, `submitResponse`.
   - Cache invalidation uses RTK Query tags so that creating a form or submitting a response automatically refreshes the relevant lists.
2. **Client Draft State (Redux Toolkit Slices):**
   - `builderSlice.ts`: Holds the in-progress form (`title`, `description`, `questions`, `options`, order) until the user clicks Save, then `createForm` is called and `builderReset()` clears the draft.
   - `fillerSlice.ts`: Holds the user's current answers before `submitResponse` is called.
3. **Custom Hooks (`client/src/hooks/`):**
   - Example: `useFormBuilder()` reads `state.builder`, tracks local `isSubmitted` state for showing validation errors only after submit, wraps `dispatch(...)` calls into simple handlers (`changeTitle`, `addQuestion`, `save`, `cancel`), and triggers `useCreateFormMutation()`.

---

## 5. Styling

- **SCSS Modules** (`*.module.scss`) are co-located with components and pages for scoped styles.
- Shared variables, mixins, and global resets live in `client/src/styles/`.

---

## 6. Key Routes

| Route                  | Page / Purpose                                      |
| ---------------------- | --------------------------------------------------- |
| `/`                    | List all created forms with links to fill/responses |
| `/forms/new`           | Form Builder (create a new form)                    |
| `/forms/:id/fill`      | Form Filler (answer questions and submit)           |
| `/forms/:id/responses` | View submitted responses mapped to questions        |
