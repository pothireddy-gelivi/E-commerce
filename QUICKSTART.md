# E-commerce Backend - Quick Start Guide

## Project Setup Completed! ✅

Your complete E-commerce backend project has been created with the following structure:

### 📁 Project Structure
```
ecommerce-backend/
├── src/
│   ├── models/              # MongoDB Schemas
│   ├── controllers/         # Business Logic
│   ├── routes/              # API Endpoints
│   ├── middleware/          # Auth, Validation, Error Handling
│   ├── config/              # Database & JWT Config
│   ├── utils/               # Helper Functions
│   ├── app.js               # Express App Setup
│   └── server.js            # Server Entry Point
│
├── tests/                   # Unit Tests
├── docs/                    # API Documentation
├── package.json             # Dependencies
├── .env.example             # Environment Template
└── README.md                # Full Documentation
```

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
```bash
# Copy environment template
cp .env.example .env

# Edit .env with your settings
# Required:
# - MONGODB_URI (MongoDB connection string)
# - JWT_SECRET (Your secure secret key)
```

### 3. Start Development Server
```bash
npm run dev
```

### 4. Access API
```
Base URL: http://localhost:5000/api
Health Check: http://localhost:5000/api/health
```

## 📚 Features Included

✅ **Authentication**
- JWT-based user authentication
- Password hashing with bcrypt
- Protected routes

✅ **Products**
- Full CRUD operations
- Search & filtering
- Pagination
- Reviews & ratings

✅ **Shopping Cart**
- Add/remove items
- Real-time price calculation
- Session-based management

✅ **Orders**
- Order creation & tracking
- Payment simulation
- Order status management
- Cancellation with stock restoration

✅ **Security**
- Input validation
- Rate limiting
- NoSQL injection prevention
- CORS enabled
- Helmet.js headers

## 📖 API Documentation

See [docs/api-documentation.md](docs/api-documentation.md) for:
- Complete endpoint reference
- Request/response examples
- Error handling
- Authentication details

## 🧪 Testing

```bash
# Run all tests
npm test

# Watch mode
npm run test:watch
```

## 🔧 Development Commands

```bash
npm start          # Production mode
npm run dev        # Development with auto-reload
npm test           # Run tests
npm run test:watch # Watch tests
```

## 📝 Sample Requests

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Get Products
```bash
curl http://localhost:5000/api/products?page=1&limit=10
```

### Create Product (Auth Required)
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

## 🗄️ Database Setup

### Local MongoDB

```bash
# Windows
# Download from https://www.mongodb.com/try/download/community
# Run: mongod

# macOS
brew install mongodb-community
brew services start mongodb-community

# Linux
sudo apt-get install -y mongodb
sudo systemctl start mongod
```

### Cloud MongoDB (MongoDB Atlas)

1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string
4. Add to .env:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce
```

## 🔐 Security Checklist

- [ ] Change JWT_SECRET in .env
- [ ] Set NODE_ENV=production for production
- [ ] Use MongoDB Atlas with restrictions
- [ ] Enable HTTPS in production
- [ ] Configure CORS for your domain
- [ ] Use strong passwords for MongoDB
- [ ] Set rate limits appropriately
- [ ] Use environment-specific configs

## 🚀 Deployment

### Heroku
```bash
heroku create your-app-name
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set JWT_SECRET=your_secret
git push heroku main
```

### Other Platforms
- Railway: https://railway.app
- Render: https://render.com
- AWS: https://aws.amazon.com
- Vercel: https://vercel.com
- DigitalOcean: https://www.digitalocean.com

## 📞 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check MONGODB_URI format
- Verify network access on MongoDB Atlas

### Port Already in Use
```bash
# Change PORT in .env file
PORT=3001
```

### Dependency Issues
```bash
# Clear cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

## 📚 Learning Resources

- Express.js: https://expressjs.com
- MongoDB: https://docs.mongodb.com
- JWT: https://jwt.io
- Mongoose: https://mongoosejs.com

## 🤝 Next Steps

1. **Setup MongoDB** - Configure your database
2. **Start Server** - Run `npm run dev`
3. **Test APIs** - Use provided curl examples
4. **Read Docs** - See api-documentation.md
5. **Add Features** - Extend the project
6. **Deploy** - Deploy to production

## 📋 Project Checklist

- [ ] Install dependencies
- [ ] Configure .env file
- [ ] Setup MongoDB
- [ ] Start development server
- [ ] Test health endpoint
- [ ] Test register/login
- [ ] Create sample products
- [ ] Test shopping cart
- [ ] Create an order
- [ ] Review API documentation

## ⭐ What's Next?

Consider adding:
- Email notifications
- Real payment integration (Stripe/PayPal)
- Admin dashboard
- Product image uploads
- User wishlist
- Coupon codes
- Order tracking updates
- Analytics

## 📄 License

MIT - Feel free to use for personal or commercial projects

---

**Happy Coding! 🎉**

For questions or issues, check the README.md or API documentation.
