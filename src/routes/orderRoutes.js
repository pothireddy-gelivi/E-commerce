const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const orderController = require("../controllers/orderController");

// Order routes (all protected)
router.post("/", auth, orderController.createOrder);
router.get("/", auth, orderController.getUserOrders);
router.get("/:id", auth, orderController.getOrder);
router.put("/:id/status", auth, orderController.updateOrderStatus);
router.post("/:id/payment", auth, orderController.processPayment);
router.put("/:id/cancel", auth, orderController.cancelOrder);

module.exports = router;
