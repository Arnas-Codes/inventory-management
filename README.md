# Inventory and Order Management API

A minimal Express backend using JavaScript ES modules. Use Node.js 24 LTS.

```sh
npm ci
npm run dev
```

For production, install runtime dependencies with `npm ci --omit=dev` and run `npm start`.

Open `http://localhost:3000/api/health` to check that the server is running. The endpoint returns HTTP `200` with `{"status":"ok"}`. Unknown routes return JSON with HTTP `404`.

Set `PORT` in the environment or copy `.env.example` to `.env` and edit it. The default port is `3000`. Prisma 7 and the PostgreSQL driver are installed for future setup. The server and health endpoint run without a database connection. Set `DATABASE_URL` when you configure Prisma.
