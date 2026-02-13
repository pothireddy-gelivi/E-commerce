const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const { validate, schemas } = require("../middleware/validation");
const productController = require("../controllers/productController");

// Public routes
router.get("/", productController.getAllProducts);
router.get("/:id", productController.getProduct);

// Protected routes
router.post("/:id/review", auth, productController.addReview);

// Admin routes (would need admin middleware in production)
router.post(
  "/",
  auth,
  validate(schemas.createProduct),
  productController.createProduct,
);
router.put("/:id", auth, productController.updateProduct);
router.delete("/:id", auth, productController.deleteProduct);

module.exports = router;
