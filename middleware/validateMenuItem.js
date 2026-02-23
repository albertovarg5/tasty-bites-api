const { body, validationResult } = require("express-validator");

const validateMenuItem = [
  body("name")
    .exists().withMessage("Name is required.")
    .isString().withMessage("Name must be a string.")
    .isLength({ min: 3 }).withMessage("Name must be at least 3 characters."),

  body("description")
    .exists().withMessage("Description is required.")
    .isString().withMessage("Description must be a string.")
    .isLength({ min: 10 }).withMessage("Description must be at least 10 characters."),

  body("price")
    .exists().withMessage("Price is required.")
    .isFloat({ gt: 0 }).withMessage("Price must be greater than 0."),

  body("category")
    .exists().withMessage("Category is required.")
    .isString().withMessage("Category must be a string.")
    .isIn(["appetizer", "entree", "dessert", "beverage"])
    .withMessage('Category must be one of: appetizer, entree, dessert, beverage.'),

  body("ingredients")
    .exists().withMessage("Ingredients is required.")
    .isArray({ min: 1 }).withMessage("Ingredients must be an array with at least 1 item."),

  body("available")
    .optional()
    .isBoolean().withMessage("Available must be a boolean."),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: "Validation failed.",
        errors: errors.array().map(e => ({ field: e.path, message: e.msg }))
      });
    }
    next();
  }
];

module.exports = validateMenuItem;