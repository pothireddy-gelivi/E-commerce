const Product = require("../models/Product");
const { sendSuccess, sendError, getPagination } = require("../utils/helpers");

// Get all products with pagination and filtering
const getAllProducts = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, category, sort } = req.query;
    const {
      skip,
      limit: parsedLimit,
      page: parsedPage,
    } = getPagination(page, limit);

    // Build query
    const query = { isActive: true };
    if (category) {
      query.category = category;
    }

    // Build sort options
    const sortOptions = {};
    if (sort === "price_asc") {
      sortOptions.price = 1;
    } else if (sort === "price_desc") {
      sortOptions.price = -1;
    } else if (sort === "rating") {
      sortOptions.rating = -1;
    } else {
      sortOptions.createdAt = -1;
    }

    // Execute query
    const products = await Product.find(query)
      .sort(sortOptions)
      .limit(parsedLimit)
      .skip(skip);

    const total = await Product.countDocuments(query);

    sendSuccess(res, {
      products,
      pagination: {
        currentPage: parsedPage,
        totalPages: Math.ceil(total / parsedLimit),
        totalProducts: total,
        limit: parsedLimit,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Get single product
const getProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product || !product.isActive) {
      return sendError(res, "Product not found", 404);
    }

    sendSuccess(res, product);
  } catch (error) {
    next(error);
  }
};

// Create product (admin only)
const createProduct = async (req, res, next) => {
  try {
    const { name, description, price, category, stock, image } = req.body;

    const product = new Product({
      name,
      description,
      price,
      category,
      stock,
      image,
    });

    await product.save();

    sendSuccess(res, product, "Product created successfully", 201);
  } catch (error) {
    next(error);
  }
};

// Update product (admin only)
const updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!product) {
      return sendError(res, "Product not found", 404);
    }

    sendSuccess(res, product, "Product updated successfully");
  } catch (error) {
    next(error);
  }
};

// Delete product (admin only)
const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true },
    );

    if (!product) {
      return sendError(res, "Product not found", 404);
    }

    sendSuccess(res, null, "Product deleted successfully");
  } catch (error) {
    next(error);
  }
};

// Add review to product
const addReview = async (req, res, next) => {
  try {
    const { rating, comment } = req.body;
    const product = await Product.findById(req.params.id);

    if (!product) {
      return sendError(res, "Product not found", 404);
    }

    // Add review
    product.reviews.push({
      userId: req.user.id,
      userName: req.user.name || "Anonymous",
      rating,
      comment,
    });

    // Calculate average rating
    const totalRating = product.reviews.reduce(
      (sum, review) => sum + review.rating,
      0,
    );
    product.rating = (totalRating / product.reviews.length).toFixed(1);

    await product.save();

    sendSuccess(res, product, "Review added successfully", 201);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  addReview,
};
