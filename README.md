# E-commerce Backend

A complete E-commerce backend built with Node.js, Express.js, and MongoDB. Features user authentication with JWT, product catalog, shopping cart, order processing, and payment simulation.

## Features

✅ **User Management**
- User registration and login with JWT authentication
- User profile management
- Password hashing with bcryptjs

✅ **Product Catalog**
- Full CRUD operations for products
- Product categorization
- Inventory management
- Product reviews and ratings
- Search and filtering with pagination

✅ **Shopping Cart**
- Add/remove items
- Update quantities
- Real-time price calculation
- Session-based cart management

✅ **Order Processing**
- Order creation from cart
- Order tracking
- Multiple payment methods support
- Order status management
- Order cancellation with inventory restoration

✅ **Security**
- JWT-based authentication
- Input validation and sanitization
- Rate limiting (100 requests per 15 minutes)
- MongoDB injection prevention
- HTTPS headers with Helmet.js
- CORS configuration

✅ **API Documentation**
- Comprehensive API documentation
- Request/response examples
- Error handling guidelines

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB
- **Authentication:** JWT (JSON Web Tokens)
- **Password Encryption:** bcryptjs
- **Input Validation:** Joi
- **Security:** 
  - Helmet.js (security headers)
  - express-rate-limit (rate limiting)
  - express-mongo-sanitize (NoSQL injection prevention)
  - CORS

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Steps

1. **Clone the repository**
```bash
git clone <repository-url>
cd ecommerce-backend
```

2. **Install dependencies**
```bash
npm install
```

3. **Create environment file**
```bash
cp .env.example .env
```

4. **Configure .env**
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_extremely_secure_secret_key_here
JWT_EXPIRE=7d
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

5. **Start the server**

   Development mode (with auto-reload):
   ```bash
   npm run dev
   ```

   Production mode:
   ```bash
   npm start
   ```

The server will run on `http://localhost:5000`

## Project Structure

```
ecommerce-backend/
├── src/
│   ├── models/
│   │   ├── User.js           # User data model
│   │   ├── Product.js        # Product data model
│   │   ├── Cart.js           # Shopping cart model
│   │   └── Order.js          # Order data model
│   │
│   ├── controllers/
│   │   ├── authController.js       # Authentication logic
│   │   ├── productController.js    # Product operations
│   │   ├── cartController.js       # Cart operations
│   │   └── orderController.js      # Order operations
│   │
│   ├── routes/
│   │   ├── authRoutes.js      # Auth endpoints
│   │   ├── productRoutes.js   # Product endpoints
│   │   ├── cartRoutes.js      # Cart endpoints
│   │   └── orderRoutes.js     # Order endpoints
│   │
│   ├── middleware/
│   │   ├── auth.js            # JWT authentication
│   │   ├── errorHandler.js    # Global error handler
│   │   └── validation.js      # Input validation
│   │
│   ├── config/
│   │   ├── database.js        # MongoDB connection
│   │   └── jwt.js             # JWT utilities
│   │
│   ├── utils/
│   │   └── helpers.js         # Helper functions
│   │
│   ├── app.js                 # Express application setup
│   └── server.js              # Server entry point
│
├── tests/
│   ├── auth.test.js           # Auth tests
│   └── products.test.js       # Product tests
│
├── docs/
│   └── api-documentation.md   # Comprehensive API docs
│
├── package.json               # Project dependencies
├── .env.example              # Environment variables template
├── .gitignore                # Git ignore file
└── README.md                 # This file
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)
- `PUT /api/auth/profile` - Update user profile (protected)

### Products
- `GET /api/products` - Get all products (with pagination)
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (protected)
- `PUT /api/products/:id` - Update product (protected)
- `DELETE /api/products/:id` - Delete product (protected)
- `POST /api/products/:id/review` - Add product review (protected)

### Shopping Cart
- `GET /api/cart` - Get user cart (protected)
- `POST /api/cart/add` - Add item to cart (protected)
- `PUT /api/cart/:productId` - Update cart item (protected)
- `DELETE /api/cart/:productId` - Remove from cart (protected)
- `DELETE /api/cart` - Clear cart (protected)

### Orders
- `POST /api/orders` - Create order (protected)
- `GET /api/orders` - Get user orders (protected)
- `GET /api/orders/:id` - Get order details (protected)
- `PUT /api/orders/:id/status` - Update order status (protected)
- `POST /api/orders/:id/payment` - Process payment (protected)
- `PUT /api/orders/:id/cancel` - Cancel order (protected)

### Health Check
- `GET /api/health` - API health status

For detailed API documentation, see [API Documentation](./docs/api-documentation.md)

## Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch
```

## Sample Data for Testing

### Register User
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

### Create Product
```bash
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "name": "Laptop",
    "description": "High-performance laptop for work and gaming",
    "price": 999.99,
    "category": "Electronics",
    "stock": 50
  }'
```

### Add to Cart
```bash
curl -X POST http://localhost:5000/api/cart/add \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "productId": "PRODUCT_ID",
    "quantity": 1
  }'
```

## Security Features

1. **Authentication & Authorization**
   - JWT-based authentication
   - Protected routes require valid token
   - Passwords hashed with bcrypt

2. **Input Validation**
   - Joi schema validation
   - Sanitization of user inputs
   - Protection against NoSQL injection

3. **Rate Limiting**
   - 100 requests per 15 minutes per IP
   - Prevents API abuse

4. **Security Headers**
   - Helmet.js for HTTP security headers
   - CORS enabled for safe cross-origin requests

5. **Data Protection**
   - Password hashing
   - Sensitive fields excluded from responses
   - Input sanitization

## Error Handling

The API returns structured error responses:

```json
{
  "success": false,
  "message": "Error message",
  "errors": ["Detailed error messages"]
}
```

Common status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `429` - Too Many Requests
- `500` - Internal Server Error

## Environment Variables

```env
PORT                        # Server port (default: 5000)
NODE_ENV                    # Environment (development/production)
MONGODB_URI                 # MongoDB connection string
JWT_SECRET                  # JWT secret key
JWT_EXPIRE                  # JWT expiration time (default: 7d)
RATE_LIMIT_WINDOW_MS        # Rate limit window in ms
RATE_LIMIT_MAX_REQUESTS     # Max requests per window
```

## Deployment

### Deploy to Heroku

1. Create Heroku app:
```bash
heroku create your-app-name
```

2. Set environment variables:
```bash
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set JWT_SECRET=your_secret_key
heroku config:set NODE_ENV=production
```

3. Deploy:
```bash
git push heroku main
```

### Deploy to other platforms

For deployment to AWS, Azure, DigitalOcean, or other platforms:
1. Install platform CLI
2. Configure environment variables
3. Deploy using platform-specific commands

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For issues, questions, or suggestions:
1. Check existing GitHub issues
2. Create a new issue with detailed description
3. Include error messages and steps to reproduce

## Future Enhancements

- [ ] Email notifications
- [ ] Real payment gateway integration (Stripe, PayPal)
- [ ] Admin dashboard
- [ ] Product image uploads
- [ ] User wishlist
- [ ] Coupon and discount codes
- [ ] Order tracking with real-time updates
- [ ] Advanced analytics

## Changelog

### Version 1.0.0 (Initial Release)
- User authentication with JWT
- Complete product management
- Shopping cart functionality
- Order processing with payment simulation
- Comprehensive API documentation
- Input validation and error handling
- Rate limiting and security features

---

**Made with ❤️ for developers**

**Happy Coding!** 🚀
