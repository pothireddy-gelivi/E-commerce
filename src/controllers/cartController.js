const Cart = require("../models/Cart");
const Product = require("../models/Product");
const { sendSuccess, sendError } = require("../utils/helpers");

// Get cart for user
const getCart = async (req, res, next) => {
  try {
    let cart = await Cart.findOne({ userId: req.user.id }).populate(
      "items.productId",
    );

    if (!cart) {
      cart = new Cart({ userId: req.user.id, items: [] });
      await cart.save();
    }

    sendSuccess(res, cart);
  } catch (error) {
    next(error);
  }
};

// Add item to cart
const addToCart = async (req, res, next) => {
  try {
    const { productId, quantity } = req.body;

    // Check if product exists and has stock
    const product = await Product.findById(productId);

    if (!product || !product.isActive) {
      return sendError(res, "Product not found", 404);
    }

    if (product.stock < quantity) {
      return sendError(res, "Insufficient stock", 400);
    }

    // Find or create cart
    let cart = await Cart.findOne({ userId: req.user.id });

    if (!cart) {
      cart = new Cart({ userId: req.user.id, items: [] });
    }

    // Check if item already in cart
    const existingItem = cart.items.find(
      (item) => item.productId.toString() === productId,
    );

    if (existingItem) {
      // Update quantity
      existingItem.quantity += quantity;
    } else {
      // Add new item
      cart.items.push({
        productId,
        quantity,
        price: product.price,
      });
    }

    await cart.save();

    // Populate product details
    await cart.populate("items.productId");

    sendSuccess(res, cart, "Item added to cart", 201);
  } catch (error) {
    next(error);
  }
};

// Update cart item quantity
const updateCartItem = async (req, res, next) => {
  try {
    const { productId } = req.params;
    const { quantity } = req.body;

    if (quantity <= 0) {
      // Remove item if quantity is 0 or negative
      return removeFromCart(req, res, next);
    }

    const cart = await Cart.findOne({ userId: req.user.id });

    if (!cart) {
      return sendError(res, "Cart not found", 404);
    }

    const cartItem = cart.items.find(
      (item) => item.productId.toString() === productId,
    );

    if (!cartItem) {
      return sendError(res, "Item not found in cart", 404);
    }

    // Check stock availability
    const product = await Product.findById(productId);
    if (product.stock < quantity) {
      return sendError(res, "Insufficient stock", 400);
    }

    cartItem.quantity = quantity;
    await cart.save();

    await cart.populate("items.productId");

    sendSuccess(res, cart, "Cart updated successfully");
  } catch (error) {
    next(error);
  }
};

// Remove item from cart
const removeFromCart = async (req, res, next) => {
  try {
    const { productId } = req.params;

    const cart = await Cart.findOne({ userId: req.user.id });

    if (!cart) {
      return sendError(res, "Cart not found", 404);
    }

    cart.items = cart.items.filter(
      (item) => item.productId.toString() !== productId,
    );

    await cart.save();

    await cart.populate("items.productId");

    sendSuccess(res, cart, "Item removed from cart");
  } catch (error) {
    next(error);
  }
};

// Clear cart
const clearCart = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ userId: req.user.id });

    if (!cart) {
      return sendError(res, "Cart not found", 404);
    }

    cart.items = [];
    await cart.save();

    sendSuccess(res, cart, "Cart cleared successfully");
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart,
};
