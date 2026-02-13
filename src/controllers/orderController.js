const Order = require("../models/Order");
const Cart = require("../models/Cart");
const Product = require("../models/Product");
const User = require("../models/User");
const {
  sendSuccess,
  sendError,
  generateTrackingNumber,
  getPagination,
} = require("../utils/helpers");

// Create order from cart
const createOrder = async (req, res, next) => {
  try {
    const { shippingAddress, paymentMethod } = req.body;

    // Get user cart
    const cart = await Cart.findOne({ userId: req.user.id }).populate(
      "items.productId",
    );

    if (!cart || cart.items.length === 0) {
      return sendError(res, "Cart is empty", 400);
    }

    // Create order items from cart
    const orderItems = [];
    let totalAmount = 0;

    for (const cartItem of cart.items) {
      const product = cartItem.productId;

      // Check stock availability
      if (product.stock < cartItem.quantity) {
        return sendError(res, `Insufficient stock for ${product.name}`, 400);
      }

      orderItems.push({
        productId: product._id,
        productName: product.name,
        quantity: cartItem.quantity,
        price: cartItem.price,
        subtotal: cartItem.price * cartItem.quantity,
      });

      totalAmount += cartItem.price * cartItem.quantity;
    }

    // Get user for address if not provided
    const user = await User.findById(req.user.id);

    // Create order
    const order = new Order({
      userId: req.user.id,
      items: orderItems,
      totalAmount,
      shippingAddress: shippingAddress || user.address,
      paymentMethod,
      paymentStatus: "completed", // Simulated payment
      orderStatus: "confirmed",
    });

    // Save order
    await order.save();

    // Update product stock
    for (const orderItem of orderItems) {
      await Product.findByIdAndUpdate(orderItem.productId, {
        $inc: { stock: -orderItem.quantity },
      });
    }

    // Clear cart
    await Cart.findByIdAndUpdate(cart._id, { items: [] });

    sendSuccess(res, order, "Order created successfully", 201);
  } catch (error) {
    next(error);
  }
};

// Get orders for user
const getUserOrders = async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const {
      skip,
      limit: parsedLimit,
      page: parsedPage,
    } = getPagination(page, limit);

    const orders = await Order.find({ userId: req.user.id })
      .populate("items.productId")
      .sort({ createdAt: -1 })
      .limit(parsedLimit)
      .skip(skip);

    const total = await Order.countDocuments({ userId: req.user.id });

    sendSuccess(res, {
      orders,
      pagination: {
        currentPage: parsedPage,
        totalPages: Math.ceil(total / parsedLimit),
        totalOrders: total,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Get single order
const getOrder = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id).populate(
      "items.productId",
    );

    if (!order) {
      return sendError(res, "Order not found", 404);
    }

    // Check if order belongs to user or user is admin
    if (order.userId.toString() !== req.user.id && req.user.role !== "admin") {
      return sendError(res, "Unauthorized access", 403);
    }

    sendSuccess(res, order);
  } catch (error) {
    next(error);
  }
};

// Update order status (admin only)
const updateOrderStatus = async (req, res, next) => {
  try {
    const { orderStatus } = req.body;

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { orderStatus },
      { new: true, runValidators: true },
    );

    if (!order) {
      return sendError(res, "Order not found", 404);
    }

    sendSuccess(res, order, "Order status updated successfully");
  } catch (error) {
    next(error);
  }
};

// Process payment (simulated)
const processPayment = async (req, res, next) => {
  try {
    const { orderId } = req.params;
    const { cardNumber, expiryDate, cvv } = req.body;

    // Simulated payment processing
    // In production, integrate with actual payment gateway

    const order = await Order.findById(orderId);

    if (!order) {
      return sendError(res, "Order not found", 404);
    }

    // Simple validation (not for production)
    if (!cardNumber || !expiryDate || !cvv) {
      return sendError(res, "Invalid payment information", 400);
    }

    // Simulate 95% success rate
    const isSuccess = Math.random() < 0.95;

    if (isSuccess) {
      order.paymentStatus = "completed";
      order.trackingNumber = generateTrackingNumber();
      await order.save();

      sendSuccess(res, order, "Payment processed successfully");
    } else {
      order.paymentStatus = "failed";
      await order.save();

      sendError(res, "Payment processing failed", 400);
    }
  } catch (error) {
    next(error);
  }
};

// Cancel order
const cancelOrder = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return sendError(res, "Order not found", 404);
    }

    // Check if order belongs to user
    if (order.userId.toString() !== req.user.id && req.user.role !== "admin") {
      return sendError(res, "Unauthorized access", 403);
    }

    // Can only cancel pending or confirmed orders
    if (!["pending", "confirmed"].includes(order.orderStatus)) {
      return sendError(res, "Cannot cancel this order", 400);
    }

    // Restore product stock
    for (const item of order.items) {
      await Product.findByIdAndUpdate(item.productId, {
        $inc: { stock: item.quantity },
      });
    }

    order.orderStatus = "cancelled";
    await order.save();

    sendSuccess(res, order, "Order cancelled successfully");
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createOrder,
  getUserOrders,
  getOrder,
  updateOrderStatus,
  processPayment,
  cancelOrder,
};
