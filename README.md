# Full-Stack E-Commerce & Order Management Application

A full-stack e-commerce web application featuring user and seller authentication, product catalog management, cart persistence, address handling, and integrated online payments via Stripe with webhook and client-side fallback verification.

---

## 🛠 Tech Stack

- **Frontend:** React, React Router, Context API, Tailwind CSS, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (via Mongoose)
- **Media Storage:** Cloudinary (Product image uploads)
- **Payment Processing:** Stripe (Checkout API + Webhook Integration)
- **Deployment:** Vercel

---

## 🌟 Core Features & Requirements

### 1. Full Authentication Flow
- **User Authentication:** Registration, Login, and JWT-based session management.
- **Role Isolation:** Separate routes for general users and sellers.
- **Protected Routes:** Express middleware (`authUser`, `authSeller`) protecting private endpoints and React client-side route guards.

### 2. CRUD Resources (5 Resources Implemented)
- **Users:** Registration, authentication, user profile management.
- **Products:** Sellers can create, read, update, and delete product listings; public catalog viewing.
- **Cart:** Add, update, increment, decrement, and clear user cart items linked to database records.
- **Addresses:** Manage user shipping addresses (create, read, update, delete).
- **Orders:** Place orders (COD and Stripe Online Payment), fetch user order history, update order status (`isPaid`), and handle cancellation/cleanup.

### 3. Stripe Payment Integration & Verification
- **Stripe Checkout Sessions:** Redirects users to secure Stripe-hosted payment pages with line items and custom order metadata.
- **Dual-Layer Payment Verification:**
  - **Asynchronous Webhooks:** Signature-verified `checkout.session.completed` handler updating `isPaid` and resetting `cartItems` in MongoDB.

---

## 🚀 Environment Variables Setup

Create a `.env` file in the root directory of your backend:

```env
PORT=4000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key

# Cloudinary Configuration
CLOUDINARY_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_SECRET_KEY=your_cloudinary_secret_key

# Stripe Configuration
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# Client App URL
CLIENT_URL=http://localhost:5173

```

---

## ⚙️ Installation & Running Locally

### Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Start development server
npm run dev

```

### Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start Vite development server
npm run dev

```

---

## 📡 API Endpoints Overview

### Auth & User (`/api/user`)

* `POST /api/user/register` - Register a new user
* `POST /api/user/login` - Authenticate user & receive JWT token

### Product Management (`/api/product`)

* `GET /api/product/list` - Fetch all products
* `POST /api/product/add` - Add new product (Seller authenticated)
* `POST /api/product/remove` - Delete product listing (Seller authenticated)

### Cart Operations (`/api/cart`)

* `POST /api/cart/add` - Add item to user cart (User authenticated)
* `POST /api/cart/update` - Modify quantity of cart items (User authenticated)
* `POST /api/cart/get` - Fetch active user cart data (User authenticated)

### Address Management (`/api/address`)

* `POST /api/address/add` - Save new shipping address
* `GET /api/address/list` - Fetch all shipping addresses for current user

### Orders & Stripe (`/api/order` & `/stripe`)

* `POST /api/order/cod` - Place order using Cash on Delivery
* `POST /api/order/stripe` - Initialize Stripe Checkout session
* `GET /api/order/user` - Fetch authenticated user order history
* `POST /stripe` - Express raw body endpoint for Stripe Webhook listener

---

## 🛠 Webhook Testing (Local Development)

To test Stripe webhooks locally without deployment:

1. Install and authenticate the Stripe CLI:
```bash
stripe login

```


2. Forward events to your local Express server:
```bash
stripe listen --forward-to localhost:4000/stripe

```


3. Copy the output signing secret (`whsec_...`) into your backend `.env` as `STRIPE_WEBHOOK_SECRET`.

---

## 📂 Project Structure

```text
├── backend/
│   ├── config/          # Database and Cloudinary connection scripts
│   ├── controllers/     # Controller logic (user, product, cart, order, address)
│   ├── middleware/      # Auth & raw body parsing middlewares
│   ├── models/          # Mongoose schemas (User, Product, Order, Address)
│   ├── routes/          # Express route declarations
│   └── server.js        # Express app entry point
│
└── frontend/
    ├── src/
    │   ├── assets/      # Static assets & images
    │   ├── components/  # Reusable UI components (Navbar, Footer, ProductItem)
    │   ├── context/     # React Context API for global cart & auth state
    │   ├── pages/       # View components (Home, Cart, PlaceOrder, Verify, MyOrders)
    │   └── App.jsx      # Main application router

```

```

