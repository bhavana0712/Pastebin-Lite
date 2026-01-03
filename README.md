# Pastebin-Lite

A secure, ephemeral text storage application allowing users to create text pastes with optional time-based expiry (TTL) and view-count limits.

## Project Description

Pastebin-Lite is a Full-Stack Node.js and React application that allows users to:
1.  **Create Pastes**: Encrypt and store arbitrary text.
2.  **Share Links**: Generate unique URLs for sharing.
3.  **Set Constraints**: Apply "Burn after reading" (view limits) or time limits (TTL).

## Architecture

*   **Frontend**: React 18 (Client-side routing via `BrowserRouter`).
*   **Backend**: Node.js + Express.
*   **Persistence**: File-based JSON storage (`database.json`) for simplicity and portability in this assignment.

## How to Run the App Locally

### Prerequisites
* Node.js v18+
* npm

### Setup

1. **Install dependencies**
    ```bash
    npm install
    ```

2. **Start the API** (port 3000)
    ```bash
    npm start
    ```

3. **Start the frontend** (port 5173)
    ```bash
    npm run dev
    ```

The Vite dev server proxies `/api/*` requests to the Express backend, so keep both processes running while developing. Visit [http://localhost:5173](http://localhost:5173) to use the app.

### Production Build

1. Build the client assets
    ```bash
    npm run build
    ```

2. Serve via Express (includes API + static assets)
    ```bash
    npm start
    ```

The application is now available at [http://localhost:3000](http://localhost:3000). Ensure `database.json` persists wherever you deploy.

### Configuration

| Variable | Default | Purpose |
| --- | --- | --- |
| `VITE_API_BASE_URL` | `` (same origin) | Override when hosting the React app separately from the Express API. |

### Deploy to Render + Neon

- Create a Neon database and copy `DATABASE_URL`.
- In Render, create a Web Service from this repo.
- Set Environment Variables:
    - `DATABASE_URL` = your Neon connection string
    - `NODE_ENV` = `production` (optional)
- Build Command:
    - `npm install && npm run build`
- Start Command:
    - `npm start`
- (Optional) Run migration once after setting `DATABASE_URL`:
    - `npm run migrate`

After deployment, your app will be available at `https://<service>.onrender.com`. API requests are served from `/api/*` on the same origin.

## API Endpoints

*   `POST /api/pastes`: Create a new paste.
*   `GET /api/pastes/:id`: Retrieve a paste (view count incremented).
*   `GET /api/healthz`: Check server and database health.

## Persistence

The application uses a local file `database.json` to store paste data. This ensures data survives server restarts, satisfying the robustness requirement for local testing.

## Testing Mode

The backend respects the `x-test-now-ms` header to allow deterministic testing of expiry logic.
