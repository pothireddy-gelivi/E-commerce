# E-Commerce Backend - Complete Setup Guide

## 🎉 Project Successfully Created!

Your complete E-commerce backend API is ready. This guide will walk you through everything you need to know.

## 📦 What's Included

### ✅ Core Features

- **Authentication** - User registration, login, JWT tokens
- **Product Management** - CRUD operations, search, filtering, reviews
- **Shopping Cart** - Add/remove items, quantity management
- **Order Processing** - Create orders, payment simulation, tracking
- **Security** - Rate limiting, input validation, NoSQL injection prevention

### ✅ Project Structure

Complete separation of concerns with:

- Models (Database schemas)
- Controllers (Business logic)
- Routes (API endpoints)
- Middleware (Auth, validation, error handling)
- Configuration files
- Utilities and helpers
- Tests (Authentication & Products)
- Documentation (Comprehensive API docs & Architecture)

### ✅ Technologies

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB
- **Authentication:** JWT
- **Validation:** Joi
- **Security:** Helmet, Rate Limiting, Input Sanitization

---

## 🚀 Getting Started in 5 Minutes

### Step 1: Navigate to Project

```bash
cd "your project directory"
```

### Step 2: Ensure Dependencies Are Installed

```bash
# If not already installed
npm install
```

### Step 3: Start Development Server

```bash
npm run dev
```

You should see:

```
Server running on port 5000
Environment: development
MongoDB Connected: localhost
```

### Step 4: Test It Works

Open a new terminal and run:

```bash
curl http://localhost:5000/api/health
```

Expected response:

```json
{
  "status": "OK",
  "message": "E-commerce API is running",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

---

## 📚 File Structure Overview

```
ecommerce-backend/
│
├── 📄 Configuration Files
│   ├── .env                    # Environment variables
│   ├── .env.example           # Environment template
│   ├── package.json           # Dependencies & scripts
│   ├── jest.config.js         # Testing configuration
│   └── .gitignore             # Git ignore rules
│
├── 📁 src/                     # Main application code
│   ├── app.js                 # Express setup
│   ├── server.js              # Server entry point
│   │
│   ├── 📁 models/             # Database models
│   │   ├── User.js            # User schema
│   │   ├── Product.js         # Product schema
│   │   ├── Cart.js            # Cart schema
│   │   └── Order.js           # Order schema
│   │
│   ├── 📁 controllers/        # Business logic
│   │   ├── authController.js  # Auth logic
│   │   ├── productController.js
│   │   ├── cartController.js
│   │   └── orderController.js
│   │
│   ├── 📁 routes/             # API routes
│   │   ├── authRoutes.js
│   │   ├── productRoutes.js
│   │   ├── cartRoutes.js
│   │   └── orderRoutes.js
│   │
│   ├── 📁 middleware/         # Custom middleware
│   │   ├── auth.js            # JWT verification
│   │   ├── errorHandler.js    # Error handling
│   │   └── validation.js      # Input validation
│   │
│   ├── 📁 config/             # Configuration
│   │   ├── database.js        # MongoDB connection
│   │   └── jwt.js             # JWT utilities
│   │
│   └── 📁 utils/              # Utilities
│       └── helpers.js         # Helper functions
│
├── 📁 tests/                  # Test files
│   ├── auth.test.js           # Auth tests
│   └── products.test.js       # Product tests
│
├── 📁 docs/                   # Documentation
│   └── api-documentation.md   # Complete API reference
│
├── 📄 Documentation Files
│   ├── README.md              # Main documentation
│   ├── QUICKSTART.md          # Quick start guide
│   ├── ARCHITECTURE.md        # Architecture overview
│   └── CONTRIBUTING.md        # Contributing guidelines
│
├── 🔧 Utility Scripts
│   ├── seed.js                # Database seeding
│   └── .vscode/               # VS Code settings
│
└── 📁 node_modules/           # Dependencies (auto-installed)
```

---

## 🔧 Available Commands

```bash
# Start development server (with auto-reload)
npm run dev

# Start production server
npm start

# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Seed database with sample products
npm run seed
```

---

## 📝 First Time Setup Checklist

- [ ] Navigate to project directory
- [ ] Run `npm install` (if not done automatically)
- [ ] Configure `.env` file (copy from .env.example)
- [ ] Ensure MongoDB is running locally or configure MongoDB Atlas
- [ ] Run `npm run dev` to start server
- [ ] Test health endpoint: `curl http://localhost:5000/api/health`
- [ ] Read API documentation: `docs/api-documentation.md`
- [ ] (Optional) Seed database: `npm run seed`

---

## 🗄️ Database Setup

### Option 1: Local MongoDB (Recommended for Development)

**Windows:**

```bash
# Download from https://www.mongodb.com/try/download/community
# Run installer and follow instructions
# Start MongoDB:
mongod
```

**macOS:**

```bash
brew install mongodb-community
brew services start mongodb-community
```

**Linux:**

```bash
sudo apt-get install -y mongodb
sudo systemctl start mongod
```

### Option 2: MongoDB Atlas (Cloud Database)

1. Create free account: https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string
4. In `.env`, set:

```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce
```

---

## 🧪 Testing the APIs

### 1. Register a User

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "phone": "1234567890"
  }'
```

**Response:** You'll get a token - save it for authenticated requests!

### 2. Create a Product

```bash
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "name": "Laptop",
    "description": "High-performance laptop",
    "price": 999.99,
    "category": "Electronics",
    "stock": 50
  }'
```

### 3. Get All Products

```bash
curl http://localhost:5000/api/products
```

### 4. Add Item to Cart

```bash
curl -X POST http://localhost:5000/api/cart/add \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "productId": "PRODUCT_ID_FROM_STEP_2",
    "quantity": 1
  }'
```

### 5. Create Order

```bash
curl -X POST http://localhost:5000/api/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "paymentMethod": "credit_card"
  }'
```

---

## 🔐 Authentication

All protected endpoints require a JWT token in the `Authorization` header:

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**How to get a token:**

1. Register: `POST /api/auth/register`
2. Login: `POST /api/auth/login`
3. Use the returned token in subsequent requests

---

## 📖 Documentation Files

### Main Documentation

- **README.md** - Complete project overview and features
- **QUICKSTART.md** - Quick start guide (you are here!)
- **ARCHITECTURE.md** - System architecture and design

### API Documentation

- **docs/api-documentation.md** - Comprehensive API reference with all endpoints

### Code Documentation

- Each controller has inline comments
- Models have schema documentation
- Utility functions are self-explanatory

---

## 🐛 Troubleshooting

### Error: "Cannot connect to MongoDB"

**Solution:** Ensure MongoDB is running

```bash
# Check if MongoDB is running
mongosh  # or mongo for older versions
```

### Error: "Port 5000 already in use"

**Solution:** Change port in .env

```
PORT=3001
```

### Error: "npm command not found"

**Solution:** Install Node.js from https://nodejs.org

### Error: "Error validating token"

**Solution:** Token may have expired. Get a new token by logging in again.

### Tests failing

**Solution:** Ensure MongoDB is running and test database is accessible

---

## 🎯 Next Steps

### 1. Understand the Architecture

Read `ARCHITECTURE.md` to understand:

- Project structure
- Data flow
- Security implementation
- Scalability considerations

### 2. Familiarize with API

- Read `docs/api-documentation.md`
- Test all endpoints
- Understand request/response format

### 3. Seed Database (Optional)

```bash
npm run seed
```

This adds 10 sample products to test with.

### 4. Write Tests

- Add more tests in `tests/` directory
- Run tests: `npm test`
- Improve code coverage

### 5. Add Features

Consider implementing:

- Email notifications
- Real payment gateway (Stripe, PayPal)
- Admin dashboard
- Product image uploads
- User wishlist
- Coupon codes

### 6. Deploy

Use any of these platforms:

- Heroku (free tier available)
- Railway
- Render
- AWS
- Azure
- DigitalOcean

---

## 📊 API Features Summary

### Authentication & Users

✅ User registration  
✅ User login  
✅ Profile management  
✅ JWT token generation  
✅ Password hashing

### Products

✅ Get all products (with pagination)  
✅ Get single product  
✅ Create product  
✅ Update product  
✅ Delete product  
✅ Add reviews & ratings  
✅ Search & filter  
✅ Category filtering

### Shopping Cart

✅ Add items to cart  
✅ View cart  
✅ Update quantities  
✅ Remove items  
✅ Clear cart  
✅ Auto-calculate totals

### Orders

✅ Create orders from cart  
✅ Get order history  
✅ Get order details  
✅ Update order status  
✅ Process payments (simulated)  
✅ Cancel orders  
✅ Restore inventory on cancellation

### Security

✅ JWT authentication  
✅ Rate limiting (100 req/15 min)  
✅ Input validation  
✅ NoSQL injection prevention  
✅ Security headers  
✅ CORS enabled  
✅ Password hashing

---

## 💡 Tips for Development

1. **Use Postman or Insomnia** for API testing
2. **Check logs** for errors: `npm run dev`
3. **Read error messages** - they're descriptive
4. **Use MongoDB Compass** to view database
5. **Keep .env secure** - never commit to Git
6. **Write tests** as you add features
7. **Comment complex logic** for future reference

---

## 🔗 Useful Resources

- **Express.js Docs:** https://expressjs.com
- **MongoDB Docs:** https://docs.mongodb.com
- **Mongoose Guide:** https://mongoosejs.com
- **JWT Tokens:** https://jwt.io
- **Postman:** https://www.postman.com

---

## 📞 Support

If you encounter issues:

1. **Check the logs** - run `npm run dev` and look for error messages
2. **Read the docs** - Most answers are in `docs/api-documentation.md`
3. **Check architecture** - See `ARCHITECTURE.md` for system design
4. **Review code comments** - All complex logic is commented

---

## ✨ You're All Set!

Your E-commerce backend is ready!

**Quick start:** `npm run dev`

**Happy coding! 🚀**

---

**Version:** 1.0.0  
**Created:** January 2024  
**License:** MIT
