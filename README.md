# Tomato — Full-Stack Food Delivery Platform

A multi-app food ordering, fulfillment, and kitchen operations platform consisting of three decoupled services:

1. **Customer Storefront** (`/` — React 19 + Vite)
2. **Admin Operations Console** (`/admin` — React 19 + Vite)
3. **Backend REST API** (`/backend` — Node.js + Express 5 + MongoDB + Stripe)

---

## Key Features & Screens

### Customer Storefront (`src/`)
| Route | Screen | Highlights |
| :--- | :--- | :--- |
| `/` | **Home** | Hero banner, kitchen highlights, cuisine quick-jump rail (`Explore`), **Chef's Signature Picks**, `FREE12` promo banner, 3-step delivery workflow, and mobile companion section |
| `/menu`, `/menu/:category` | **Menu** | Dark editorial header, sticky filter sidebar (cuisine categories with live counts, meal mood chips, max price slider, Saved/In-Basket toggles), Grid & Compact List views, keyword search, sorting, active filter chips, pagination, and floating sticky mini-basket bar |
| `/dish/:id` | **Dish Detail** | Full dish photography, breadcrumb trail, prep time / calorie / portion estimates, basket stepper, favorite toggle, and related dishes in the same category |
| `/favorites` | **Saved Dishes** | Persistent shortlist (`localStorage`), combined menu value, bulk "Add Missing to Basket", and quick-view modal |
| `/offers` | **Deals & Offers** | Active `FREE12` ($10 off) promo card with one-click copy, dynamic one-click **Meal Combo Bundles**, and **Chef Picks Under $16** |
| `/contact` | **Contact Us** | Live support command banner, visual topic selector tiles, 500-char inquiry studio with generated ticket IDs, flagship kitchen hub card, and category-filterable FAQ drawer |
| `/cart` | **Your Basket** | Line-item quantity controls, `FREE12` promo code discount, and order summary |
| `/order` | **Delivery & Checkout** | 3-step checkout progress, delivery address form, and Stripe Checkout redirect |
| `/verify` | **Payment Verification** | Stripe session confirmation and automatic order redirect |
| `/myorders` | **My Orders** | Order history with live 3-stage fulfillment tracker (`Food Processing` → `Out for Delivery` → `Delivered`) |

### Admin Operations Console (`admin/`)
| Route | Screen | Highlights |
| :--- | :--- | :--- |
| `/` | **Overview** | Operations hub linking to Dish Studio, Menu Catalog, Orders, Analytics, and Settings |
| `/add` | **Add Items** | Publish new dishes with image upload (`multipart/form-data`), category, description, and pricing |
| `/list` | **Menu Catalog** | Paginated catalog table with KPI summary cards and item removal |
| `/orders` | **Customer Orders** | Order queue with delivery details, revenue KPIs, and live status updates |
| `/analytics` | **Kitchen Analytics** | Live gross revenue, average order value, fulfillment pipeline breakdown, top ordered dishes, and category catalog vs. demand bars |
| `/settings` | **Kitchen Settings** | Configurable storefront profile, delivery fee defaults, promo code, and dispatch toggles persisted in `localStorage` (`tomato_admin_settings`) |
| `/verify` | **Verification** | Payment verification status view |

---

## Tech Stack

- **Customer Storefront**: React 19, React Router v7, Axios, React Hook Form, React Icons, Vite 7
- **Admin Console**: React 19, React Router v7, Axios, React Toastify, Vite 8
- **Backend API**: Node.js, Express 5, MongoDB (Mongoose 9), JWT (`jsonwebtoken`), `bcrypt`, `validator`, Multer, Stripe

---

## Project Structure

```text
food-delivery/
├── src/                        # Customer storefront source
│   ├── assets/                 # Dish images, icons, and menu metadata
│   ├── components/             # Navbar, Header, Explore, HomeShowcase, FoodItem, DishModal, LoginPopup, Footer, UI primitives
│   ├── pages/                  # Home, Menu, DishDetail, Favorites, Offers, Contact, Cart, PlaceOrder, Verify, Order
│   └── utils/                  # Shared dish image & metadata helpers
├── public/                     # Storefront static assets & favicon
├── admin/                      # Admin console (independent Vite app)
│   ├── src/
│   │   ├── components/         # Navbar, SideBar, custom SVG Icons
│   │   └── pages/              # Add, List, Order, Analytics, Settings, Verify
│   └── package.json
├── backend/                    # Express API server
│   ├── config/db.js            # MongoDB connection (MONGO_URI)
│   ├── controllers/            # userController, foodController, cartController, orderController
│   ├── middleware/auth.js      # JWT Bearer authentication
│   ├── models/                 # userModel, foodmodel, ordermodel
│   ├── routes/                 # userRoute, foodRoute, cartRoute, orderRoute
│   ├── uploads/                # Uploaded dish imagery served at /images
│   └── test.rest               # Sample HTTP requests
└── package.json                # Customer storefront package
```

---

## Prerequisites

- **Node.js** 18+ (20+ recommended)
- **npm** 9+
- **MongoDB** (Atlas or local instance)
- **Stripe** secret key for checkout sessions

---

## Installation & Environment Setup

### 1. Install dependencies for all three apps

```bash
# Customer storefront (root)
npm install

# Admin console
cd admin
npm install

# Backend API
cd ../backend
npm install
```

### 2. Configure environment variables

**Root storefront `.env`** and **`admin/.env`**:
```env
VITE_API_URL=http://localhost:3000
```

**Backend `backend/.env`**:
```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
STRIPE_SECRET_KEY=your_stripe_secret_key
PORT=3000
```

> **Note:** `backend/controllers/orderController.js` currently points Stripe's `success_url` / `cancel_url` to `http://localhost:5174`. Update this to match your running storefront URL (e.g. via an environment variable) when deploying.

---

## Running Locally

Start each service in its own terminal:

```bash
# 1) Backend API (default: http://localhost:3000)
cd backend
npm run dev

# 2) Customer Storefront (default: http://localhost:5173)
npm run dev

# 3) Admin Console (default: http://localhost:5174)
cd admin
npm run dev
```

---

## Available Scripts

### Customer Storefront (`/`)
- `npm run dev` — Start Vite development server
- `npm run build` — Build production bundle into `dist/`
- `npm run preview` — Preview production bundle locally
- `npx eslint src` — Lint customer storefront source files

### Admin Console (`/admin`)
- `npm run dev` — Start Vite development server
- `npm run build` — Build production bundle into `admin/dist/`
- `npm run preview` — Preview admin production bundle
- `npm run lint` — Lint admin source files

### Backend API (`/backend`)
- `npm run dev` — Start API server with `nodemon`
- `npm run start` — Start API server with `node`

---

## API Endpoints

Base URL: `http://localhost:3000` (static dish images served from `/images/<filename>`).

| Group | Method & Path | Auth | Description |
| :--- | :--- | :---: | :--- |
| **User** | `POST /api/user/register` | — | Register account & receive JWT |
| | `POST /api/user/login` | — | Authenticate & receive JWT |
| **Food** | `GET /api/food/list` | — | List all menu items |
| | `POST /api/food/add` | — | Upload dish image (`multipart/form-data`) & create item |
| | `POST /api/food/remove` | — | Delete menu item by ID |
| **Cart** | `POST /api/cart/get` | Bearer JWT | Fetch user's saved cart |
| | `POST /api/cart/add` | Bearer JWT | Increment item quantity in cart |
| | `POST /api/cart/remove` | Bearer JWT | Decrement item quantity in cart |
| **Order** | `POST /api/order/place` | Bearer JWT | Create order & Stripe Checkout session |
| | `POST /api/order/verify` | — | Verify Stripe payment callback |
| | `POST /api/order/userorder` | Bearer JWT | Fetch logged-in user's orders |
| | `GET /api/order/list` | — | List all orders for Admin Console |
| | `POST /api/order/status` | — | Update fulfillment status |

You can also inspect sample requests in [backend/test.rest](backend/test.rest).

---

## Security & Production Notes

- Never commit real `.env` files, MongoDB URIs, JWT secrets, or Stripe keys.
- Restrict `cors()` in `backend/server.js` to trusted storefront and admin origins in production.
- Add role-based authentication middleware to admin-only routes (`/api/food/add`, `/api/food/remove`, `/api/order/list`, `/api/order/status`) before public deployment.
