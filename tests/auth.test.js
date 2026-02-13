const request = require("supertest");
const app = require("../app");
const User = require("../models/User");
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

describe("Auth Endpoints", () => {
  let token;
  const testUser = {
    name: "Test User",
    email: "test@example.com",
    password: "password123",
  };

  test("POST /api/auth/register - should register a new user", async () => {
    const res = await request(app).post("/api/auth/register").send(testUser);

    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.user.email).toBe(testUser.email);
    expect(res.body.data.token).toBeDefined();

    token = res.body.data.token;
  });

  test("POST /api/auth/login - should login user", async () => {
    const res = await request(app).post("/api/auth/login").send({
      email: testUser.email,
      password: testUser.password,
    });

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.token).toBeDefined();
  });

  test("GET /api/auth/profile - should get user profile", async () => {
    const res = await request(app)
      .get("/api/auth/profile")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.email).toBe(testUser.email);
  });

  test("PUT /api/auth/profile - should update user profile", async () => {
    const updateData = {
      name: "Updated Name",
      phone: "1234567890",
    };

    const res = await request(app)
      .put("/api/auth/profile")
      .set("Authorization", `Bearer ${token}`)
      .send(updateData);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.name).toBe(updateData.name);
  });
});
