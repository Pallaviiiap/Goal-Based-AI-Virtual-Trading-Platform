# Trading System

A React-based trading-platform prototype with a public marketing site, a separate portfolio dashboard, and an Express/Mongoose API backed by MongoDB.

The repository currently contains three independently runnable applications:

- `frontend`: the public React marketing and information site.
- `dashboard`: the React trading dashboard UI.
- `backend`: the Express API used by the dashboard for holdings, positions, and order creation.

The codebase is a work in progress. The dashboard now has Phase 2 JWT authentication and virtual-account foundations, while several market values remain static and live market data is not implemented.

## 1. Project Title

### Project name

Trading System

### One-line description

A prototype investment platform with a React landing site, portfolio dashboard, and MongoDB-backed trading API.

### Overview

The public site presents information about products, pricing, support, and the fictional brokerage brand used by the UI. The dashboard presents a watchlist, portfolio tables, charts, funds information, and buy/sell order dialogs. The dashboard reads holdings and positions from the backend and posts new orders to it.

## 2. Project Overview

### Purpose and problem addressed

The project prototypes the UI and basic data plumbing for a retail investment/trading application. It demonstrates how a React client can display portfolio data and submit a basic order to an Express API that persists data with Mongoose.

### Target users

The UI is aimed at retail investors and traders. No user account model or identity system currently exists, so all displayed data is shared/static application data rather than user-specific data.

### Main functionality currently present

- Public marketing pages for home, about, products, pricing, support, and a placeholder signup page.
- Dashboard navigation for summary, orders, holdings, positions, funds, and apps.
- Static watchlist data with buy and sell actions.
- A buy dialog and sell dialog that post orders to `POST /newOrder`.
- Holdings and positions fetched from the backend with Axios.
- Doughnut and bar charts using Chart.js.
- MongoDB schemas and models for users, wallets, holdings, positions, orders, and virtual trades.
- JWT-protected dashboard APIs with per-user virtual wallets and paper-trading order execution.

The dashboard does not currently implement live quotes, fund transfers, real-money trading, or a production deployment configuration. MongoDB availability is required for authentication and trading APIs.

### Overall architecture

```text
frontend (React marketing site, default port 3000)
		|
		| independent application; no API calls to backend
		v
backend (Express API, default port 3002) <--> MongoDB via Mongoose
		^
		|
dashboard (React trading UI, default port 3000)
```

The dashboard uses hard-coded `http://localhost:3002` URLs for its API calls. The public `frontend` application does not link programmatically to the dashboard or backend in the current source.

## 3. Complete Project Structure

Generated dependencies, build output, and lockfile internals are omitted from this tree.

```text
Trading_System/
├── readme.md
├── backend/
│   ├── .env                         # Local MongoDB connection variable; do not commit secrets
│   ├── index.js                     # Express server, middleware, routes, and DB startup
│   ├── package.json
│   ├── model/
│   │   ├── HoldingsModel.js
│   │   ├── OrdersModel.js
│   │   └── PositionsModel.js
│   └── schemas/
│       ├── HoldingsSchema.js
│       ├── OrdersSchema.js
│       └── PositionsSchema.js
├── dashboard/
│   ├── package.json
│   ├── public/
│   │   ├── index.html
│   │   ├── logo.png
│   │   └── robots.txt
│   └── src/
│       ├── index.js
│       ├── index.css
│       ├── data/data.js
│       └── components/
│           ├── App.js
│           ├── BuyActionWindow.css
│           ├── BuyActionWindow.js
│           ├── Dashboard.js
│           ├── DoughnoutChart.js
│           ├── Funds.js
│           ├── GeneralContext.js
│           ├── Holdings.js
│           ├── Home.js
│           ├── Menu.js
│           ├── Orders.js
│           ├── Positions.js
│           ├── SellActionWindow.js
│           ├── Summary.js
│           ├── TopBar.js
│           ├── VerticalGraph.js
│           └── WatchList.js
└── frontend/
		├── package.json
		├── public/
		│   ├── index.html
		│   ├── manifest.json
		│   ├── robots.txt
		│   ├── fontawesome/           # Vendored Font Awesome assets
		│   └── media/images/          # Marketing-site images and SVGs
		└── src/
				├── index.js
				├── index.css
				├── test/Hero.test.js
				└── landing_page/
						├── Footer.js
						├── NotFound.js
						├── OpenAccount.js
						├── TopNavbar.js
						├── about/
						│   ├── AboutPage.js
						│   ├── Hero.js
						│   └── Team.js
						├── home/
						│   ├── Awards.js
						│   ├── Education.js
						│   ├── Hero.js
						│   ├── Homepage.js
						│   ├── Pricing.js
						│   └── Stats.js
						├── pricing/
						│   ├── Brokerage.js
						│   ├── Hero.js
						│   └── PricingPage.js
						├── products/
						│   ├── Hero.js
						│   ├── LeftSection.js
						│   ├── ProductPaje.js
						│   ├── RightSection.js
						│   └── Universe.js
						├── signup/signup.js
						└── support/
								├── CreateTicket.js
								├── Hero.js
								└── SupportPage.js
```

## 4. Detailed Folder-by-Folder Explanation

### `backend/`

Contains the CommonJS Node.js service. `index.js` configures Express, enables CORS and JSON parsing, connects Mongoose to MongoDB, and exposes the three API routes. `schemas/` defines Mongoose field shapes and `model/` turns those schemas into models used by the server.

### `backend/model/`

Contains the `Holdings`, `Positions`, and `Orders` Mongoose model definitions. Each model imports one schema from `backend/schemas/` and is imported by `backend/index.js`.

### `backend/schemas/`

Contains the MongoDB document schemas. These files define field names and JavaScript/Mongoose types but do not define validation rules, required fields, indexes, or relationships.

### `dashboard/`

Contains the authenticated-looking but currently unauthenticated trading UI. It is a standalone Create React App. `src/index.js` mounts the router, `Home` composes the top bar and dashboard, and `components/` contains all dashboard views and widgets. `data/data.js` provides static watchlist and fallback/demo data.

### `dashboard/src/components/`

Contains layout, route views, context, order dialogs, tables, and Chart.js wrappers. `Holdings.js` and `Positions.js` fetch backend data; `BuyActionWindow.js` and `SellActionWindow.js` submit orders; `GeneralContext.js` controls dialog visibility.

### `frontend/`

Contains the independent public marketing site, also bootstrapped with Create React App. `src/index.js` defines the public routes and renders the shared navbar and footer around them. `landing_page/` groups page-level sections by route. `public/media/images/` stores the images and SVGs referenced by those components, while `public/fontawesome/` contains vendored Font Awesome assets.

### `frontend/src/landing_page/`

Contains static presentation components for the home, about, pricing, products, support, signup, and not-found routes. These components mostly render text, images, Bootstrap classes, and empty anchors; they do not call the backend.

## 5. Detailed File-by-File Explanation

### Backend files

#### `backend/index.js`

The server entry point. It loads `.env` with `dotenv`, creates an Express app, enables unrestricted CORS with `cors()`, and parses JSON with `body-parser`. It imports all three models, selects `PORT` from the environment or `3002`, and reads `MONGO_URL` for the MongoDB connection.

It defines `GET /allHoldings`, `GET /allPositions`, and `POST /newOrder`, then starts listening. The currently commented blocks contain old seed routes for holdings and positions; they are inactive and should not be treated as API endpoints. Database connection errors are not handled by the active startup code. The active order handler also passes `req.body.mode` into a document property named `mode`, while `OrdersSchema.js` defines `model`; this mismatch should be resolved in application code before relying on persisted order mode values.

#### `backend/schemas/HoldingsSchema.js`

Defines `HoldingsSchema` with `name: String`, `qty: Number`, `avg: Number`, `price: Number`, `net: String`, and `day: String`.

#### `backend/schemas/PositionsSchema.js`

Defines `PositionsSchema` with `product: String`, `name: String`, `qty: Number`, `avg: Number`, `price: Number`, `net: String`, `day: String`, and `isLoss: Boolean`.

#### `backend/schemas/OrdersSchema.js`

Defines `OrdersSchema` with `name: String`, `qty: Number`, `price: Number`, and `model: String`. There is no timestamp, account/user reference, validation, or explicit order side field in this schema. The server currently sends `mode`, not `model`.

#### `backend/model/HoldingsModel.js`, `backend/model/PositionsModel.js`, and `backend/model/OrdersModel.js`

Each file imports Mongoose's model factory and its matching schema, creates a model named `Holdings`, `Positions`, or `Orders`, and exports it for `backend/index.js`. Mongoose therefore manages the corresponding MongoDB collections through its normal collection-name pluralization.

### Dashboard files

#### `dashboard/src/index.js`

Creates the React root, imports global CSS, and wraps a single `Home` route (`/*`) in `BrowserRouter` and `React.StrictMode`.

#### `dashboard/src/components/Home.js`

Renders `TopBar` followed by `Dashboard`, forming the main dashboard shell.

#### `dashboard/src/components/Dashboard.js`

Creates the two-column dashboard layout. It places `WatchList` inside `GeneralContextProvider` and defines child routes for `/`, `/orders`, `/holdings`, `/positions`, `/funds`, and `/apps`. The route components are `Summary`, `Orders`, `Holdings`, `Positions`, `Funds`, and `App` respectively.

#### `dashboard/src/components/GeneralContext.js`

Creates a React context with open/close functions for buy and sell dialogs. The provider stores each dialog's open state and selected stock symbol, then renders `BuyActionWindow` or `SellActionWindow` when requested. It is local UI state only; it does not store portfolio or server state.

#### `dashboard/src/components/WatchList.js`

Renders the static watchlist from `data.js`, a search input whose value is not used for filtering, item price/change indicators, hover actions, and a doughnut chart. Buy and Sell buttons invoke context functions with the stock symbol. Analytics and More buttons have no implemented action. The chart label mapping reads `Name` while the data uses lowercase `name`, so those labels are currently undefined.

#### `dashboard/src/components/BuyActionWindow.js`

Maintains quantity and price state and posts `{ name, qty, price, mode: "BUY" }` to `http://localhost:3002/newOrder` with Axios. It closes the dialog immediately after invoking the request and does not await or handle request errors. The cancel control closes the dialog.

#### `dashboard/src/components/SellActionWindow.js`

Maintains quantity and price state and posts the same order shape with `mode: "SELL"`. It awaits the Axios request, logs success, logs errors, and closes the dialog only after a successful request. It shares styling with `BuyActionWindow` through `BuyActionWindow.css`.

#### `dashboard/src/components/Holdings.js`

Fetches `GET /allHoldings` once on mount and renders a table. It calculates current value and profit/loss in the browser from `price`, `qty`, and `avg`, displays totals that are hard-coded, and renders a bar chart. The chart label mapping also uses `Name` rather than the schema's lowercase `name`. The unused `holdings` import is commented out in the source.

#### `dashboard/src/components/Positions.js`

Fetches `GET /allPositions` once on mount and renders product, instrument, quantity, average, last traded price, profit/loss, and day change. It calculates profit/loss client-side. The heading currently displays the literal text `Positions (allPositions.length)` instead of evaluating the array length. Static `holdings` and `positions` imports remain in the file but are not used by the rendered table.

#### `dashboard/src/components/Orders.js`

Displays a “no orders today” message and a link back to the dashboard. It does not fetch or display orders from MongoDB.

#### `dashboard/src/components/Summary.js`

Displays hard-coded equity, margin, holdings count, current value, investment, and profit/loss figures. It contains no API request or calculation from backend data.

#### `dashboard/src/components/Funds.js`

Displays hard-coded equity/fund figures, Add funds and Withdraw controls, and a commodity-account prompt. These controls are links without implemented transfer behavior.

#### `dashboard/src/components/Menu.js` and `dashboard/src/components/TopBar.js`

`Menu.js` renders dashboard navigation links, tracks a local selected menu index, and toggles a profile state that currently has no dropdown content. `TopBar.js` renders fixed NIFTY 50 and SENSEX values of `100.2` and embeds `Menu`.

#### `dashboard/src/components/App.js`

Renders only the `Apps` heading for the `/apps` route.

#### `dashboard/src/components/DoughnoutChart.js` and `dashboard/src/components/VerticalGraph.js`

Register the relevant Chart.js scales/elements and wrap `Doughnut` and `Bar` from `react-chartjs-2`. `VerticalGraph.js` also exports static chart options titled “Holdings”.

#### `dashboard/src/data/data.js`

Exports static arrays named `watchlist`, `holdings`, and `positions`. These are demo values used primarily by the watchlist and chart code; the holdings and positions screens use backend requests instead.

#### `dashboard/src/index.css` and `dashboard/src/components/BuyActionWindow.css`

Provide global dashboard layout, table, button, funds, and order-dialog styles. The dialog stylesheet positions the modal-like container absolutely and supplies buy/sell form styling.

### Frontend files

#### `frontend/src/index.js`

Creates the React root and defines routes with `BrowserRouter`: `/`, `/signup`, `/about`, `/products`, `/pricing`, `/support`, and `*` for `NotFound`. `TopNavbar` and `Footer` are rendered for every route. The route elements and most markup are static; no API client is used here.

#### `frontend/src/landing_page/TopNavbar.js`, `Footer.js`, `OpenAccount.js`, and `NotFound.js`

These are shared or simple page components. `TopNavbar` links to the public routes and loads the logo asset. `Footer` renders company/support/account text and external market/regulatory links. `OpenAccount` renders a static CTA. `NotFound` renders a 404 message. The CTA buttons and many footer links do not have implemented application behavior.

#### `frontend/src/landing_page/home/`

`Homepage.js` composes `Hero`, `Awards`, `Stats`, `Pricing`, `Education`, and `OpenAccount`. Those section components render static marketing copy and images for the home page; their links are mostly empty anchors. `Hero.js` includes the home hero image and a non-navigating signup button.

#### `frontend/src/landing_page/about/`

`AboutPage.js` composes `Hero` and `Team`. The two sections render static company and team copy and an image; they do not receive input or fetch data.

#### `frontend/src/landing_page/products/`

`ProductPaje.js` composes the technology hero, repeated `LeftSection`/`RightSection` product sections, and `Universe`. The sections are parameterized by image and descriptive props for Kite, Console, Coin, Kite Connect API, and Varsity. Their demo, learn-more, app-store, and related links are passed as empty strings in the current page. `Universe.js` displays partner logos and a static signup button.

#### `frontend/src/landing_page/pricing/`

`PricingPage.js` composes `Hero`, `OpenAccount`, and `Brokerage`. These files render static pricing claims, product pricing cards, brokerage notes, and links without calculators or server integration.

#### `frontend/src/landing_page/support/`

`SupportPage.js` composes `Hero` and `CreateTicket`. `Hero.js` renders a support search input, topic links, and featured links with no search or ticket behavior. `CreateTicket.js` renders topic lists for account opening, account, funds, Console, Coin, and other areas; its links are empty anchors.

#### `frontend/src/landing_page/signup/signup.js`

Renders only the text `Signup page`. There is no signup form, account creation request, validation, or authentication flow.

#### `frontend/src/index.css` and `frontend/public/index.html`

`index.css` supplies global typography and support-page layout rules. `public/index.html` is the Create React App HTML shell and loads Bootstrap from jsDelivr and local Font Awesome CSS. The site title remains `React App`.

#### `frontend/src/test/Hero.test.js`

Contains React Testing Library tests for the home hero image and signup button. The test is the only test file in the repository. The button query passes a string that looks like a regular expression (`'/signup now/i'`) rather than a JavaScript regular expression, so the test should be checked before being treated as a reliable passing test.

#### `frontend/public/media/images/` and `frontend/public/fontawesome/`

The image directory contains the logos, hero artwork, product artwork, badges, and other raster/SVG assets referenced by the marketing components. `fontawesome/` contains vendored Font Awesome CSS, JavaScript, metadata, SVG, and webfont resources. These are static assets, not application logic.

## 6. Frontend Architecture

There are two separate React 19/Create React App frontends.

### Public marketing frontend (`frontend`)

- **Framework:** React with `react-dom` and `react-router-dom`.
- **Entry point:** `frontend/src/index.js`.
- **Routes:** `/`, `/signup`, `/about`, `/products`, `/pricing`, `/support`, and `*`.
- **State management:** no global state; pages are static components.
- **API/context handling:** no API calls and no React context.
- **Forms:** the support search input is visual only; there is no signup or ticket form submission.
- **Charts:** none.
- **Styling:** Bootstrap 5 loaded from the public HTML page, local CSS, Bootstrap utility classes, and local Font Awesome assets.
- **Third-party libraries:** React, React Router, Axios (declared but not used in the inspected source), Create React App tooling, Testing Library, and web-vitals.

### Trading dashboard (`dashboard`)

- **Framework:** React with `react-dom`, `react-router-dom`, and Create React App.
- **Entry point:** `dashboard/src/index.js`.
- **Routes:** a catch-all `Home` route plus nested dashboard routes `/`, `/orders`, `/holdings`, `/positions`, `/funds`, and `/apps`.
- **State management:** local React state and `GeneralContext` for buy/sell dialog visibility. There is no centralized server-state cache.
- **API handling:** Axios requests are hard-coded to `http://localhost:3002`.
- **Forms:** quantity and price inputs in buy and sell dialogs.
- **Charts:** Chart.js through `react-chartjs-2`, using a doughnut chart for watchlist prices and a bar chart for holdings.
- **Styling:** `dashboard/src/index.css` and `BuyActionWindow.css`, with Material UI components/icons used for tooltips and watchlist icons.

### Component relationships

`Home` renders `TopBar` and `Dashboard`. `Dashboard` renders the context provider and `WatchList`, plus the nested route view. `WatchList` opens buy/sell windows through `GeneralContext`; those windows call the backend directly. `Holdings` and `Positions` call the backend on mount and render the response.

### Typical dashboard action flow

For a buy or sell order:

```text
WatchList hover action
	-> GeneralContextProvider stores the selected symbol and opens a dialog
	-> BuyActionWindow or SellActionWindow reads quantity and price
	-> Axios POST http://localhost:3002/newOrder
	-> Express route builds an OrdersModel document
	-> Mongoose saves the document to MongoDB
	-> response text is returned
	-> sell dialog logs the response and closes; buy dialog closes immediately
```

For portfolio display:

```text
Holdings or Positions mounts
	-> Axios GET /allHoldings or /allPositions
	-> Express queries the matching Mongoose model
	-> JSON document array is returned
	-> React state is updated
	-> table and chart render the returned values
```

The marketing frontend has no corresponding API flow.

## 7. Backend Architecture

### Server and middleware

`backend/index.js` creates the Express app, enables all-origin CORS with `cors()`, and parses JSON request bodies with `body-parser.json()`. There are no custom routers, controllers, services, authentication middleware, authorization checks, request validators, centralized error handlers, or external service clients.

### API endpoints

#### `GET /allHoldings`

- **Purpose:** return all holdings documents.
- **Request:** no parameters or body.
- **Response:** JSON array from `HoldingsModel.find({})`.
- **Files:** `backend/index.js`, `backend/model/HoldingsModel.js`, `backend/schemas/HoldingsSchema.js`.
- **Database operation:** MongoDB find on the Mongoose `Holdings` model.
- **Authentication:** none.
- **Consumers:** `dashboard/src/components/Holdings.js`.

#### `GET /allPositions`

- **Purpose:** return all positions documents.
- **Request:** no parameters or body.
- **Response:** JSON array from `PositionsModel.find({})`.
- **Files:** `backend/index.js`, `backend/model/PositionsModel.js`, `backend/schemas/PositionsSchema.js`.
- **Database operation:** MongoDB find on the Mongoose `Positions` model.
- **Authentication:** none.
- **Consumers:** `dashboard/src/components/Positions.js`.

#### `POST /newOrder`

- **Purpose:** create an order document.
- **Request body used by the server:** `name`, `qty`, `price`, and `mode`.
- **Response:** plain text `Order placed successfully` after calling `newOrder.save()`.
- **Files:** `backend/index.js`, `backend/model/OrdersModel.js`, `backend/schemas/OrdersSchema.js`.
- **Database operation:** MongoDB insert through `OrdersModel`.
- **Authentication:** none.
- **Consumers:** `BuyActionWindow.js` and `SellActionWindow.js`.
- **Important current behavior:** the save call is not awaited or caught, and the schema declares `model` rather than `mode`, so the submitted side may not be persisted as intended.

The commented `/new`, `/addHoldings`, and `/addPositions` code in `index.js` is inactive and is not part of the API.

## 8. Database

### Technology and connection

The backend uses MongoDB through Mongoose. `backend/index.js` reads `MONGO_URL` from `backend/.env` and calls `mongoose.connect(uri)` inside the `app.listen` callback. The active code does not await the connection or handle connection failure. The default API port is `3002`; `PORT` can override it.

### Collections and schemas

Mongoose models are named `Holdings`, `Positions`, and `Orders`; Mongoose normally maps these model names to pluralized MongoDB collection names.

| Model | Fields defined in schema | Used by |
| --- | --- | --- |
| `Holdings` | `name` (String), `qty` (Number), `avg` (Number), `price` (Number), `net` (String), `day` (String) | `GET /allHoldings`, dashboard Holdings view |
| `Positions` | `product` (String), `name` (String), `qty` (Number), `avg` (Number), `price` (Number), `net` (String), `day` (String), `isLoss` (Boolean) | `GET /allPositions`, dashboard Positions view |
| `Orders` | `name` (String), `qty` (Number), `price` (Number), `model` (String) | `POST /newOrder`, buy/sell dialogs |

There are no declared relationships, user/account foreign keys, custom CRUD services, indexes, required fields, or schema-level validation rules. Holdings and positions are read; orders are inserted. No route reads orders back.

## 9. Application/Data Flow

### Load holdings

1. The user navigates to `/holdings` in the dashboard.
2. `Dashboard.js` renders `Holdings` for the nested route.
3. `Holdings.js` runs a mount-time Axios request to `GET http://localhost:3002/allHoldings`.
4. `backend/index.js` calls `HoldingsModel.find({})`.
5. MongoDB returns the documents through Mongoose.
6. The response array is stored in component state.
7. The component calculates current value and profit/loss and renders the table and bar chart.

### Load positions

1. The user navigates to `/positions`.
2. `Positions.js` requests `GET http://localhost:3002/allPositions`.
3. The backend queries `PositionsModel` and returns JSON.
4. The component stores the response and calculates/render positions and profit/loss.

### Place a buy or sell order

1. The user hovers over a watchlist item and selects Buy or Sell.
2. `WatchListActions` calls the appropriate function from `GeneralContext` with the stock symbol.
3. The context provider renders the selected action window.
4. The user enters quantity and price.
5. The action window posts `name`, `qty`, `price`, and `mode` to `/newOrder`.
6. The backend constructs and saves an `OrdersModel` document and returns a text response.
7. The sell window logs the response and closes after success; the buy window closes immediately after starting the request.
8. No order list or holdings/positions refresh is triggered.

### Browse the public site

1. `frontend/src/index.js` matches the browser path.
2. `TopNavbar` and `Footer` render around the selected page.
3. The selected static page composes its section components and public image assets.
4. No backend request or database operation occurs.

## 10. Authentication and Security

Authentication and authorization are not implemented. There are no login or real signup flows, password handling, JWTs, sessions, protected routes, user records, or authorization middleware.

The backend enables unrestricted CORS and accepts JSON requests. It has no active input validation, rate limiting, CSRF protection, security-header middleware, centralized error handling, or request authentication. `passport`, `passport-local`, and `passport-local-mongoose` are declared in `backend/package.json` but are not imported or configured in the active source.

The backend requires a MongoDB connection string through `MONGO_URL`; `PORT` is optional. Secret values must be supplied locally and must not be written into this README or committed. The existing local `.env` file contains a credential-bearing connection string and should be rotated/removed from version control if it has been exposed.

## 11. Technologies Used

### Frontend: public site

- React 19
- React DOM
- React Router DOM
- Create React App / `react-scripts`
- Bootstrap 5.3 loaded from the public HTML page
- Local Font Awesome assets

### Frontend: dashboard

- React 19
- React DOM
- React Router DOM
- Create React App / `react-scripts`
- Axios
- Material UI and Material UI icons
- Emotion React and Emotion Styled
- Chart.js
- `react-chartjs-2`

### Backend

- Node.js CommonJS modules
- Express 5
- `body-parser`
- `cors`
- `dotenv`
- Mongoose
- Nodemon for the development start script

### Database

- MongoDB, accessed with Mongoose

### Testing and development tools

- React Testing Library
- Jest DOM
- User Event testing utilities
- Create React App test/build/start scripts

### Deployment

No deployment configuration, hosting configuration, Dockerfile, CI workflow, or production process manager is present in the inspected repository. Create React App build scripts are available in both frontends, but no deployment target is defined.

## 12. Installation and Setup

### Prerequisites

- Node.js and npm compatible with the installed React and backend dependencies.
- Access to a MongoDB deployment reachable from the backend.
- Three terminal sessions are convenient if running both frontends and the API together.

### Install dependencies

Run each command from the repository root:

```powershell
cd backend
npm install

cd ..\dashboard
npm install

cd ..\frontend
npm install
```

### Configure the backend

Create `backend/.env` with the variable name below and provide your own MongoDB connection string locally:

```env
MONGO_URL=
```

Do not copy credentials from any existing environment file into documentation or source control. `PORT` is optional and defaults to `3002`.

### Start the backend

```powershell
cd backend
npm start
```

This runs `nodemon index.js` and serves the API on `http://localhost:3002` by default.

### Start the dashboard

```powershell
cd dashboard
npm start
```

Create React App normally uses `http://localhost:3000`. The dashboard expects the backend at `http://localhost:3002`.

### Start the public frontend

```powershell
cd frontend
npm start
```

The public frontend also defaults to `http://localhost:3000`. If it is run at the same time as the dashboard, assign a different Create React App port in that terminal, for example:

```powershell
cd frontend
$env:PORT=3001
npm start
```

The source currently contains no shared root script to start all three applications.

### Available scripts

`backend/package.json`:

- `npm start`: runs `nodemon index.js`.

`dashboard/package.json` and `frontend/package.json`:

- `npm start`: starts the Create React App development server.
- `npm run build`: creates a production build in that app's `build/` directory.
- `npm test`: starts the Create React App test runner.
- `npm run eject`: ejects Create React App configuration; this is irreversible.

## 13. Environment Variables

The variable names used by the active backend source are:

```env
MONGO_URL=
PORT=
```

`MONGO_URL` is needed for the MongoDB connection. `PORT` is optional and defaults to `3002`. The React applications do not read environment variables in the inspected source; their dashboard API URL is hard-coded to `http://localhost:3002`.

## Current Limitations and Incomplete Areas

- The project has two separate React applications rather than one integrated frontend flow.
- The public marketing signup route remains a placeholder; authentication is implemented in the dashboard application.
- Dashboard authentication uses JWTs stored in browser localStorage for this prototype.
- Watchlist values, summary values, fund values, index values, and several totals are hard-coded.
- The watchlist search, Analytics, More, Add funds, Withdraw, and Open Account controls have no implemented behavior.
- The Orders page does not read the orders collection.
- The backend does not expose an order-read endpoint.
- The `OrdersSchema` field is named `model`, but the API request uses `mode`.
- Backend writes and reads have limited error handling and no validation.
- The dashboard uses hard-coded localhost API URLs and has no configurable API base URL.
- Several components retain commented-out code or unused imports from earlier implementation attempts.

Phase 2 implementation details, API behavior, database ownership rules, and validation results are documented in [PHASE_2_CORE_FOUNDATION.md](PHASE_2_CORE_FOUNDATION.md).

Phase 3 goal-based investing and deterministic portfolio intelligence are documented in [PHASE_3_GOAL_BASED_INVESTING.md](PHASE_3_GOAL_BASED_INVESTING.md).

The dashboard exposes the deterministic portfolio intelligence at the protected `/portfolio-intelligence` route.