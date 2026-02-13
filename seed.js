const mongoose = require("mongoose");
const Product = require("./src/models/Product");
require("dotenv").config();

const sampleProducts = [
  {
    name: "Wireless Headphones",
    description:
      "High-quality wireless headphones with noise cancellation and 30-hour battery life",
    price: 149.99,
    category: "Electronics",
    stock: 50,
    rating: 4.5,
  },
  {
    name: "Laptop Stand",
    description:
      "Ergonomic aluminum laptop stand for better posture and workspace organization",
    price: 39.99,
    category: "Electronics",
    stock: 100,
    rating: 4.3,
  },
  {
    name: "USB-C Cable",
    description:
      "Durable USB-C charging and data transfer cable, 2 meters long",
    price: 12.99,
    category: "Electronics",
    stock: 200,
    rating: 4.6,
  },
  {
    name: "T-Shirt",
    description: "Comfortable cotton t-shirt available in multiple colors",
    price: 19.99,
    category: "Clothing",
    stock: 150,
    rating: 4.2,
  },
  {
    name: "Running Shoes",
    description:
      "Professional running shoes with advanced cushioning technology",
    price: 129.99,
    category: "Clothing",
    stock: 75,
    rating: 4.7,
  },
  {
    name: "Yoga Mat",
    description:
      "Non-slip yoga mat with carrying strap, perfect for fitness enthusiasts",
    price: 29.99,
    category: "Sports",
    stock: 80,
    rating: 4.4,
  },
  {
    name: "JavaScript: The Definitive Guide",
    description: "Comprehensive guide to mastering JavaScript programming",
    price: 59.99,
    category: "Books",
    stock: 30,
    rating: 4.8,
  },
  {
    name: "The Pragmatic Programmer",
    description: "Your journey to mastery in software development",
    price: 49.99,
    category: "Books",
    stock: 40,
    rating: 4.6,
  },
  {
    name: "Desk Lamp",
    description:
      "LED desk lamp with adjustable brightness and color temperature",
    price: 44.99,
    category: "Home",
    stock: 60,
    rating: 4.5,
  },
  {
    name: "Coffee Maker",
    description: "Programmable coffee maker with 12-cup capacity",
    price: 89.99,
    category: "Home",
    stock: 45,
    rating: 4.3,
  },
];

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(
      process.env.MONGODB_URI || "mongodb://localhost:27017/ecommerce",
      {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      },
    );

    console.log("Connected to MongoDB");

    // Clear existing products
    await Product.deleteMany({});
    console.log("Cleared existing products");

    // Insert sample products
    const insertedProducts = await Product.insertMany(sampleProducts);
    console.log(`✅ Successfully seeded ${insertedProducts.length} products`);

    // Display inserted products
    console.log("\nSample Products Created:");
    insertedProducts.forEach((product, index) => {
      console.log(
        `${index + 1}. ${product.name} - $${product.price} (Stock: ${product.stock})`,
      );
    });

    // Disconnect from database
    await mongoose.disconnect();
    console.log("\n✅ Database seeding completed successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error.message);
    process.exit(1);
  }
}

// Run seed
seedDatabase();
