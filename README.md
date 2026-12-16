# Google Forms Lite

> **Using an AI assistant to review this project?** Feed it [AI_GUIDE.md](./AI_GUIDE.md) — a structured walkthrough covering the architecture, state management, GraphQL API, styling, and setup.

A simplified Google Forms clone: create forms, fill them in and view responses.

- **client** — React + TypeScript + Redux Toolkit (RTK Query) + React Router + SCSS modules (Vite)
- **server** — Node.js + GraphQL (graphql-yoga) with an in-memory store

## Requirements

- Node.js 20+
- npm 9+ (npm workspaces are used for the monorepo)

## Getting started

```bash
npm install
npm run dev
```

`npm run dev` starts both apps at the same time:

| App    | URL                             |
| ------ | ------------------------------- |
| Client | http://localhost:5173           |
| Server | http://localhost:4000/graphql   |

The client proxies `/graphql` requests to the server (see `client/vite.config.ts`), so no CORS setup is needed.
Opening http://localhost:4000/graphql in a browser shows GraphiQL for trying queries by hand.

Data is stored in memory and is lost when the server restarts.

## Scripts

Run from the repository root:

| Command           | What it does                                                    |
| ----------------- | --------------------------------------------------------------- |
| `npm run dev`     | Starts server and client together (concurrently)                |
| `npm run codegen` | Regenerates TypeScript types from the GraphQL schema            |
| `npm run build`   | Type-checks the server and builds the client                    |

Each app can also be run separately: `npm run dev -w server`, `npm run dev -w client`.

## Project structure

```
google-forms-lite/
├── package.json              workspaces + root scripts
├── server/
│   └── src/
│       ├── schema.graphql    GraphQL schema (single source of truth)
│       ├── types.ts          TypeScript models
│       ├── store.ts          in-memory store
│       ├── resolvers.ts      queries and mutations
│       ├── app.ts            yoga app setup
│       └── index.ts          HTTP server entry
└── client/
    ├── codegen.ts            GraphQL Code Generator config
    └── src/
        ├── api/              RTK Query api, base query, .graphql operations, generated types
        ├── app/              store, typed hooks, routes
        ├── features/         Redux slices (form builder, form filler)
        ├── hooks/            page logic (useFormBuilder, useFormFiller, ...)
        ├── utils/            validation, mappers, helpers
        ├── components/       presentational components
        ├── pages/            route pages
        ├── styles/           SCSS variables, mixins, global styles
        └── types/            shared client types
```

## How it works

### GraphQL API

Queries: `forms`, `form(id)`, `responses(formId)`.
Mutations: `createForm(title, description, questions)`, `submitResponse(formId, answers)`.

Question types: `TEXT`, `MULTIPLE_CHOICE`, `CHECKBOX`, `DATE`.
An answer is `{ questionId, values: [String!]! }` — one value for text/date/radio, several for checkboxes.

The server validates input (empty titles, choice questions without options, missing required answers, unknown form).

### Code generation

`client/codegen.ts` reads `server/src/schema.graphql` and the operations in `client/src/api/operations/*.graphql`
and generates `client/src/api/generated.ts` with result/variable types and typed documents.
After changing the schema or an operation run `npm run codegen`.

### State

- **RTK Query** (`api/api.ts`) — fetching and caching forms and responses. Mutations invalidate tags, so the
  forms list and responses refresh automatically.
- **builder slice** — the form currently being created (title, description, questions, options, order).
- **filler slice** — answers of the form currently being filled in.

Components stay thin: the logic lives in hooks (`hooks/`) and pure functions (`utils/`).

### Pages

| Route                  | Page                                            |
| ---------------------- | ----------------------------------------------- |
| `/`                    | list of forms, links to fill / view responses   |
| `/forms/new`           | form builder                                    |
| `/forms/:id/fill`      | form filler                                     |
| `/forms/:id/responses` | responses of a form                             |
