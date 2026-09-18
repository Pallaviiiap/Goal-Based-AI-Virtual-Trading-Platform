# Phase 3 — Goal-Based Investing and Portfolio Intelligence

## 1. Phase 3 Objective

Phase 3 adds goal-based investing and deterministic portfolio intelligence to the existing Phase 1/Phase 2 virtual trading platform. Authenticated users can create and manage financial goals, allocate or release virtual wallet funds, inspect calculated goal progress, and view deterministic portfolio indicators.

Phase 1 UI styling and Phase 2 authentication, wallet, orders, trades, holdings, positions, and protected APIs were preserved. No real-money trading, live market data, autonomous trading, AI, LLM integration, or Phase 4 functionality was implemented.

## 2. Features Implemented

- User-owned Goal model and GoalTransaction audit model.
- Authenticated goal CRUD APIs.
- Goal progress, remaining amount, days/months remaining, and required monthly contribution calculations.
- Atomic virtual wallet allocation and withdrawal flow using Mongoose sessions/transactions when supported by MongoDB.
- Authenticated goal summary API.
- Reusable portfolio summary service.
- Portfolio value, cash/invested percentages, concentration, holdings count, and deterministic insights.
- Deterministic portfolio indicators labelled as indicators rather than recommendations.
- Protected Goals dashboard route and sidebar navigation.
- Create/edit goal form with frontend field constraints.
- Goal detail view with progress metrics.
- Delete confirmation.
- Virtual allocate/release controls.
- Loading, error, empty, and success-oriented states.

## 3. Goal Model

Implemented in `backend/schemas/GoalSchema.js` and `backend/model/GoalModel.js`.

Fields:

- `userId`
- `name`
- `category`: Emergency Fund, Education, Car, Travel, Home, Retirement, Custom
- `targetAmountPaise`
- `currentAmountPaise`
- `targetDate`
- `monthlyContributionPaise`
- `priority`: LOW, MEDIUM, HIGH
- `riskPreference`: Conservative, Moderate, Aggressive
- `description`
- `status`: Active, Completed, Paused
- `createdAt`, `updatedAt`

Money is stored as integer paise. Ownership is derived from the authenticated JWT and is never accepted from the request body.

## 4. Goal APIs

All goal routes require `Authorization: Bearer <JWT>`.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `POST` | `/goals` | Create an authenticated user-owned goal. |
| `GET` | `/goals` | List only the authenticated user’s goals. |
| `GET` | `/goals/summary` | Return calculated goal totals, progress, upcoming goal, and serialized goals. |
| `GET` | `/goals/:id` | Return one owned goal. |
| `PUT` | `/goals/:id` | Update fields on one owned goal without changing ownership. |
| `DELETE` | `/goals/:id` | Delete one owned goal. |
| `POST` | `/goals/:id/contribute` | Move virtual wallet balance into the goal allocation. |
| `POST` | `/goals/:id/withdraw` | Release virtual goal allocation back to the wallet. |
| `GET` | `/portfolio/summary` | Return reusable portfolio and deterministic intelligence data. |

## 5. Goal Progress

For each goal:

```text
progress = (currentAmount / targetAmount) * 100
```

Displayed progress is capped at 100%. Remaining amount is:

```text
remainingAmount = max(0, targetAmount - currentAmount)
```

Required monthly contribution is calculated deterministically as remaining amount divided by the number of months remaining, with a minimum one-month divisor to avoid division by zero.

No returns, investment growth, market forecasts, or achievement guarantees are invented.

## 6. Goal Contribution Flow

1. Authenticated user selects a goal.
2. User submits a positive amount.
3. Backend derives `userId` from the JWT.
4. Backend loads the owned goal and wallet.
5. Backend rejects the request if the amount exceeds available virtual balance.
6. Wallet balance and available balance decrease.
7. Goal current allocation increases.
8. Goal becomes Completed when allocation reaches the target.
9. A `GoalTransaction` with type `CONTRIBUTION` is created.
10. Changes are committed in a Mongoose transaction when the deployment supports transactions.

## 7. Goal Withdrawal Flow

1. Authenticated user selects an owned goal.
2. User submits a positive withdrawal amount.
3. Backend verifies the goal allocation is sufficient.
4. Goal current allocation decreases.
5. Wallet balance and available balance increase.
6. A completed goal returns to Active if the withdrawal takes it below its target.
7. A `GoalTransaction` with type `WITHDRAWAL` is created.
8. Changes are committed through the same transaction path.

Negative, zero, excessive, and cross-user allocations are rejected.

## 8. Goal Transaction Model

Implemented in `backend/schemas/GoalTransactionSchema.js` and `backend/model/GoalTransactionModel.js`.

Fields:

- `userId`
- `goalId`
- `type`: CONTRIBUTION or WITHDRAWAL
- `amountPaise`
- timestamps

Transaction history is append-only from the Phase 3 route surface; no endpoint casually edits or deletes transaction records.

## 9. Portfolio Summary

`backend/services/portfolioService.js` centralizes portfolio calculations for reuse by current dashboard APIs and future services.

`GET /portfolio/summary` returns:

- wallet balance
- available balance
- invested amount
- invested value
- current portfolio value
- unrealized P&L
- total net worth
- holdings count
- cash percentage
- invested percentage
- largest holding symbol
- largest holding percentage
- deterministic insights
- deterministic portfolio indicators

Net worth is calculated from the user’s wallet cash plus current value of user-owned holdings. No sectors or live market prices are fabricated.

## 10. Portfolio Intelligence

The service calculates:

- Cash allocation percentage.
- Invested allocation percentage.
- Holdings count.
- Largest holding concentration.
- Simple concentration indicators.
- Large cash allocation indicator.
- Low diversification indicator when fewer than four holdings exist.
- Text insights such as uninvested virtual cash and current holding count.

These are labelled as portfolio indicators or insights, not financial advice, buy/sell recommendations, or guarantees.

## 11. Frontend Pages and Components

### Modified dashboard files

- `dashboard/src/components/Dashboard.js`: adds the protected `/goals` route.
- `dashboard/src/components/Menu.js`: adds Goals navigation with a Lucide Target icon.
- `dashboard/src/index.css`: adds responsive goal layouts, progress bars, insight cards, goal modal form, and allocation controls.

### Created dashboard file

- `dashboard/src/components/Goals.js`: loads goal and portfolio summaries, renders statistics/list/detail views, supports create/edit/delete, contribution, withdrawal, loading, error, and empty states.

The page reuses `dashboard/src/api.js`, so JWT handling remains centralized. No second Axios client was introduced.

### Portfolio Intelligence Dashboard

The dashboard now exposes the existing backend intelligence through the protected route `/portfolio-intelligence`.

- Component: `dashboard/src/components/PortfolioIntelligence.js`
- API: authenticated `GET /portfolio/summary` through the existing `dashboard/src/api.js` client.
- Navigation: `Portfolio Intelligence` was added to the existing sidebar without removing prior routes.
- Visible metrics: Net Worth, Available Cash, Invested Value, Unrealized P&L, and Holdings Count.
- Allocation visualization: existing Chart.js renders cash allocation versus invested allocation from the backend response.
- Concentration: displays holdings count, largest holding, and largest holding percentage, or an empty portfolio state.
- Indicators: renders deterministic backend indicators under `Portfolio Indicators`; they are explicitly presented as observations rather than recommendations or signals.
- Insights: renders backend-generated deterministic insights under `Portfolio Insights`; no AI or new React-side calculations are used.
- States: loading skeletons, API error state with Try Again, and empty holdings state are included.
- Responsive behavior: the page uses the existing Phase 1 card, grid, spacing, and mobile breakpoints.

## 12. Backend Files Created

- `backend/schemas/GoalSchema.js`
- `backend/schemas/GoalTransactionSchema.js`
- `backend/model/GoalModel.js`
- `backend/model/GoalTransactionModel.js`
- `backend/routes/goalRoutes.js`
- `backend/services/goalService.js`
- `backend/services/portfolioService.js`

## 13. Backend Files Modified

- `backend/index.js`: mounts `/goals` routes.
- `backend/routes/tradingRoutes.js`: uses the reusable portfolio service for `/portfolio` and `/portfolio/summary`.
- `backend/services/goalService.js`: subsequent status consistency fix for completed-goal withdrawals is included in the created service.

No Phase 2 authentication, wallet schema, trading service, or MongoDB connection configuration was replaced.

## 14. Dashboard Files Created

- `dashboard/src/components/Goals.js`

## 15. Dashboard Files Modified

- `dashboard/src/components/Dashboard.js`
- `dashboard/src/components/Menu.js`
- `dashboard/src/index.css`

## 16. Database Changes

New MongoDB collections/models:

- `Goal`
- `GoalTransaction`

Both are user-owned through `userId`. Existing User, Wallet, Holding, Position, Order, and Trade models remain in place. Goal money and transaction money use integer paise fields.

No migrations or automatic reassignment of existing records were added. Existing Phase 2 documents remain untouched.

## 17. Validation Rules

- Goal name is required and trimmed.
- Category, priority, risk preference, and status use explicit allowed values.
- Target amount must be positive.
- Current amount cannot be negative.
- Monthly contribution cannot be negative.
- Active goal target date must be valid and in the future.
- Contribution and withdrawal amounts must be positive.
- Contribution cannot exceed available wallet balance.
- Withdrawal cannot exceed current goal allocation.
- Goal IDs are ownership-scoped and invalid/non-owned goals return not found.

## 18. Security and Ownership Rules

- All goal endpoints use the existing JWT middleware.
- `userId` is always derived from `req.user.id`.
- Request bodies cannot select an owner.
- Every goal and transaction query includes authenticated ownership.
- Wallet changes use the authenticated user’s wallet.
- Cross-user reads, updates, deletes, contributions, and withdrawals are rejected as not found.

## 19. Dependencies Added

None. Phase 3 reuses the existing React, Axios, Express, Mongoose, JWT, bcryptjs, Lucide, and Chart.js dependencies.

## 20. Environment Variables

No new environment variable was added. Existing Phase 2 variables remain required:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=1d
PORT=3002
```

The dashboard may use the existing optional `REACT_APP_API_URL`.

## 21. Testing Performed

### Passed

- Backend JavaScript syntax checks passed for all non-generated backend files.
- Backend Express app loaded successfully.
- Dashboard production build passed with `Compiled successfully`.
- Deterministic goal validation test passed:
  - ₹5,00,000 converted to `50,000,000` paise.
  - ₹25,000 monthly contribution converted to `2,500,000` paise.
  - Zero target was rejected with HTTP-style status 422.
- Browser smoke check confirmed unauthenticated `/goals` redirects to `/login`.

### Not completed

MongoDB-backed goal CRUD, contribution, withdrawal, and cross-user integration tests could not be completed because the existing MongoDB Atlas connection is intermittently unavailable in the environment and previously reported DNS `querySrv ESERVFAIL`. The implementation was not falsely marked as integration-tested.

The dashboard has no automated test files. The production build is the available frontend executable validation.

## 22. Build Results

Dashboard:

```text
npm --prefix D:\Trading_System\dashboard run build
Compiled successfully.
```

Backend syntax and app-load checks passed. Backend startup remains dependent on MongoDB Atlas DNS/network availability.

## 23. Known Limitations

- Goal CRUD and allocation require a working MongoDB connection.
- Mongoose transaction support requires a MongoDB deployment that supports sessions/transactions.
- Current portfolio prices are the existing virtual execution prices; no live market-data provider was added.
- Goals do not forecast investment returns or guarantee completion.
- The portfolio indicators are deterministic observations, not financial advice.
- Existing Add Funds and Withdraw controls outside goal allocation remain presentation-only.
- The current dashboard test package has no automated test files.
- Existing Phase 2 environment/network issues remain documented in `PHASE_2_CORE_FOUNDATION.md`.

## 24. Phase 4 Preparation

Phase 3 prepares a future AI assistant without implementing one:

- `getPortfolioSummary(userId)` is reusable and returns structured wallet, holdings, concentration, allocation, P&L, and insight data.
- `getGoalSummary(userId)` returns structured goal progress and upcoming-goal data.
- `getOwnedGoal(userId, goalId)` provides ownership-scoped goal access.
- Goal progress and portfolio calculations are centralized in backend services rather than duplicated in React.
- Orders, trades, holdings, positions, wallet, goals, and goal transactions are available behind authenticated boundaries.

Phase 4 AI, LLM integration, recommendations, autonomous trading, and AI-generated buy/sell signals were intentionally not implemented.

## 25. Features Intentionally Not Implemented

- Live stock market APIs.
- Real-time prices.
- Zerodha or other brokerage APIs.
- Real-money trading.
- Payment gateways.
- Autonomous trading.
- AI recommendations or buy/sell signals.
- OpenAI, Groq, LangChain, RAG, vector databases, or reinforcement learning.
- Advanced technical analysis, risk engines, or sentiment analysis.
