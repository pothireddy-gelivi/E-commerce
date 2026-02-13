const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const { validate, schemas } = require("../middleware/validation");
const cartController = require("../controllers/cartController");

// Cart routes (all protected)
router.get("/", auth, cartController.getCart);
router.post(
  "/add",
  auth,
  validate(schemas.addToCart),
  cartController.addToCart,
);
router.put(
  "/:productId",
  auth,
  validate(schemas.updateCartItem),
  cartController.updateCartItem,
);
router.delete("/:productId", auth, cartController.removeFromCart);
router.delete("/", auth, cartController.clearCart);

module.exports = router;
