# E-commerce Backend API Documentation

## Overview

Complete RESTful API for an e-commerce platform with user authentication, product management, shopping cart, and order processing.

## Base URL

```
http://localhost:5000/api
```

## Table of Contents

1. [Authentication](#authentication)
2. [Products](#products)
3. [Cart](#cart)
4. [Orders](#orders)
5. [Error Handling](#error-handling)

---

## Authentication

### Register User

**Endpoint:** `POST /auth/register`

**Request Body:**

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "1234567890"
}
```

**Success Response (201):**

```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "1234567890",
      "role": "user",
      "isActive": true,
      "createdAt": "2024-01-15T10:30:00Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### Login User

**Endpoint:** `POST /auth/login`

**Request Body:**

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Success Response (200):**

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### Get Profile

**Endpoint:** `GET /auth/profile`

**Headers:**

```
Authorization: Bearer {token}
```

**Success Response (200):**

```json
{
  "success": true,
  "message": "Profile retrieved successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "1234567890",
    "address": {
      "street": "123 Main St",
      "city": "New York",
      "state": "NY",
      "zipCode": "10001",
      "country": "USA"
    }
  }
}
```

### Update Profile

**Endpoint:** `PUT /auth/profile`

**Headers:**

```
Authorization: Bearer {token}
```

**Request Body:**

```json
{
  "name": "John Updated",
  "phone": "9876543210",
  "address": {
    "street": "456 Oak Ave",
    "city": "Los Angeles",
    "state": "CA",
    "zipCode": "90001",
    "country": "USA"
  }
}
```

**Success Response (200):**

```json
{
  "success": true,
  "message": "Profile updated successfully",
  "data": { ... }
}
```

---

## Products

### Get All Products

**Endpoint:** `GET /products`

**Query Parameters:**

- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10, max: 100)
- `category` (optional): Filter by category (Electronics, Clothing, Books, Home, Sports, Other)
- `sort` (optional): Sort option (price_asc, price_desc, rating, newest)

**Example:**

```
GET /products?page=1&limit=10&category=Electronics&sort=price_desc
```

**Success Response (200):**

```json
{
  "success": true,
  "message": null,
  "data": {
    "products": [
      {
        "_id": "507f1f77bcf86cd799439012",
        "name": "Laptop",
        "description": "High-performance laptop",
        "price": 999.99,
        "category": "Electronics",
        "stock": 50,
        "rating": 4.5,
        "reviews": [],
        "image": "laptop.jpg",
        "isActive": true,
        "createdAt": "2024-01-15T10:30:00Z"
      }
    ],
    "pagination": {
      "currentPage": 1,
      "totalPages": 5,
      "totalProducts": 50,
      "limit": 10
    }
  }
}
```

### Get Single Product

**Endpoint:** `GET /products/:id`

**Success Response (200):**

```json
{
  "success": true,
  "message": null,
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "name": "Laptop",
    "description": "High-performance laptop",
    "price": 999.99,
    "category": "Electronics",
    "stock": 50,
    "rating": 4.5,
    "reviews": []
  }
}
```

### Create Product

**Endpoint:** `POST /products`

**Headers:**

```
Authorization: Bearer {token}
```

**Request Body:**

```json
{
  "name": "New Product",
  "description": "Product description here",
  "price": 29.99,
  "category": "Electronics",
  "stock": 100,
  "image": "product.jpg"
}
```

**Success Response (201):**

```json
{
  "success": true,
  "message": "Product created successfully",
  "data": { ... }
}
```

### Update Product

**Endpoint:** `PUT /products/:id`

**Headers:**

```
Authorization: Bearer {token}
```

**Request Body:** (Any fields to update)

```json
{
  "price": 39.99,
  "stock": 80
}
```

**Success Response (200):**

```json
{
  "success": true,
  "message": "Product updated successfully",
  "data": { ... }
}
```

### Delete Product

**Endpoint:** `DELETE /products/:id`

**Headers:**

```
Authorization: Bearer {token}
```

**Success Response (200):**

```json
{
  "success": true,
  "message": "Product deleted successfully",
  "data": null
}
```

### Add Review

**Endpoint:** `POST /products/:id/review`

**Headers:**

```
Authorization: Bearer {token}
```

**Request Body:**

```json
{
  "rating": 5,
  "comment": "Excellent product, highly recommend!"
}
```

**Success Response (201):**

```json
{
  "success": true,
  "message": "Review added successfully",
  "data": { ... }
}
```

---

## Cart

### Get Cart

**Endpoint:** `GET /cart`

**Headers:**

```
Authorization: Bearer {token}
```

**Success Response (200):**

```json
{
  "success": true,
  "message": null,
  "data": {
    "_id": "507f1f77bcf86cd799439013",
    "userId": "507f1f77bcf86cd799439011",
    "items": [
      {
        "productId": {
          "_id": "507f1f77bcf86cd799439012",
          "name": "Laptop",
          "price": 999.99
        },
        "quantity": 1,
        "price": 999.99,
        "addedAt": "2024-01-15T10:30:00Z"
      }
    ],
    "totalPrice": 999.99,
    "totalItems": 1
  }
}
```

### Add to Cart

**Endpoint:** `POST /cart/add`

**Headers:**

```
Authorization: Bearer {token}
```

**Request Body:**

```json
{
  "productId": "507f1f77bcf86cd799439012",
  "quantity": 1
}
```

**Success Response (201):**

```json
{
  "success": true,
  "message": "Item added to cart",
  "data": { ... }
}
```

### Update Cart Item

**Endpoint:** `PUT /cart/:productId`

**Headers:**

```
Authorization: Bearer {token}
```

**Request Body:**

```json
{
  "quantity": 2
}
```

**Success Response (200):**

```json
{
  "success": true,
  "message": "Cart updated successfully",
  "data": { ... }
}
```

### Remove from Cart

**Endpoint:** `DELETE /cart/:productId`

**Headers:**

```
Authorization: Bearer {token}
```

**Success Response (200):**

```json
{
  "success": true,
  "message": "Item removed from cart",
  "data": { ... }
}
```

### Clear Cart

**Endpoint:** `DELETE /cart`

**Headers:**

```
Authorization: Bearer {token}
```

**Success Response (200):**

```json
{
  "success": true,
  "message": "Cart cleared successfully",
  "data": { ... }
}
```

---

## Orders

### Create Order

**Endpoint:** `POST /orders`

**Headers:**

```
Authorization: Bearer {token}
```

**Request Body:**

```json
{
  "shippingAddress": {
    "street": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001",
    "country": "USA"
  },
  "paymentMethod": "credit_card"
}
```

**Success Response (201):**

```json
{
  "success": true,
  "message": "Order created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439014",
    "userId": "507f1f77bcf86cd799439011",
    "orderNumber": "ORD-1705331400000-1",
    "items": [
      {
        "productId": "507f1f77bcf86cd799439012",
        "productName": "Laptop",
        "quantity": 1,
        "price": 999.99,
        "subtotal": 999.99
      }
    ],
    "totalAmount": 999.99,
    "orderStatus": "confirmed",
    "paymentStatus": "completed",
    "trackingNumber": "TRK-ABC123XYZ"
  }
}
```

### Get User Orders

**Endpoint:** `GET /orders`

**Headers:**

```
Authorization: Bearer {token}
```

**Query Parameters:**

- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10)

**Success Response (200):**

```json
{
  "success": true,
  "message": null,
  "data": {
    "orders": [ ... ],
    "pagination": {
      "currentPage": 1,
      "totalPages": 1,
      "totalOrders": 5
    }
  }
}
```

### Get Single Order

**Endpoint:** `GET /orders/:id`

**Headers:**

```
Authorization: Bearer {token}
```

**Success Response (200):**

```json
{
  "success": true,
  "message": null,
  "data": { ... }
}
```

### Update Order Status

**Endpoint:** `PUT /orders/:id/status`

**Headers:**

```
Authorization: Bearer {token}
```

**Request Body:**

```json
{
  "orderStatus": "shipped"
}
```

**Success Response (200):**

```json
{
  "success": true,
  "message": "Order status updated successfully",
  "data": { ... }
}
```

### Process Payment

**Endpoint:** `POST /orders/:id/payment`

**Headers:**

```
Authorization: Bearer {token}
```

**Request Body:**

```json
{
  "cardNumber": "4111111111111111",
  "expiryDate": "12/25",
  "cvv": "123"
}
```

**Success Response (200):**

```json
{
  "success": true,
  "message": "Payment processed successfully",
  "data": { ... }
}
```

### Cancel Order

**Endpoint:** `PUT /orders/:id/cancel`

**Headers:**

```
Authorization: Bearer {token}
```

**Success Response (200):**

```json
{
  "success": true,
  "message": "Order cancelled successfully",
  "data": { ... }
}
```

---

## Error Handling

### Error Response Format

```json
{
  "success": false,
  "message": "Error message",
  "errors": ["Optional array of validation errors"]
}
```

### Common HTTP Status Codes

- `200`: Success
- `201`: Created
- `400`: Bad Request (Validation error)
- `401`: Unauthorized (Missing or invalid token)
- `403`: Forbidden (Access denied)
- `404`: Not Found
- `500`: Internal Server Error
- `429`: Too Many Requests (Rate limit exceeded)

### Example Error Response

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": ["name is required", "email must be a valid email"]
}
```

---

## Rate Limiting

- 100 requests per 15 minutes per IP address
- Returns 429 status code when limit exceeded

## Authentication

- JWT tokens expire in 7 days
- Include token in Authorization header: `Bearer {token}`
- Token is required for all protected endpoints

## Data Validation

- All inputs are validated and sanitized
- Invalid data returns 400 Bad Request
- MongoDB injection attacks are prevented

## Database

- MongoDB is used for data persistence
- All sensitive data (passwords) are hashed
- Indexes are created for common queries

---

**Last Updated:** January 2024  
**Version:** 1.0.0
