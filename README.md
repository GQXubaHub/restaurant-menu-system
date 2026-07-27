# Mos Eisley Cantina Menu System

A full-stack restaurant menu system for Chalmun's Mos Eisley Cantina, with separate dishes and drinks APIs, search, item details, ratings, and a React frontend.

## Project Structure

- `backend/`
  - `server.js`: Express HTTP server and route registration.
  - `routes/`: API routers for `dishes` and `drinks`.
  - `db/`: SQLite schema and setup scripts.
- `frontend/`
  - `src/`: React app source code.
  - `vite.config.js`: Vite config with proxy to backend.

## Features

- Full CRUD operations for dishes and drinks
- Search by item name and description
- Item detail view with image, price, and description
- Rating system with average score and review count
- Local persistence via SQLite with SQL initialization and sample data

## Overview

This project is a lightweight full-stack web application for Chalmun's Mos Eisley Cantina. It provides a menu browsing experience where users can view dishes and drinks, search the catalog, open item details, and leave ratings.

The frontend is built with React and Vite, while the backend is built with Express and uses SQLite for local data storage. The application is designed to be easy to run locally and simple to understand for development and demonstration purposes.

## Application Flow

- The frontend loads the menu from the backend API and renders the available dishes and drinks.
- Users can search items and select one to view more details.
- Ratings are submitted through the API and stored in the SQLite database.
- The app uses a simple local database so it can run without additional infrastructure.

## How to Run

From the project root:

```powershell
npm install
npm run setup-db
npm run start-backend
```

Open a second terminal and run:

```powershell
cd frontend
npm run dev -- --host 127.0.0.1
```

Then open:

- Frontend: http://127.0.0.1:5173/
- Backend API: http://localhost:4000/

## Setup Instructions

### Prerequisites

- Node.js 18+ installed
- npm available in your PATH

### Install and initialize

```powershell
cd restaurant-menu-system
npm install
npm run setup-db
```

### Run the app

```powershell
npm run start-backend
npm run start-frontend
```

Open the frontend at `http://localhost:5173`.

## API Endpoints

Dishes:

- `GET /api/dishes`
- `POST /api/dishes`
- `GET /api/dishes/:id`
- `PUT /api/dishes/:id`
- `DELETE /api/dishes/:id`
- `POST /api/dishes/:id/rate`

Drinks:

- `GET /api/drinks`
- `POST /api/drinks`
- `GET /api/drinks/:id`
- `PUT /api/drinks/:id`
- `DELETE /api/drinks/:id`
- `POST /api/drinks/:id/rate`

## Architecture and Technical Decisions

### Backend

- **Express**: chosen for its simplicity and broad adoption for REST APIs.
- **SQLite**: provides embedded persistence with zero additional infrastructure, ideal for demo and local development.
- **Better SQLite3**: selected for its synchronous API, fast performance, and ease of use in a small app.
- **Separate tables** for `dishes` and `drinks`: keeps API endpoints explicit and matches the requirement for distinct resources.
- **Ratings table**: a shared `ratings` table stores scores for both dishes and drinks, avoiding duplication while preserving item separation.

Alternative backend approaches considered:

- PostgreSQL / MySQL: more robust for production, but added unnecessary complexity for local setup.
- Single `items` table with category field: simpler schema, but less explicit for separate CRUD routes and harder to satisfy the requirement for distinct resource endpoints.

### Frontend

- **React + Vite**: chosen for fast startup, developer experience, and modern frontend tooling.
- **Proxying `/api` requests** through Vite: avoids CORS complexity and keeps frontend code simple.
- **Component-driven UI**: `ItemCard`, `ItemDetails`, and `SearchBar` keep the page easy to maintain.

Alternative frontend approaches considered:

- React Router: useful for deep-linking, but omitted here to keep the UI straightforward and focused on core menu browsing.
- TypeScript: would improve type safety, but plain React/JS reduces onboarding friction for a demo app.

## Database Setup

The SQLite database is created automatically by `backend/db/setup.js` using the schema in `backend/db/init.sql`.

The schema includes:

- `dishes(id, name, description, price, image_url)`
- `drinks(id, name, description, price, image_url)`
- `ratings(id, item_type, item_id, score, created_at)`

Sample data is inserted on initial setup.
