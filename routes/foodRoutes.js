const express = require("express");
const router = express.Router();

const { addFood, getAllFood } = require("../controllers/foodController");

// Add food (admin)
router.post("/add", addFood);

// Get all food (users)
router.get("/", getAllFood);

module.exports = router;
