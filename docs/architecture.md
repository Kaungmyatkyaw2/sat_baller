# Pecs Saturday Baller — Application Architecture

## 1. Architecture goals

The application uses a route-oriented module architecture. Routing is kept thin,
presentation stays free of business logic, and each feature owns its client-side
orchestration. Shared code is promoted only when it is genuinely reusable.

The stack is:

- Next.js App Router
- React and TypeScript
- Tailwind CSS
- Auth.js / NextAuth (`next-auth`)
- tRPC with TanStack React Query
- Prisma ORM
- PostgreSQL
- Zod for input validation

## 2. Directory map

```text
app/                         Next.js routing and framework files only
  api/
    trpc/[trpc]/route.ts     Public tRPC HTTP adapter
  admin/page.tsx             Thin route entry
  matches/page.tsx           Thin route entry
  squad/page.tsx             Thin route entry
  page.tsx                   Overview route entry

components/                  Shared, presentation-only UI
modules/
  overview/
    components/              Overview-only presentation
    hooks/
      use-overview-view-model.ts
  matches/
    components/              Match-only presentation
    hooks/
      use-matches-view-model.ts
  squad/
    components/              Squad-only presentation
    hooks/
      use-squad-view-model.ts
  admin/
    components/              Admin-only presentation
    hooks/
      use-admin-view-model.ts

utils/                       Pure framework-agnostic utility functions
server/
  api/
    routers/                 tRPC domain routers
    root.ts                  Root application router
    trpc.ts                  Context and procedure definitions
  auth/                      Auth.js configuration and authorization helpers
  db/                        Prisma client and PostgreSQL adapter

prisma/
  schema.prisma              Database schema
  migrations/                Generated migration history
docs/                        Product, design, and architecture references
```

## 3. Dependency direction

Dependencies flow inward through explicit boundaries:

```text
app route
  -> module component
    -> module view-model hook
      -> tRPC query/mutation client
        -> tRPC router / server service
          -> Prisma
            -> PostgreSQL
```

Shared presentation components and pure utilities may be imported by any module.
One feature module must not reach into another module's internal `components` or
`hooks` folders. If code is truly cross-feature, promote it to a shared boundary.

## 4. Responsibility rules

### `app/`

The App Router controls URLs, layouts, metadata, loading and error boundaries,
and HTTP route handlers. A `page.tsx` should normally import and render one module
view. It must not contain feature business logic.

Server Components remain the default. Add `"use client"` only at the smallest
interactive boundary. Props crossing from a Server Component to a Client
Component must be serializable.

### Shared `components/`

Shared components are reusable, presentation-only building blocks. They receive
data and callbacks through typed props and render UI. They do not:

- call tRPC queries or mutations
- access Prisma or Auth.js directly
- own domain validation
- calculate business totals
- know which route is rendering them

Local visual state that exists only to render a control—such as whether a menu is
open—is acceptable. Domain state and workflows belong in view-model hooks.

### `modules/<module>/components/`

These components are specific to one route or domain area. They follow the same
presentation-only rules as shared components. Keep a component local until at
least two modules need the same abstraction.

### `modules/<module>/hooks/`

The `use-<module>-view-model.ts` hook is the feature's client-side composition
root. It owns:

- tRPC `useQuery` and `useMutation` composition
- form and filter state
- event handlers passed to components
- derived display values
- optimistic updates and cache invalidation
- loading, empty, success, and error state mapping
- client-side permission-derived presentation state

Small, focused query or mutation hooks may live beside the view model when a
module grows, but they remain internal to that module. The public view-model API
should return a typed object that components can render without understanding the
workflow behind it.

### `utils/`

Utilities are pure, reusable functions with no React state, network calls,
database access, or route knowledge. Examples include score formatting, minute
formatting, stable sorting, and date presentation.

### `server/api/`

tRPC is the typed boundary between client workflows and server behavior. Routers
validate input with Zod, enforce authorization, call domain services or Prisma,
and return intentionally shaped data. Never trust client-provided totals or role
claims.

Route Handlers are public endpoints. Authentication and authorization therefore
must be enforced in protected tRPC procedures, not only hidden in the UI.

### `server/auth/`

This boundary owns Auth.js configuration, providers, callbacks, session shape,
role mapping, and reusable authorization helpers. Provider selection is deferred
until the desired sign-in method is known.

### `server/db/` and `prisma/`

Prisma is server-only. A single development-safe Prisma client and PostgreSQL
adapter will live in `server/db/`; schema and migrations live in `prisma/`.
Components and view-model hooks never import the database client.

## 5. Query and mutation conventions

Use descriptive names based on user intent:

```ts
useMatchesQuery()
useCreateMatchMutation()
useUpdateLineupMutation()
useAdminViewModel()
```

Queries read server state. Mutations perform a single domain action. A view model
may compose several of them into the workflow required by a screen.

After a successful mutation, invalidate the narrowest affected query keys. Use
optimistic updates only when rollback behavior is explicit. Server responses are
the source of truth for calculated player and match totals.

## 6. Reuse policy

1. Start route-specific UI inside its module.
2. Extract repeated markup into a module component.
3. Promote it to shared `components/` only when multiple modules need the same
   API and visual behavior.
4. Promote repeated pure transformations to `utils/`.
5. Keep domain-specific helpers beside their server router or service rather than
   turning `utils/` into a catch-all folder.

Prefer composition and typed props over large components with many conditional
variants. Reuse should reduce coupling, not merely reduce line count.

## 7. Naming conventions

- Directories and files use kebab-case.
- React components and exported types use PascalCase.
- Functions and hooks use camelCase.
- Hooks begin with `use`.
- View-model hooks follow `use-<module>-view-model.ts`.
- tRPC routers follow `<domain>.ts` and export `<domain>Router`.
- Route files use the exact Next.js conventions: `page.tsx`, `layout.tsx`,
  `loading.tsx`, `error.tsx`, and `route.ts`.

## 8. Authentication and authorization

Auth.js establishes identity. Authorization remains a server concern:

- public procedures may read public club, match, and statistic data
- protected procedures require a valid session
- admin mutations also require the appropriate role
- UI permissions improve usability but never replace server checks
- secrets remain in environment variables and are never exposed to client code

## 9. Data and validation

- PostgreSQL is the source of truth.
- Prisma models relationships and creates migrations.
- Zod schemas validate every tRPC input at the server boundary.
- Derived totals are calculated or transactionally maintained on the server.
- Multi-record lineup and stat updates use Prisma transactions.
- Dates are stored consistently and formatted at the presentation boundary.

## 10. Adding a route module

1. Create `modules/<name>/components/`.
2. Create `modules/<name>/hooks/use-<name>-view-model.ts`.
3. Define typed presentation props before implementing the UI.
4. Add or extend a tRPC router for required server operations.
5. Add a thin `app/<route>/page.tsx` that renders the module view.
6. Promote only proven cross-module pieces into `components/` or `utils/`.
7. Test the view model separately from presentational components where practical.

## 11. Current scaffold status

The overview, matches, squad, and admin route modules are present. The tRPC HTTP
adapter, root router, and a health procedure establish the API seam. Prisma is
configured for PostgreSQL, while domain models, the Prisma client singleton, and
the final Auth.js provider are intentionally deferred until their product choices
are specified.
