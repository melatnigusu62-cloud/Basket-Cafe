# Basket Cafe

React + Vite frontend, Node.js + Express API, and PostgreSQL menu storage.

## Run on Windows

Install Node.js 22.12+ and PostgreSQL, or use Docker Desktop for the database.
Open PowerShell in this folder and run the following commands.

```powershell
npm install
Copy-Item .env.example .env
```

For the included local PostgreSQL container, run

```powershell
docker compose up -d --wait
```

If using an existing PostgreSQL installation, create a database named
`basket_cafe` and edit `DATABASE_URL` in `.env` to match your local account.

Then initialize the tables and start the app.

```powershell
npm run db:init
npm run dev
```

Open the Vite URL printed in the terminal, usually http://localhost:5173.
The API runs on http://localhost:3001. Keep the terminal open while using the site.

## Menu content

The initial menu contains example items and no prices. Edit the PostgreSQL
`categories` and `menu_items` tables to set the real menu. Prices are in ETB.
Set `available` to false to hide an item. The seed script preserves existing rows.
The site reads the menu from `GET /api/menu`.

## Production build

```powershell
npm run build
npm start
```

The Express server serves the built site at http://localhost:3001.
Set the database connection in `.env` for your deployment environment.

The photos are illustrative stock images. Replace them with actual café photos
and add the verified address, opening hours, and contact details before publishing.
The map link searches for Basket Cafe in Injibara.

## Ordering
Customers can add items to their order, select dine-in or takeaway, and pay at
the café. Orders are saved in PostgreSQL. Run `npm.cmd run db:init` after updates
to create the order tables.

Staff can open a second terminal in this folder and run
`node server/staff-orders.js` to list new orders. To mark order 123 completed,
run `node server/staff-orders.js --complete 123`.
