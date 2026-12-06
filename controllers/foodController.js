const Food = require("../models/food");

// ➕ ADD FOOD (Admin)
exports.addFood = async (req, res) => {
  try {
    const { name, price, category, image } = req.body;

    if (!name || !price || !category) {
      return res.status(400).json({ message: "All required fields missing" });
    }

    const food = await Food.create({
      name,
      price,
      category,
      image,
    });

    res.status(201).json(food);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// 📋 GET ALL FOOD (User)
exports.getAllFood = async (req, res) => {
  
  try {
    const foods = await Food.find();
    res.json(foods);
  } catch (error) {
    console.error("GET FOOD ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

