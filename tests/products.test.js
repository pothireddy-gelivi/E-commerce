const request = require("supertest");
const app = require("../app");
const Product = require("../models/Product");
const mongoose = require("mongoose");

// Connect to test database
beforeAll(async () => {
  await mongoose.connect(
    process.env.MONGODB_URI || "mongodb://localhost:27017/ecommerce-test",
    {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    },
  );
});

// Disconnect after tests
afterAll(async () => {
  await mongoose.disconnect();
});

describe("Product Endpoints", () => {
  const testProduct = {
    name: "Test Product",
    description: "This is a test product with detailed description",
    price: 99.99,
    category: "Electronics",
    stock: 50,
  };

  let productId;

  test("POST /api/products - should create a product", async () => {
    const res = await request(app).post("/api/products").send(testProduct);

    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.name).toBe(testProduct.name);

    productId = res.body.data._id;
  });

  test("GET /api/products - should get all products", async () => {
    const res = await request(app).get("/api/products");

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data.products)).toBe(true);
  });

  test("GET /api/products/:id - should get single product", async () => {
    const res = await request(app).get(`/api/products/${productId}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.name).toBe(testProduct.name);
  });

  test("PUT /api/products/:id - should update product", async () => {
    const updateData = { price: 149.99 };

    const res = await request(app)
      .put(`/api/products/${productId}`)
      .send(updateData);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.price).toBe(updateData.price);
  });

  test("DELETE /api/products/:id - should delete product", async () => {
    const res = await request(app).delete(`/api/products/${productId}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });
});
