const express = require("express");
const router = express.Router();

const validateMenuItem = require("../middleware/validateMenuItem");

// In-memory data (ok for this assignment)
let menu = [
  {
    id: 1,
    name: "Cheeseburger",
    description: "Juicy beef burger with cheese and fresh toppings.",
    price: 10.99,
    category: "entree",
    ingredients: ["beef", "cheese", "bun"],
    available: true
  }
];

// Helper to get next ID safely
function getNextId() {
  if (menu.length === 0) return 1;
  return Math.max(...menu.map(item => item.id)) + 1;
}

// ✅ GET /api/menu - Retrieve all menu items
router.get("/", (req, res) => {
  return res.status(200).json(menu);
});

// ✅ GET /api/menu/:id - Retrieve a specific menu item
router.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  const item = menu.find(m => m.id === id);

  if (!item) {
    return res.status(404).json({ message: "Menu item not found." });
  }

  return res.status(200).json(item);
});

// ✅ POST /api/menu - Add a new menu item (VALIDATED)
router.post("/", validateMenuItem, (req, res) => {
  const newItem = {
    id: getNextId(),
    name: req.body.name,
    description: req.body.description,
    price: Number(req.body.price),
    category: req.body.category,
    ingredients: req.body.ingredients,
    available: req.body.available ?? true
  };

  menu.push(newItem);
  return res.status(201).json(newItem);
});

// ✅ PUT /api/menu/:id - Update an existing menu item (VALIDATED)
router.put("/:id", validateMenuItem, (req, res) => {
  const id = Number(req.params.id);
  const item = menu.find(m => m.id === id);

  if (!item) {
    return res.status(404).json({ message: "Menu item not found." });
  }

  item.name = req.body.name;
  item.description = req.body.description;
  item.price = Number(req.body.price);
  item.category = req.body.category;
  item.ingredients = req.body.ingredients;
  item.available = req.body.available ?? item.available;

  return res.status(200).json(item);
});

// ✅ DELETE /api/menu/:id - Remove a menu item
router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = menu.findIndex(m => m.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Menu item not found." });
  }

  const deleted = menu.splice(index, 1)[0];
  return res.status(200).json({
    message: "Menu item deleted successfully.",
    deleted
  });
});

module.exports = router;