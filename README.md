# Fieldgoods API — Node.js + TypeScript REST API

A production-style REST API built with Express and TypeScript: JWT authentication with
role-based access control, a product catalog with filtering/sorting/pagination, and an
order flow with stock validation — backed by a layered, in-memory data store. Written to
pair with the `ecommerce-store` React frontend in this same portfolio, but usable
standalone.

## Tech stack

| Layer          | Choice                         | Why |
|-----------------|----------------------------------|-----|
| Runtime         | Node.js 18+, ESM                  | Modern standard; `tsx` for fast TS execution in dev |
| Framework       | Express 4                          | Minimal, explicit, still the most common choice at this scale |
| Language        | TypeScript (strict mode)            | Shared types between layers catch mismatches at compile time |
| Validation      | Zod                                   | Schema-driven request validation with typed, parsed output |
| Auth            | `jsonwebtoken` + `bcryptjs`             | Stateless JWT auth, salted password hashing |
| Docs            | `swagger-ui-express` + OpenAPI YAML       | Interactive, testable API docs at `/api/docs` |
| Security        | `helmet`, `cors`, `express-rate-limit`     | Standard hardening for a public-facing API |
| Testing         | Vitest                                       | Fast, TS-native, no separate ts-jest config needed |
| Data            | In-memory repositories (per module)           | No database setup required to run the demo; repository functions are the seam where a real DB would plug in |

## Getting started

```bash
npm install
cp .env.example .env
npm run dev
```

The API runs at `http://localhost:4000`. Interactive docs: `http://localhost:4000/api/docs`.

A demo admin account is seeded on startup from your `.env` values:
```
email:    admin@fieldgoods.com
password: admin1234
```

```bash
npm run build     # compile to dist/
npm run start      # run the compiled build
npm run lint         # eslint
npm run test          # vitest, single run
npm run test:watch     # vitest, watch mode
```

See `requests.http` for a ready-to-run set of sample requests (works with the VS Code
REST Client extension, or copy the calls into Postman/Insomnia).

## Project structure

```
src/
├── config/           # Environment variable loading + validation
├── middleware/         # errorHandler, auth, validate, rateLimiter, notFound
├── modules/
│   ├── auth/             # register/login/me — routes, controller, service, schema
│   ├── users/              # admin user management
│   ├── products/            # catalog CRUD + filtering/sorting/pagination
│   └── orders/                # order placement, stock checks, status updates
├── data/                        # Seed data + demo admin seeding
├── utils/                        # AppError, asyncHandler, logger, jwt, pagination
├── app.ts                         # Express app assembly (middleware + routes)
└── server.ts                       # Entry point — seeds admin, starts listening

tests/          # Vitest unit tests (products, auth, pagination)
docs/            # OpenAPI spec served at /api/docs
```

Each module follows the same shape — **routes → controller → service → repository** —
so once you understand one module, you understand all of them:
- **routes**: wires HTTP verbs/paths to middleware and controller functions.
- **controller**: translates HTTP request/response into service calls; no business logic.
- **service**: business rules (stock checks, ownership checks, sorting/filtering).
- **repository**: the only place that touches the data store; swapping in a real
  database means rewriting these files and nothing else.

## API overview

| Method | Endpoint                     | Auth           | Description |
|--------|-------------------------------|-----------------|--------------|
| POST   | `/api/auth/register`           | Public           | Create a customer account |
| POST   | `/api/auth/login`                | Public           | Get a JWT |
| GET    | `/api/auth/me`                    | Bearer token      | Current user |
| GET    | `/api/products`                    | Public             | List products (filter/sort/paginate) |
| GET    | `/api/products/:id`                 | Public             | Product detail |
| POST   | `/api/products`                      | Admin               | Create product |
| PATCH  | `/api/products/:id`                   | Admin               | Update product |
| DELETE | `/api/products/:id`                    | Admin               | Delete product |
| POST   | `/api/orders`                           | Bearer token          | Place an order |
| GET    | `/api/orders/me`                         | Bearer token          | My orders |
| GET    | `/api/orders`                             | Admin                   | All orders |
| GET    | `/api/orders/:id`                          | Owner or admin           | Order detail |
| PATCH  | `/api/orders/:id/status`                    | Admin                     | Update order status |
| GET    | `/api/users`                                 | Admin                       | List users |
| GET    | `/api/users/:id`                              | Admin                       | User detail |
| PATCH  | `/api/users/:id/role`                          | Admin                       | Change a user's role |

Full request/response schemas are in `docs/openapi.yaml`, browsable at `/api/docs`.

Every JSON error response has the shape `{ "error": { "message": string, "details"?: unknown } }`,
and validation failures (422) include Zod's field-level error breakdown in `details`.

## Architecture notes

- **Why modules, not MVC folders (`controllers/`, `services/` at the top level)**: each
  feature's routes/controller/service/schema live together. Adding or removing a feature
  means adding or removing one folder, not touching four parallel top-level directories.
- **Why in-memory repositories instead of a real database**: this is a demo meant to run
  with zero setup. The repository functions in each module (`findProductById`,
  `createOrder`, etc.) are the intended seam — replace their internals with
  Prisma/Mongoose/Drizzle calls and nothing above the repository layer needs to change.
- **`asyncHandler`**: every controller function is async; without this wrapper, a
  rejected promise inside a controller would either crash the process or hang the
  request instead of reaching `errorHandler`.
- **Validation happens before the controller runs** (`validate()` middleware), so
  controllers can trust `req.body`/`req.params`/`req.query` are already the right shape
  — no defensive `if (!req.body.name)` checks scattered through business logic.
- **Order placement is the one place business logic does more than CRUD**: it looks up
  each product, checks stock, computes the subtotal server-side from current prices
  (never trusts a client-submitted total), and only then writes the order.

## Known limitations (by design, for a demo)

- Data resets on every server restart (in-memory only).
- No refresh-token rotation — JWTs are short-lived-by-config but not revocable before
  expiry; a real deployment would add a token blocklist or move to short-lived access +
  refresh tokens.
- No pagination on `/api/orders` or `/api/users` yet — acceptable at demo data volumes,
  but the same `paginate`/`parsePagination` utilities used for products would extend
  cleanly to both.
