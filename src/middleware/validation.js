const Joi = require("joi");

const validate = (schema) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body, { abortEarly: false });

    if (error) {
      const messages = error.details.map((detail) => detail.message);
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: messages,
      });
    }

    req.body = value;
    next();
  };
};

// Validation schemas
const schemas = {
  register: Joi.object({
    name: Joi.string().required().min(2).max(100),
    email: Joi.string().email().required(),
    password: Joi.string().required().min(6).max(100),
    phone: Joi.string().optional(),
  }),

  login: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
  }),

  updateProfile: Joi.object({
    name: Joi.string().min(2).max(100),
    phone: Joi.string().optional(),
    address: Joi.object({
      street: Joi.string(),
      city: Joi.string(),
      state: Joi.string(),
      zipCode: Joi.string(),
      country: Joi.string(),
    }),
  }),

  createProduct: Joi.object({
    name: Joi.string().required().min(2).max(200),
    description: Joi.string().required().min(10),
    price: Joi.number().required().positive(),
    category: Joi.string()
      .required()
      .valid("Electronics", "Clothing", "Books", "Home", "Sports", "Other"),
    stock: Joi.number().required().integer().min(0),
    image: Joi.string().optional(),
  }),

  addToCart: Joi.object({
    productId: Joi.string().required(),
    quantity: Joi.number().required().integer().min(1),
  }),

  updateCartItem: Joi.object({
    quantity: Joi.number().required().integer().min(1),
  }),
};

module.exports = {
  validate,
  schemas,
};
