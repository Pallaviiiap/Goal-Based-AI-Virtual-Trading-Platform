# Phase 2 — Core Foundation

## 1. Objective

Phase 2 added the foundation for a multi-user virtual trading platform while preserving the Phase 1 dashboard design. The implementation includes JWT authentication, password hashing, protected dashboard routes, user-owned MongoDB records, a virtual wallet seeded with INR 10,00,000, integer-paise money storage, virtual BUY/SELL execution, order and trade history APIs, portfolio calculations, and clearer backend startup/error handling.

No real-money brokerage integration, live market-data provider, Goals feature, AI feature, advanced order types, or Phase 3 functionality was implemented.

## 2. Starting Project Structure

The repository contained three applications:

```text
D:\Trading_System
├── frontend/    # React marketing website
├── dashboard/   # Phase 1 redesigned React trading UI
├── backend/     # Express/Mongoose API
├── readme.md
└── PHASE_1_UI_REDESIGN.md
```

Before Phase 2, the backend had one `index.js`, three legacy models, three schemas, global unprotected holdings/positions/order routes, and no user or wallet model. The dashboard used a single unauthenticated catch-all route, hard-coded API URLs, static summary/funds values, and buy/sell dialogs that posted `mode` while the backend schema used `model`.

Only the backend and dashboard were modified for Phase 2. The public marketing frontend remains separate and its signup page remains a presentation placeholder.

## 3. MongoDB Diagnosis

### Original problem

Phase 1 recorded that the backend logged “Connected to MongoDB” immediately when `mongoose.connect()` had only been started. Requests could therefore reach Mongoose while the connection was still pending, and holdings queries later timed out while buffering.

### Diagnosis and fix

A direct Mongoose probe from the backend directory successfully verified the configured MongoDB connection at one point. During the final end-to-end attempt, the backend reported:

```text
MongoDB connection failed: querySrv ESERVFAIL _mongodb._tcp.tradingsystemcluster.ohvlay0.mongodb.net
```

This is a DNS/Atlas connectivity failure in the current execution environment, not a reason to hide the problem with a larger query timeout. The active server now awaits `mongoose.connect()` before calling `app.listen()`. If the connection fails, it logs the real error and does not open the API port.

### Connection configuration

- `backend/config/database.js` reads `MONGO_URI` first and retains `MONGO_URL` compatibility with the existing local environment.
- `serverSelectionTimeoutMS` is bounded at 10 seconds.
- `backend/.env.example` documents the required variables without credentials.
- The existing credential-bearing `backend/.env` was not copied into documentation.
- The API requires `JWT_SECRET` before startup.

The Atlas DNS/whitelist issue remains unresolved in this environment. A developer must verify DNS and the MongoDB Atlas network access allowlist locally before running integration flows.

## 4. Authentication

### Signup

`POST /auth/signup` accepts `name`, `email`, and `password`. It validates required values, checks email format, requires at least eight password characters, prevents duplicate emails, hashes the password with `bcryptjs`, creates the user, creates the user wallet, and returns a JWT plus public user fields.

Passwords are never stored or returned. The model stores only `passwordHash`, which is excluded from normal Mongoose queries with `select: false`.

### Login

`POST /auth/login` accepts email and password, loads the password hash explicitly, verifies it with `bcryptjs`, and returns a JWT plus `id`, `name`, and `email`. Invalid credentials return HTTP 401 without revealing which credential was incorrect.

### JWT and middleware

`backend/middleware/auth.js` requires an `Authorization: Bearer <token>` header, verifies the token with `JWT_SECRET`, and attaches only the authenticated identity to `req.user`. Invalid or expired tokens return HTTP 401.

### Protected routes

All wallet, portfolio, holdings, positions, order, trade, and order-execution routes are mounted through `requireAuth`. The backend derives ownership from `req.user.id`; no client-provided `userId` is trusted.

The dashboard stores the token in `localStorage` under `tradeflow_token` for this prototype. This is not equivalent to an HttpOnly secure cookie. `AuthContext` verifies a stored token through `GET /auth/me` and clears invalid sessions.

## 5. Database Models

### User

Implemented by `backend/schemas/UserSchema.js` and `backend/model/UserModel.js`:

- `name`
- `email`, normalized lowercase and unique
- `passwordHash`
- Mongoose `createdAt` and `updatedAt` timestamps

### Wallet

Implemented by `backend/schemas/WalletSchema.js` and `backend/model/WalletModel.js`:

- `userId`, unique user reference
- `balancePaise`
- `availableBalancePaise`
- `investedAmountPaise`
- timestamps

The initial wallet contains `100,000,000` paise, equal to INR 10,00,000.

### Order

`backend/schemas/OrdersSchema.js` and `backend/model/OrdersModel.js` standardize the previous `model`/`mode` mismatch:

- `userId`
- `symbol`
- `quantity`
- `pricePaise`
- `side`: `BUY` or `SELL`
- `orderType`: currently `MARKET`
- `status`: `EXECUTED` or `REJECTED`
- optional `rejectionReason`
- timestamps

### Trade

Implemented by `backend/schemas/TradeSchema.js` and `backend/model/TradeModel.js`:

- `userId`
- `orderId`
- `symbol`
- `quantity`
- `pricePaise`
- `side`
- `executedAt`
- timestamps

A Trade represents the successful execution created by the virtual trading service; it is separate from the Order request record.

### Holding

`backend/schemas/HoldingsSchema.js` and `backend/model/HoldingsModel.js` now store:

- `userId`
- `name`
- `qty`
- `avgBuyPricePaise`
- `currentPricePaise`
- `investedPaise`
- `currentValuePaise`
- display fields `net` and `day`
- timestamps

A unique compound index prevents duplicate holdings for one user and symbol.

### Position

`backend/schemas/PositionsSchema.js` and `backend/model/PositionsModel.js` now store:

- `userId`
- `product`
- `name`
- `qty`
- `avgBuyPricePaise`
- `currentPricePaise`
- display fields `net`, `day`, and `isLoss`
- timestamps

A unique compound index prevents duplicate positions for one user and symbol.

## 6. User Data Isolation

Every relevant document created by Phase 2 includes `userId`. Protected route queries use the authenticated JWT identity:

```js
Model.find({ userId: req.user.id })
```

The trading service also locates wallets and holdings with the authenticated user ID. A user cannot select another user’s wallet, holdings, positions, orders, or trades by sending a different ID because no ownership route accepts a client-supplied user ID.

## 7. Virtual Wallet

Each new user receives a wallet with:

- Initial balance: INR 10,00,000 virtual money
- Internal representation: integer paise
- `balancePaise`: total virtual cash balance
- `availableBalancePaise`: spendable virtual cash
- `investedAmountPaise`: cost basis currently represented by holdings

The API converts paise to rupees in responses. Buy and sell calculations use integer paise and round average prices to whole paise to avoid ordinary floating-point money errors.

## 8. Virtual Trading

### BUY flow

1. Dashboard sends an authenticated request with `symbol`, `quantity`, `price`, and `side: "BUY"`.
2. Auth middleware derives the user from the JWT.
3. The trading service validates symbol, positive whole-number quantity, positive price, and side.
4. Price is converted to paise and total cost is calculated.
5. The authenticated wallet is loaded and checked for sufficient available balance.
6. Existing holding quantity/average cost is updated, or a new holding is created.
7. Wallet cash is reduced and invested amount is increased.
8. An executed Order is created.
9. A Trade record is created.
10. The user’s Position is upserted.
11. Wallet and trading changes are committed in a Mongoose session transaction when the MongoDB deployment supports transactions.

### SELL flow

1. The request is authenticated and validated.
2. The authenticated user’s holding is loaded by `userId` and symbol.
3. The service rejects the sale if the holding is missing or quantity is insufficient.
4. Holding quantity and invested value are reduced; a zero-quantity holding is removed.
5. Wallet cash is credited and invested amount is reduced by the holding cost basis.
6. An executed Order and Trade are created.
7. The user’s Position is reduced or removed.
8. Changes are committed through the same transaction path.

The system executes virtual paper trades only. It does not contact a broker, exchange, bank, or real-money service.

### Transaction limitation

The code uses `mongoose.startSession()` and `withTransaction()`. A MongoDB deployment must support sessions/transactions, normally through an Atlas replica set or a local replica set. Transaction behavior was not end-to-end verified because the current environment could not consistently resolve the Atlas SRV record.

## 9. API Endpoints

| Method | Endpoint | Auth required | Purpose |
| --- | --- | --- | --- |
| `GET` | `/health` | No | Reports API health when the server has successfully connected to MongoDB. |
| `POST` | `/auth/signup` | No | Creates a user and their INR 10,00,000 virtual wallet. |
| `POST` | `/auth/login` | No | Verifies credentials and returns a JWT and public user data. |
| `GET` | `/auth/me` | Yes | Returns the current authenticated user. |
| `GET` | `/wallet` | Yes | Returns only the current user’s wallet. |
| `GET` | `/portfolio` | Yes | Returns the current user’s wallet summary and calculated portfolio values. |
| `GET` | `/allHoldings` | Yes | Compatibility route returning only the authenticated user’s holdings. |
| `GET` | `/holdings` | Yes | Alias for the authenticated holdings collection. |
| `GET` | `/allPositions` | Yes | Compatibility route returning only the authenticated user’s positions. |
| `GET` | `/positions` | Yes | Alias for the authenticated positions collection. |
| `GET` | `/orders` | Yes | Returns the authenticated user’s order history. |
| `POST` | `/orders` | Yes | Executes a virtual order using `side`, `symbol`, `quantity`, and `price`. |
| `POST` | `/newOrder` | Yes | Compatibility alias for virtual order execution. It also accepts legacy `name`, `qty`, and `mode` input names. |
| `GET` | `/trades` | Yes | Returns the authenticated user’s executed virtual trades. |

The API returns 401 for missing/invalid authentication, 409 for duplicate records, 422 for validation/business-rule errors, 503 for database network failures, and 500 for unexpected server errors.

## 10. Frontend Changes

### Login and Signup

The dashboard now has `/login` and `/signup` routes using the Phase 1 design tokens. Signup creates the backend user and automatically signs the user in. Login stores the returned JWT and public user in localStorage.

### Protected dashboard

`ProtectedRoute` redirects unauthenticated users to `/login` and returns them to the requested path after successful login. Existing dashboard routes remain under the protected route.

### Auth state

`dashboard/src/context/AuthContext.js` centralizes current user, token, loading state, login, signup, and logout. `dashboard/src/api.js` centralizes the API base URL and adds the Bearer token to requests.

### Wallet, portfolio, and history

Summary uses `/portfolio`, Funds uses `/wallet`, Holdings and Positions use the authenticated compatibility routes, and Orders uses `/orders`. The dashboard keeps the Phase 1 layout and styling.

### Trading feedback

Buy and Sell dialogs now submit `side`, `symbol`, `quantity`, and numeric `price` through the authenticated API client. Backend validation and insufficient-balance/holdings errors are displayed in the dialogs. Logout is available in the sidebar.

## 11. Files Modified

| File | Changes |
| --- | --- |
| `readme.md` | Updated the project status to include Phase 2 authentication and virtual trading. |
| `backend/index.js` | Replaced the legacy global routes and premature startup with awaited database startup, auth/trading route mounting, health reporting, and centralized error handling. |
| `backend/package.json` | Added `bcryptjs` and `jsonwebtoken` dependencies through npm. |
| `backend/package-lock.json` | Updated by npm dependency installation. |
| `backend/schemas/HoldingsSchema.js` | Added user ownership, paise fields, calculated values, validation, timestamps, and unique user/symbol index. |
| `backend/schemas/PositionsSchema.js` | Added user ownership, paise fields, validation, timestamps, and unique user/symbol index. |
| `backend/schemas/OrdersSchema.js` | Standardized order fields to symbol, quantity, pricePaise, side, status, and timestamps. |
| `backend/model/OrdersModel.js` | Updated the model to the standardized Order schema. |
| `backend/model/PositionsModel.js` | Updated the model to the standardized Position schema. |
| `dashboard/src/index.js` | Added AuthProvider, public auth routes, and protected dashboard routing. |
| `dashboard/src/index.css` | Added authenticated sidebar user/logout styles. |
| `dashboard/src/components/Menu.js` | Added authenticated user display and logout action. |
| `dashboard/src/components/TopBar.js` | Displays the authenticated user name. |
| `dashboard/src/components/Holdings.js` | Uses the centralized authenticated API client and displays request errors. |
| `dashboard/src/components/Positions.js` | Uses the centralized authenticated API client and displays request errors. |
| `dashboard/src/components/Orders.js` | Loads and renders authenticated order history. |
| `dashboard/src/components/Funds.js` | Loads the authenticated virtual wallet instead of static account values. |
| `dashboard/src/components/Summary.js` | Loads calculated authenticated portfolio values instead of static summary values. |
| `dashboard/src/components/BuyActionWindow.js` | Uses authenticated order execution, numeric input values, and server error feedback. |
| `dashboard/src/components/SellActionWindow.js` | Uses authenticated order execution, numeric input values, and server error feedback. |

## 12. Files Created

### Backend

- `backend/.env.example`
- `backend/README.md`
- `backend/config/database.js`
- `backend/middleware/auth.js`
- `backend/middleware/errorHandler.js`
- `backend/model/UserModel.js`
- `backend/model/WalletModel.js`
- `backend/model/TradeModel.js`
- `backend/schemas/UserSchema.js`
- `backend/schemas/WalletSchema.js`
- `backend/schemas/TradeSchema.js`
- `backend/routes/authRoutes.js`
- `backend/routes/tradingRoutes.js`
- `backend/services/authService.js`
- `backend/services/tradingService.js`
- `backend/utils/money.js`

### Dashboard

- `dashboard/src/api.js`
- `dashboard/src/context/AuthContext.js`
- `dashboard/src/components/ProtectedRoute.js`
- `dashboard/src/components/AuthPages.css`
- `dashboard/src/components/Login.js`
- `dashboard/src/components/Signup.js`

### Documentation

- `PHASE_2_CORE_FOUNDATION.md`

## 13. Files Deleted

None.

## 14. Dependencies Installed

- `bcryptjs` in `backend`: hashes passwords without storing plaintext credentials.
- `jsonwebtoken` in `backend`: signs and verifies JWT access tokens.

The dashboard already had Axios, React Router, and the Phase 1 `lucide-react` dependency, so no additional dashboard dependency was installed.

## 15. Environment Variables

Required backend variables are documented in `backend/.env.example`:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=1d
PORT=3002
```

The backend retains `MONGO_URL` compatibility for the existing local environment. No credential value is included in this document.

The dashboard optionally reads `REACT_APP_API_URL`; otherwise it uses `http://localhost:3002`.

## 16. Commands Used

```powershell
npm --prefix D:\Trading_System\backend install bcryptjs jsonwebtoken
npm --prefix D:\Trading_System\dashboard run build
Set-Location D:\Trading_System\backend
node --check <backend JavaScript files>
node -e "...require('./index')..."
node -e "...mongoose connection probe..."
npm --prefix D:\Trading_System\backend start
npm --prefix D:\Trading_System\dashboard start
```

The actual package scripts are unchanged except for the backend dependencies:

- Backend: `npm start` runs `nodemon index.js`.
- Dashboard: `npm start`, `npm run build`, `npm test`, and `npm run eject` remain available.

## 17. Testing Performed

### Passed

- Direct Mongoose connection probe from the backend directory succeeded during diagnosis.
- Backend JavaScript syntax checks passed.
- Backend Express app module loaded successfully.
- Dashboard production build passed with `Compiled successfully`.
- Dashboard development server compiled successfully.
- Browser navigation to `/` without a token redirected to `/login`.
- Login page rendered with labelled email/password fields.
- Signup page rendered with labelled name/email/password fields and the virtual-funds message.

### Attempted but blocked

The full API integration script was prepared to test signup, duplicate signup rejection, invalid login, protected-route rejection, wallet creation, BUY, SELL, order history, and user isolation. It could not run because the backend failed to reach the configured Atlas SRV host with:

```text
querySrv ESERVFAIL _mongodb._tcp.tradingsystemcluster.ohvlay0.mongodb.net
```

Therefore, signup, wallet mutation, buy/sell execution, order-history isolation, and transaction behavior are not claimed as passed in this environment.

The dashboard package has no automated test files, so `npm test -- --watchAll=false --runInBand` was not rerun as a meaningful Phase 2 test suite.

## 18. Issues Found

- The original backend logged a successful connection before the asynchronous connection completed; this was fixed.
- The original MongoDB variable was named `MONGO_URL`; the new configuration supports both `MONGO_URI` and the legacy name.
- The original order schema used `model` while the frontend/server request used `mode`; this was replaced with `side` while retaining legacy input compatibility at the route boundary.
- The current environment intermittently succeeds on direct MongoDB probes but fails during server startup with Atlas DNS `ESERVFAIL`. This must be resolved through local DNS/network/Atlas access configuration.
- Existing legacy MongoDB documents do not have `userId`, so they are not exposed by the new authenticated user-scoped queries. They are not automatically assigned to new users.

## 19. Known Limitations

- This is virtual/paper trading only; no real funds or brokerage APIs are used.
- The current environment cannot complete end-to-end MongoDB-backed testing until Atlas DNS/network access is stable.
- MongoDB transactions require a deployment that supports sessions/transactions.
- Market prices are client-provided execution prices; there is no live market-data provider.
- Existing watchlist data remains static.
- The dashboard API base URL defaults to localhost unless `REACT_APP_API_URL` is configured.
- JWTs are stored in localStorage for this prototype, not secure HttpOnly cookies.
- Add Funds and Withdraw remain UI controls without backend transfer logic.
- The public marketing frontend signup page remains separate and is not connected to dashboard authentication.
- No Goals, AI, recommendations, risk engine, advanced order types, or Phase 3 functionality was implemented.

## 20. Phase 3 Preparation

Phase 2 now provides the base needed for later work:

- Authenticated user identity is available on every protected request.
- Wallet, order, trade, holding, and position ownership boundaries exist.
- Buy/sell business logic is centralized in `tradingService.js`.
- Money values use integer paise internally.
- Portfolio calculations are served from user-owned data.
- Order and trade history have separate concepts and endpoints.

Phase 3 was not implemented. Goals, AI, market intelligence, risk analysis, and other later features remain out of scope.
