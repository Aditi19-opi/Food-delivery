# Food Delivery Full Stack Project

This repository contains a complete food ordering platform with three apps:

1. Customer web app (React + Vite)
2. Admin dashboard (React + Vite)
3. Backend API server (Node.js + Express + MongoDB + Stripe)

## Project Description

This project is a full stack food delivery application where customers can browse a menu, add items to cart, authenticate, and place orders through a Stripe-powered checkout flow. It also includes an admin dashboard for restaurant-side operations such as adding and removing menu items, viewing incoming orders, and updating delivery status.

The system is split into independent frontend, admin, and backend services so each part can be developed and deployed separately. The backend exposes REST APIs, manages authentication with JWT, stores data in MongoDB, and serves uploaded food images.

## Tech Stack

- Frontend: React, React Router, Axios, React Hook Form, React Icons
- Admin: React, React Router, Axios, React Toastify
- Backend: Node.js, Express, MongoDB (Mongoose), JWT auth, Multer, Stripe
- Tooling: Vite, ESLint

## Project Structure

```text
react-app/
|-- src/                     # Customer app source code
|-- public/                  # Customer app public assets
|-- admin/                   # Admin app (separate Vite app)
|   |-- src/
|   |-- public/
|   `-- package.json
|-- backend/                 # Express API server
|   |-- config/
|   |-- controllers/
|   |-- middleware/
|   |-- models/
|   |-- routes/
|   |-- uploads/
|   `-- package.json
`-- package.json             # Customer app package
```

## Architecture Overview

- Customer app runs on `http://localhost:5173` (Vite default).
- Admin app runs on `http://localhost:5174` (or next available Vite port).
- Backend API runs on `http://localhost:3000`.
- Customer and admin apps communicate with backend REST endpoints.
- Images are served from backend static route: `/images`.
- Checkout is created via Stripe Checkout Sessions.

## Prerequisites

- Node.js 18+ (Node.js 20+ recommended)
- npm 9+
- MongoDB Atlas (or local MongoDB)
- Stripe account and secret key for checkout

## Setup Instructions

Install dependencies for all three apps.

```bash
# customer app
cd react-app
npm install

# admin app
cd admin
npm install

# backend app
cd ../backend
npm install
```

## Environment Variables

Create a `.env` file in `backend/` with:

```env
JWT_SECRET=your_jwt_secret
STRIPE_SECRET_KEY=your_stripe_secret_key
MONGODB_URI=your_mongodb_connection_string
PORT=3000
FRONTEND_URL=http://localhost:5173
```

Important notes:

- The current codebase uses a hardcoded MongoDB URI in `backend/config/db.js`.
- The current codebase uses a hardcoded frontend URL (`http://localhost:5174`) in `backend/controllers/orderController.js` for Stripe success/cancel redirects.
- For production-safe setup, move both values to environment variables.

## Running The Project

Use three terminals.

### 1) Start backend

```bash
cd react-app/backend
npm run dev
```

Backend starts on port `3000`.

### 2) Start customer app

```bash
cd react-app
npm run dev
```

Customer app starts on port `5173` (default).

### 3) Start admin app

```bash
cd react-app/admin
npm run dev
```

Admin app usually starts on port `5174` if `5173` is already in use.

## Available Scripts

### Customer app (`/`)

- `npm run dev`: Start Vite dev server
- `npm run build`: Build production bundle
- `npm run preview`: Preview production build
- `npm run lint`: Run ESLint

### Admin app (`/admin`)

- `npm run dev`: Start Vite dev server
- `npm run build`: Build production bundle
- `npm run preview`: Preview production build
- `npm run lint`: Run ESLint

### Backend app (`/backend`)

- `npm run dev`: Start server with nodemon
- `npm run start`: Start server with node

## Core Features

### Customer App

- Browse food items
- Add/remove items in cart
- Register/login with JWT
- Place order and pay via Stripe checkout
- View order history

### Admin App

- Add food items with image upload
- List all food items
- Remove food items
- View all orders
- Update order status

### Backend API

- User authentication (`/api/user`)
- Food CRUD-like operations (`/api/food`)
- Cart operations (`/api/cart`)
- Order placement and status updates (`/api/order`)

## API Endpoints

Base URL: `http://localhost:3000`

### User Routes

- `POST /api/user/register`
- `POST /api/user/login`

### Food Routes

- `POST /api/food/add` (multipart form-data with image)
- `GET /api/food/list`
- `POST /api/food/remove`

### Cart Routes (auth required)

- `POST /api/cart/add`
- `POST /api/cart/remove`
- `POST /api/cart/get`

### Order Routes

- `POST /api/order/place` (auth required)
- `POST /api/order/verify`
- `POST /api/order/userOrder` (auth required)
- `GET /api/order/list`
- `POST /api/order/status`

You can use `backend/test.rest` to test a subset of endpoints.

## Build For Production

```bash
# customer
cd react-app
npm run build

# admin
cd admin
npm run build
```

Backend production start:

```bash
cd react-app/backend
npm run start
```

## Security And Deployment Notes

- Do not commit real database credentials or API keys.
- Move hardcoded config values into environment variables.
- Restrict CORS to trusted frontend/admin origins in production.
- Use HTTPS in production for all services.
- Configure proper MongoDB user roles and network access.

## Troubleshooting

- If frontend cannot fetch data, check backend is running on port `3000`.
- If image URLs break, confirm backend `/images` static route and `backend/uploads` files.
- If checkout fails, verify `STRIPE_SECRET_KEY` and order payload.
- If auth fails, verify `JWT_SECRET` and token in `Authorization: Bearer <token>` header.

## Future Improvements

- Centralize API base URLs using env variables in frontend/admin.
- Add backend request validation and global error middleware.
- Add role-based admin authorization.
- Add tests (unit + integration) for API and UI.
- Add CI pipeline for lint/build/test.
