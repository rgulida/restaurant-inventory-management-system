# Restaurant Inventory Management System

A full-stack React and Express application to track restaurant inventory, manage recipes and dynamic costs, process draft orders automatically, and log waste reports.

## Features Included (FR1-FR7)
- **Inventory Tracking**: Real-time stock depletion and automatic low-stock alerts.
- **Order Management**: Generates draft purchase orders for items below threshold, allowing managers to approve and receive orders directly.
- **Recipe Management**: Create recipes with dynamically calculated total costs based on current inventory pricing.
- **Expiration Tracking**: Identifies and flags ingredients expiring in 3 days or less.
- **Waste Reporting**: Log food waste by reason (Spoilage, Prep Error) and analyze the financial impact.

## Quick Start (Using Docker)

The easiest way to run the entire project (both client and server) is using Docker.

1. Ensure [Docker Desktop](https://www.docker.com/products/docker-desktop/) is installed and running.
2. From the root directory (`RestraurantSystem`), run:
   ```bash
   docker-compose up --build
   ```
3. The frontend will be available at: `http://localhost:5173`
4. The backend API will be available at: `http://localhost:3000`

## Manual Start (Without Docker)

If you prefer to run the apps manually using Node.js:

**Start the Backend Server:**
```bash
cd server
npm install
node app.js
```

**Start the Frontend Client:**
```bash
cd client
npm install
npm run dev
```

## Data Management
The system utilizes lightweight JSON files for storage, located in `server/data/`. All updates (like logging waste or receiving orders) automatically read and write directly to these local JSON files.
