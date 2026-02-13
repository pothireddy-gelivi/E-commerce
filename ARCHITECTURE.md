# Project Architecture

## Overview

This E-commerce Backend follows a **layered architecture pattern** with clear separation of concerns:

```
┌─────────────────────────────────────────────────────────┐
│                  HTTP Requests                          │
└────────────────────┬────────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────────┐
│         Middleware Layer                                │
│  ├─ Authentication (JWT)                               │
│  ├─ Validation (Input validation)                       │
│  ├─ Error Handling (Global error handler)              │
│  └─ Security (Rate limiting, Helmet)                   │
└────────────────────┬────────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────────┐
│         Routes Layer                                    │
│  ├─ /api/auth (Authentication routes)                  │
│  ├─ /api/products (Product routes)                     │
│  ├─ /api/cart (Cart routes)                            │
│  └─ /api/orders (Order routes)                         │
└────────────────────┬────────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────────┐
│      Controllers Layer                                  │
│  ├─ authController (Auth logic)                        │
│  ├─ productController (Product logic)                  │
│  ├─ cartController (Cart logic)                        │
│  └─ orderController (Order logic)                      │
└────────────────────┬────────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────────┐
│    Data Access Layer (Models)                           │
│  ├─ User Model                                         │
│  ├─ Product Model                                      │
│  ├─ Cart Model                                         │
│  └─ Order Model                                        │
└────────────────────┬────────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────────┐
│        Database Layer                                   │
│  └─ MongoDB (via Mongoose)                             │
└─────────────────────────────────────────────────────────┘
```

## Directory Structure

```
src/
├── models/                  # Database Models (Mongoose schemas)
│   ├── User.js             # User authentication & profile
│   ├── Product.js          # Product catalog
│   ├── Cart.js             # Shopping cart
│   └── Order.js            # Order management
│
├── controllers/             # Business Logic
│   ├── authController.js    # Register, login, profile
│   ├── productController.js # CRUD operations, reviews
│   ├── cartController.js    # Cart operations
│   └── orderController.js   # Order processing
│
├── routes/                  # API Routes
│   ├── authRoutes.js        # /api/auth endpoints
│   ├── productRoutes.js     # /api/products endpoints
│   ├── cartRoutes.js        # /api/cart endpoints
│   └── orderRoutes.js       # /api/orders endpoints
│
├── middleware/              # Custom Middleware
│   ├── auth.js              # JWT verification
│   ├── errorHandler.js      # Global error handling
│   └── validation.js        # Input validation (Joi)
│
├── config/                  # Configuration Files
│   ├── database.js          # MongoDB connection
│   └── jwt.js               # JWT utilities
│
├── utils/                   # Utility Functions
│   └── helpers.js           # Helper functions
│
├── app.js                   # Express app setup & middleware
└── server.js                # Server entry point
```

## Data Models

### User Model

```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  phone: String,
  address: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: String
  },
  role: String (user | admin),
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Product Model

```javascript
{
  _id: ObjectId,
  name: String,
  description: String,
  price: Number,
  category: String (Electronics | Clothing | Books | Home | Sports | Other),
  stock: Number,
  rating: Number (0-5),
  reviews: [
    {
      userId: ObjectId,
      userName: String,
      rating: Number,
      comment: String,
      createdAt: Date
    }
  ],
  image: String (URL),
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Cart Model

```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  items: [
    {
      productId: ObjectId,
      quantity: Number,
      price: Number,
      addedAt: Date
    }
  ],
  totalPrice: Number,
  totalItems: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### Order Model

```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  orderNumber: String (unique),
  items: [
    {
      productId: ObjectId,
      productName: String,
      quantity: Number,
      price: Number,
      subtotal: Number
    }
  ],
  totalAmount: Number,
  shippingAddress: Object,
  paymentMethod: String (credit_card | debit_card | paypal | stripe),
  paymentStatus: String (pending | completed | failed),
  orderStatus: String (pending | confirmed | shipped | delivered | cancelled),
  trackingNumber: String,
  notes: String,
  createdAt: Date,
  updatedAt: Date
}
```

## API Request/Response Flow

### Example: Add Item to Cart

```
1. Client Request
   POST /api/cart/add
   Headers: { Authorization: "Bearer <token>" }
   Body: { productId: "123", quantity: 2 }

2. Route Handler (cartRoutes.js)
   - Routes to cartController.addToCart

3. Middleware
   - Auth middleware verifies JWT token
   - Validation middleware validates input
   - Extracts user ID from token

4. Controller Logic (cartController.js)
   - Check product exists
   - Check stock availability
   - Find or create cart
   - Add/update item in cart
   - Calculate totals
   - Save to database

5. Response
   {
     success: true,
     message: "Item added to cart",
     data: { /* cart object */ }
   }
```

## Authentication Flow

```
1. User Registration
   POST /api/auth/register
   └─ Create new user with hashed password
   └─ Generate JWT token
   └─ Return user & token

2. User Login
   POST /api/auth/login
   └─ Find user by email
   └─ Compare password with hash
   └─ Generate JWT token
   └─ Return user & token

3. Protected Requests
   Any request with Authorization header
   └─ Middleware extracts & verifies token
   └─ If valid: Continue with user context
   └─ If invalid: Return 401 Unauthorized
```

## Error Handling Strategy

```
400 Bad Request
├─ Validation errors
├─ Insufficient stock
└─ Invalid input

401 Unauthorized
├─ Missing token
├─ Invalid token
└─ Expired token

403 Forbidden
├─ Unauthorized access to resource
└─ Insufficient permissions

404 Not Found
├─ Product not found
├─ Order not found
└─ Route not found

429 Too Many Requests
└─ Rate limit exceeded

500 Internal Server Error
└─ Server error
```

## Security Measures

1. **Authentication**
   - JWT tokens with expiration
   - Password hashing with bcrypt
2. **Authorization**
   - Token verification middleware
   - User context in requests
3. **Input Validation**
   - Joi schema validation
   - Sanitization of inputs
4. **Rate Limiting**
   - 100 requests per 15 minutes
   - IP-based tracking
5. **Data Protection**
   - MongoDB injection prevention
   - NoSQL injection prevention
   - CORS configuration
   - Security headers (Helmet)

## Scalability Considerations

### Current Implementation

- Single server instance
- Direct MongoDB connection
- In-memory rate limiting

### Future Improvements

- Redis for caching
- Message queues (Bull, RabbitMQ)
- Database replication
- Load balancing
- Microservices architecture
- CDN for static assets
- API gateway

## Database Indexing

Recommended indexes for performance:

```javascript
// User
db.users.createIndex({ email: 1 }, { unique: true });

// Products
db.products.createIndex({ category: 1 });
db.products.createIndex({ name: "text" });

// Cart
db.carts.createIndex({ userId: 1 }, { unique: true });

// Orders
db.orders.createIndex({ userId: 1 });
db.orders.createIndex({ orderNumber: 1 }, { unique: true });
```

## Testing Strategy

### Unit Tests

- Controllers
- Models
- Utility functions

### Integration Tests

- API endpoints
- Database operations
- Authentication flow

### Test Locations

- `/tests/auth.test.js` - Authentication tests
- `/tests/products.test.js` - Product tests

## Environment Variables

```
Development
└─ NODE_ENV=development
   ├─ Debug errors displayed
   ├─ No rate limiting
   └─ MongoDB local instance

Production
└─ NODE_ENV=production
   ├─ Minimal error disclosure
   ├─ Rate limiting enabled
   └─ MongoDB production instance
   └─ JWT_SECRET must be strong
```

## Deployment Considerations

1. **Environment Setup**
   - Use production MongoDB instance
   - Set strong JWT_SECRET
   - Enable HTTPS
   - Configure CORS for allowed domains

2. **Performance**
   - Implement caching
   - Use CDN for assets
   - Optimize database queries
   - Monitor response times

3. **Monitoring**
   - Log errors and requests
   - Monitor database performance
   - Track API usage
   - Alert on errors

4. **Backup**
   - Regular database backups
   - Version control
   - Database snapshots

## Dependencies Overview

| Package                | Purpose                    |
| ---------------------- | -------------------------- |
| express                | Web framework              |
| mongoose               | MongoDB ODM                |
| jsonwebtoken           | JWT authentication         |
| bcryptjs               | Password hashing           |
| joi                    | Input validation           |
| express-rate-limit     | Rate limiting              |
| cors                   | Cross-origin requests      |
| helmet                 | Security headers           |
| express-mongo-sanitize | NoSQL injection prevention |
| dotenv                 | Environment variables      |

## Workflow

### Adding a New Feature

1. **Create Model** (if needed)
   - Define schema in `models/`
2. **Create Controller**
   - Business logic in `controllers/`
3. **Create Routes**
   - API endpoints in `routes/`
4. **Create Middleware** (if needed)
   - Auth, validation in `middleware/`
5. **Add Tests**
   - Unit tests in `tests/`
6. **Update Documentation**
   - Endpoint docs in `docs/api-documentation.md`
7. **Test & Debug**
   - Use `npm run dev`
   - Use tools like Postman

---

**Architecture Version:** 1.0.0  
**Last Updated:** January 2024
