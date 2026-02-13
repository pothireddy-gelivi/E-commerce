# 🚀 Full-Stack E-Commerce Application - Quick Start Guide

You've successfully created a complete full-stack e-commerce platform! Here's how to run everything.

## 📋 Project Overview

```
new/
├── backend/                 # Node.js/Express API
│   ├── src/
│   │   ├── controllers/    # Business logic
│   │   ├── models/         # MongoDB schemas
│   │   ├── routes/         # API endpoints
│   │   ├── middleware/     # Auth, validation, errors
│   │   └── ...
│   ├── tests/              # Jest unit tests
│   ├── seed.js             # Database seeding script
│   └── package.json        # Backend dependencies
│
└── frontend/                # React/Vite frontend
    ├── src/
    │   ├── pages/          # Page components (10 pages)
    │   ├── components/     # Reusable components
    │   ├── store/          # Zustand state management
    │   └── ...
    ├── node_modules/       # Installed dependencies
    └── package.json        # Frontend dependencies
```

## 🛠️ Prerequisites

- **Node.js** 14+ with npm
- **MongoDB** (local or cloud instance)
- **Git** (optional)

## 🚀 Running the Full Stack

### Option 1: Using Two Terminals (Recommended)

#### Terminal 1 - Start the Backend API

```bash
cd c:\Users\Pothireddy\ Gelivi\Desktop\new
npm run dev
```

This starts the backend server on `http://localhost:5000`

Expected output:

```
✓ Server running on http://localhost:5000
✓ MongoDB connected to mongodb://localhost:27017/ecommerce
```

#### Terminal 2 - Start the Frontend

```bash
cd c:\Users\Pothireddy\ Gelivi\Desktop\new\frontend
npm run dev
```

This starts the frontend dev server on `http://localhost:3000`

Expected output:

```
  VITE v4.3.0  ready in 123 ms

  ➜  Local:   http://localhost:3000/
  ➜  press h to show help
```

#### Access the Application

Open your browser and go to: **http://localhost:3000**

---

## 📝 First Time Setup

### 1. Install Backend Dependencies (if not already done)

```bash
cd c:\Users\Pothireddy\ Gelivi\Desktop\new
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the backend root (if it doesn't exist):

```bash
# copy .env.example to .env
cp .env.example .env
```

Then edit `.env`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

### 3. Seed Database (Optional - for demo data)

```bash
node seed.js
```

This adds 10 sample products to your database.

### 4. Install Frontend Dependencies (if not already done)

```bash
cd frontend
npm install
```

---

## 🎯 Testing the Application

### User Registration & Login

1. Go to http://localhost:3000
2. Click "Register" to create a new account
3. Fill in: Name, Email, Password, Phone
4. Or use demo credentials:
   - **Email**: john@example.com
   - **Password**: password123

### Browse Products

1. Click "Products" in navbar
2. Use filters by category
3. Sort by price or rating
4. Click on any product to see details and reviews

### Add to Cart & Checkout

1. Click "Add to Cart" on any product
2. Go to Cart (click cart icon in navbar)
3. Adjust quantities or remove items
4. Click "Proceed to Checkout"
5. Fill shipping address and payment method
6. Complete order

### View Orders

1. Click profile icon in navbar
2. Go to "Orders"
3. View order history and status

---

## 🔍 Available APIs

### Authentication

- `POST /api/auth/register` - Create new account
- `POST /api/auth/login` - Login and get token
- `GET /api/auth/profile` - Get current user
- `PUT /api/auth/profile` - Update user profile

### Products

- `GET /api/products` - List all products (with filters)
- `GET /api/products/:id` - Get single product
- `POST /api/products/:id/reviews` - Add review

### Cart

- `GET /api/cart` - Get user's cart
- `POST /api/cart` - Add to cart
- `PUT /api/cart/:productId` - Update cart item
- `DELETE /api/cart/:productId` - Remove from cart

### Orders

- `POST /api/orders` - Create new order
- `GET /api/orders` - Get user's orders
- `GET /api/orders/:id` - Get order details
- `PUT /api/orders/:id/cancel` - Cancel order

---

## 📱 Frontend Pages

| Page           | URL           | Login Required | Features                         |
| -------------- | ------------- | -------------- | -------------------------------- |
| Home           | /             | No             | Hero section, featured products  |
| Products       | /products     | No             | Catalog with filters, pagination |
| Product Detail | /products/:id | No             | Details, reviews, add to cart    |
| Cart           | /cart         | No             | Manage items, view total         |
| Checkout       | /checkout     | **Yes**        | Shipping form, order creation    |
| Login          | /login        | No             | Email/password authentication    |
| Register       | /register     | No             | Create new account               |
| Profile        | /profile      | **Yes**        | View/edit user info              |
| Orders         | /orders       | **Yes**        | Order history & tracking         |

---

## 🛠️ Development Commands

### Backend

```bash
cd c:\Users\Pothireddy\ Gelivi\Desktop\new

# Start development server with auto-reload
npm run dev

# Run tests
npm test

# Seed database
node seed.js

# Format code
npm run format
```

### Frontend

```bash
cd frontend

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Format code
npm run format
```

---

## 🐛 Troubleshooting

### Port Already in Use

If port 5000 or 3000 is already in use:

**Backend**: Edit your `.env` and change PORT
**Frontend**: Edit `vite.config.js` and change the port

### MongoDB Connection Error

```
Error: connect ECONNREFUSED 127.0.0.1:27017
```

Solution:

1. Start MongoDB (if local): `mongod`
2. Or use MongoDB Atlas connection string in `.env`

### CORS Errors

If you see CORS errors in frontend console:

- Ensure backend is running on port 5000
- Check that Vite proxy is configured in `frontend/vite.config.js`
- Restart both frontend and backend

### Dependencies Not Installed

If you see module not found errors:

```bash
# Backend
npm install

# Frontend
cd frontend && npm install
```

### Hot Module Replacement (HMR) Not Working

Edit `frontend/vite.config.js` and add:

```javascript
server: {
  middlewareMode: false,
  hmr: {
    host: 'localhost',
    port: 3000
  }
}
```

---

## 📦 Project Structure

### Backend has:

- ✅ 4 database models (User, Product, Cart, Order)
- ✅ 4 controllers with business logic
- ✅ 4 route files with 23 endpoints
- ✅ Authentication with JWT tokens
- ✅ Input validation with Joi
- ✅ Security middleware (Helmet, CORS, rate limiting)
- ✅ Error handling
- ✅ Unit tests
- ✅ Database seeding script

### Frontend has:

- ✅ 10 page components
- ✅ 4 reusable components (Navbar, Footer, ProductCard, ProtectedRoute)
- ✅ 4 Zustand stores (auth, cart, product, order)
- ✅ Full authentication flow
- ✅ Shopping cart
- ✅ Checkout process
- ✅ Order management
- ✅ Responsive design with Tailwind CSS
- ✅ Data persists with localStorage
- ✅ Error handling and loading states

---

## 🎨 Customization

### Colors & Styling

Edit `frontend/tailwind.config.js` for themes

### API Base URL

Edit `frontend/vite.config.js` proxy configuration

### Database

Edit `backend/server.js` MongoDB connection

---

## 📚 Documentation

Full documentation is available:

- [Backend README](./README.md)
- [Backend Quick Start](./QUICKSTART.md)
- [Backend Architecture](./ARCHITECTURE.md)
- [Frontend README](./frontend/README.md)
- [API Reference](./QUICK_REFERENCE.md)

---

## 🎉 You're Ready!

Your complete e-commerce platform is ready to use. Start both servers and visit http://localhost:3000 to begin!

### Next Steps

1. ✅ Run backend: `npm run dev`
2. ✅ Run frontend: `cd frontend && npm run dev`
3. ✅ Open browser: http://localhost:3000
4. ✅ Create account or login with demo credentials
5. ✅ Start shopping!

---

## 💡 Tips

- Use demo credentials to test quickly
- Modify seed.js to add more products
- Check console (F12) for errors
- Use MongoDB Atlas for cloud database
- Deploy frontend to Vercel/Netlify
- Deploy backend to Heroku/Railway/Render

---

## 📞 Support

If you encounter issues:

1. Check console errors (F12 in browser)
2. Check backend logs in terminal
3. Verify both servers are running
4. Check API endpoints in QUICK_REFERENCE.md
5. Review error messages for clues

---

## ✨ Features Implemented

- ✅ User authentication (register/login)
- ✅ Product catalog with filters
- ✅ Product reviews and ratings
- ✅ Shopping cart functionality
- ✅ Order checkout process
- ✅ Order history tracking
- ✅ User profile management
- ✅ Responsive mobile design
- ✅ State management
- ✅ Error handling and validation
- ✅ Secure API with JWT
- ✅ Database persistence

Enjoy! 🎉
