# 🚀 E-Commerce Backend - QUICK REFERENCE

## ONE-LINER START

```bash
npm run dev
```

Then visit: http://localhost:5000/api/health

---

## 📁 Project Root Files

| File               | What It Contains                      |
| ------------------ | ------------------------------------- |
| package.json       | Dependencies & scripts                |
| .env               | Configuration (edit before first run) |
| .env.example       | Configuration template                |
| README.md          | Full project documentation            |
| QUICKSTART.md      | 5-minute setup guide                  |
| GETTING_STARTED.md | Detailed setup guide                  |
| ARCHITECTURE.md    | System design explanation             |
| PROJECT_SUMMARY.md | This file - complete overview         |
| jest.config.js     | Testing configuration                 |
| seed.js            | Database seeding script               |

---

## 📂 Source Code Structure

```
src/
├── models/          → Database schemas (User, Product, Cart, Order)
├── controllers/     → Business logic (4 controllers)
├── routes/          → API endpoints (4 route files)
├── middleware/      → Auth, validation, error handling
├── config/          → Database & JWT configuration
├── utils/           → Helper functions
├── app.js           → Express app setup
└── server.js        → Server entry point (run this!)
```

---

## 🔑 Essential Commands

```bash
npm run dev              # Start development server (auto-reload)
npm start               # Start production server
npm test                # Run tests
npm run test:watch      # Watch tests
npm run seed            # Populate database with sample products
```

---

## 🌐 API Base URL

```
http://localhost:5000/api
```

### Health Check

```bash
curl http://localhost:5000/api/health
```

---

## 🔒 Authentication

**Get Token:**

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@test.com",
    "password": "password123"
  }'
```

**Use Token:**

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## 📊 Database Models

| Model   | Purpose                     |
| ------- | --------------------------- |
| User    | Authentication & profiles   |
| Product | Product catalog & inventory |
| Cart    | Shopping cart               |
| Order   | Order tracking              |

---

## 🛣️ API Endpoint Groups

### Authentication (5 endpoints)

- Register / Login / Profile / Update / Health

### Products (7 endpoints)

- List / Get / Create / Update / Delete / Review

### Cart (5 endpoints)

- View / Add / Update / Remove / Clear

### Orders (6 endpoints)

- Create / List / Get / Update Status / Pay / Cancel

**Total: 23 endpoints**

---

## 🔧 Configuration

### .env Variables

```
PORT                    # Server port (default: 5000)
MONGODB_URI            # Database connection
JWT_SECRET             # Secret for tokens
NODE_ENV               # development/production
```

### Database Connection

```
Local: mongodb://localhost:27017/ecommerce
Cloud: mongodb+srv://user:pass@cluster.mongodb.net/ecommerce
```

---

## 📝 Test Database

```bash
# Reset & populate with samples
npm run seed
```

This creates 10 sample products in categories:

- Electronics (USB-C, Laptop Stand, Headphones)
- Clothing (T-Shirt, Running Shoes)
- Books (JavaScript guide, Pragmatic Programmer)
- Home (Desk Lamp, Coffee Maker)
- Sports (Yoga Mat)

---

## 🐛 Common Issues

| Issue                  | Solution                  |
| ---------------------- | ------------------------- |
| Port 5000 in use       | Change PORT in .env       |
| MongoDB not connecting | Start MongoDB: `mongod`   |
| No modules             | Run: `npm install`        |
| Tests fail             | Ensure MongoDB is running |

---

## 📚 Documentation

| Document                  | Read When                 |
| ------------------------- | ------------------------- |
| README.md                 | Want full overview        |
| QUICKSTART.md             | Want to start in 5 min    |
| GETTING_STARTED.md        | Need setup help           |
| ARCHITECTURE.md           | Want to understand design |
| docs/api-documentation.md | Building with the API     |
| PROJECT_SUMMARY.md        | Want complete checklist   |

---

## 🎯 Typical Workflow

### 1. First Time Setup

```bash
npm install        # Auto-done
npm run dev        # Start server
```

### 2. Test an Endpoint

```bash
# Register user
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@test.com","password":"pass123"}'

# Copy the token from response
TOKEN="your-token-here"

# Use token for next requests
curl http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer $TOKEN"
```

### 3. Create & Test Resources

```bash
# Create product
curl -X POST http://localhost:5000/api/products \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"Laptop","price":999.99,...}'

# Add to cart
curl -X POST http://localhost:5000/api/cart/add \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"productId":"ID","quantity":1}'

# Create order
curl -X POST http://localhost:5000/api/orders \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"paymentMethod":"credit_card"}'
```

---

## 🚀 Ready to Deploy?

### Pre-deployment Checklist

- [ ] Change JWT_SECRET in .env
- [ ] Use production MongoDB
- [ ] Set NODE_ENV=production
- [ ] Test all endpoints
- [ ] Run tests: `npm test`
- [ ] Check documentation is updated

### Deploy To

- Heroku: `git push heroku main`
- Railway: Connect GitHub repo
- Render: Connect GitHub repo
- AWS: Use Elastic Beanstalk
- Azure: Use App Service

---

## 📞 Quick Help

**Need API reference?** → See docs/api-documentation.md  
**Need to understand code?** → See ARCHITECTURE.md  
**Need to deploy?** → See README.md  
**Need setup help?** → See GETTING_STARTED.md

---

## ✅ What's Included

✅ Complete backend code (24 files)  
✅ 4 database models  
✅ 4 controllers with business logic  
✅ 23 API endpoints  
✅ JWT authentication  
✅ Rate limiting & security  
✅ Input validation  
✅ Error handling  
✅ Tests with Jest  
✅ Seed script for data  
✅ Complete documentation

---

## 🎓 Project Stats

- **Source Files:** 24
- **API Endpoints:** 23
- **Database Models:** 4
- **Controllers:** 4
- **Middleware:** 3
- **Test Files:** 2
- **Documentation Files:** 6
- **Total Lines of Code:** ~3,500+
- **Dependencies:** 10

---

## 🎉 You're All Set!

```bash
cd your-project-directory
npm run dev
# Visit http://localhost:5000/api/health
```

**Happy Coding! 🚀**

---

_Last Updated: February 2026_  
_Version: 1.0.0_  
_License: MIT_
