require("dotenv").config();
const mongoose = require("mongoose");
const Food = require("./models/food");

const foods = [
  // 🍕 PIZZA
  { name: "Vegetable Pizza", price: 120, category: "Pizza" },
  { name: "Mexican Pizza", price: 120, category: "Pizza" },
  { name: "Corn Cheese Pizza", price: 130, category: "Pizza" },
  { name: "Mushroom Pizza", price: 170, category: "Pizza" },
  { name: "Six Topping Pizza", price: 180, category: "Pizza" },
  { name: "Paneer Cheese Pizza", price: 160, category: "Pizza" },
  { name: "Farm House Pizza (Special)", price: 200, category: "Pizza" },
  { name: "Extra Cheese", price: 30, category: "Pizza" },

  // 🥪 SANDWICH
  { name: "Vegetable Sandwich", price: 60, category: "Sandwich" },
  { name: "Cheese Corn Sandwich", price: 70, category: "Sandwich" },
  { name: "Schezwan Sandwich", price: 80, category: "Sandwich" },
  { name: "Peri-Peri Sandwich", price: 80, category: "Sandwich" },
  { name: "Paneer Sandwich", price: 80, category: "Sandwich" },
  { name: "Veg Triple Layer Sandwich", price: 80, category: "Sandwich" },
  { name: "Paneer Triple Layer Sandwich", price: 110, category: "Sandwich" },
  { name: "Bambano Triple Layer Sandwich", price: 80, category: "Sandwich" },
  { name: "Cheese Corn & Veg Triple Layer Sandwich", price: 90, category: "Sandwich" },

  // 🍔 BURGER
  { name: "Vegetable Burger", price: 60, category: "Burger" },
  { name: "Cheese Corn Burger", price: 70, category: "Burger" },
  { name: "Pasta Sauce Corn Burger", price: 80, category: "Burger" },
  { name: "Paneer Burger", price: 80, category: "Burger" },

  // 🍜 MAGGI
  { name: "Masala Maggi", price: 40, category: "Maggi" },
  { name: "Vegetable Maggi", price: 50, category: "Maggi" },
  { name: "Cheese Corn Maggi", price: 70, category: "Maggi" },
  { name: "Paneer Maggi", price: 80, category: "Maggi" },
  { name: "Schezwan Maggi", price: 70, category: "Maggi" },
  { name: "Atta Maggi Extra", price: 10, category: "Maggi" },

  // 🍝 PASTA
  { name: "Masala Pasta", price: 50, category: "Pasta" },
  { name: "Cheese Pasta", price: 70, category: "Pasta" },
  { name: "White Sauce Pasta", price: 80, category: "Pasta" },
  { name: "Red Sauce Pasta", price: 70, category: "Pasta" },

  // 🍜 CHOWMEIN
  { name: "Vegetable Chowmein", price: 60, category: "Chowmein" },
  { name: "Schezwan Chowmein", price: 70, category: "Chowmein" },
  { name: "Paneer Chowmein", price: 100, category: "Chowmein" },

  // 🌽 SWEET CORN
  { name: "Sweet Corn Masala", price: 50, category: "Sweet Corn" },
  { name: "Sweet Corn Butter", price: 60, category: "Sweet Corn" },
  { name: "Crispy Sweet Corn Masala", price: 80, category: "Sweet Corn" },
  { name: "Crispy Sweet Corn Chilli", price: 100, category: "Sweet Corn" },

  // 🍟 FRENCH FRIES
  { name: "French Fries", price: 60, category: "French Fries" },
  { name: "Cheese French Fries", price: 80, category: "French Fries" },
  { name: "Peri-Peri French Fries", price: 70, category: "French Fries" },
  { name: "Peri-Peri Cheese French Fries", price: 90, category: "French Fries" },

  // 🌱 SOYA
  { name: "Soya Roast", price: 80, category: "Soya" },
  { name: "Soya Chilli", price: 100, category: "Soya" },

  // 🫘 CHANA
  { name: "Crispy Chana Roast", price: 110, category: "Chana" },
  { name: "Crispy Chana Chilli", price: 120, category: "Chana" },

  // 🥞 DOSA
  { name: "Masala Dosa", price: 50, category: "Dosa" },
  { name: "Paneer Dosa", price: 70, category: "Dosa" },

  // 🧀 PANEER
  { name: "Dry Paneer Chilli", price: 150, category: "Paneer" },
  { name: "Dry Paneer Szechuan Chilli", price: 180, category: "Paneer" },

  // 🍲 MANCHURIAN
  { name: "Dry Veg Manchurian", price: 120, category: "Manchurian" },
  { name: "Gravy Manchurian", price: 130, category: "Manchurian" },
  { name: "Dry Szechuan Manchurian", price: 140, category: "Manchurian" },
  { name: "Chowmein Bhel", price: 60, category: "Manchurian" },

  // 🌶️ CHILLI
  { name: "Gobi Chilli", price: 150, category: "Chilli" },
  { name: "Mix Chilli", price: 150, category: "Chilli" },
  { name: "Mushroom Chilli", price: 180, category: "Chilli" },

  // 🍘 SNACKS
  { name: "Paneer Pakora", price: 90, category: "Snacks" },
  { name: "Munodi", price: 40, category: "Snacks" },
  { name: "Vegetable Pakora", price: 50, category: "Snacks" },
  { name: "Sambhar Vada", price: 30, category: "Snacks" },
  { name: "Onion Pakora", price: 40, category: "Snacks" },
  { name: "Moong Chilla (2 pcs)", price: 50, category: "Snacks" },

  // 🥗 SALAD & PAPAD
  { name: "Salad", price: 40, category: "Salad" },
  { name: "Masala Papad", price: 25, category: "Papad" },
  { name: "Plain Papad", price: 10, category: "Papad" },
  { name: "Fried Papad", price: 15, category: "Papad" },

  // 🍛 SABJI
  { name: "Kaju Mushroom", price: 200, category: "Sabji" },
  { name: "Matar Paneer Masala", price: 150, category: "Sabji" },
  { name: "Paneer Masala", price: 180, category: "Sabji" },
  { name: "Mushroom Masala", price: 200, category: "Sabji" },
  { name: "Jeera Aloo Masala", price: 100, category: "Sabji" },
  { name: "Karela Pyaj", price: 100, category: "Sabji" },
  { name: "Palak Paneer", price: 160, category: "Sabji" },

  // 🫓 ROTI
  { name: "Tawa Roti", price: 10, category: "Roti" },
  { name: "Butter Roti", price: 12, category: "Roti" },
  { name: "Aloo Paratha", price: 40, category: "Roti" },
  { name: "Paneer Paratha", price: 60, category: "Roti" },
  { name: "Plain Paratha", price: 20, category: "Roti" },

  // 🍚 RICE
  { name: "Veg Biryani", price: 150, category: "Rice" },
  { name: "Veg Pulao", price: 150, category: "Rice" },
  { name: "Sejwani Rice", price: 80, category: "Rice" },

  // 🍲 SOUP
  { name: "Veg Soup", price: 80, category: "Soup" },
  { name: "Corn Soup", price: 100, category: "Soup" },

  // ☕ HOT COFFEE
  { name: "Regular Coffee", price: 20, category: "Hot Coffee" },
  { name: "Strong Coffee", price: 25, category: "Hot Coffee" },
  { name: "Chocolate Coffee", price: 30, category: "Hot Coffee" },
  { name: "Jaggery Coffee", price: 30, category: "Hot Coffee" },

  // 🧊 COLD COFFEE
  { name: "Cold Coffee", price: 60, category: "Cold Coffee" },
  { name: "Cold Coffee with Ice Cream", price: 80, category: "Cold Coffee" },

  // 🍵 TEA
  { name: "Regular Tea", price: 10, category: "Tea" },
  { name: "Jaggery Tea", price: 20, category: "Tea" },
  { name: "Rose Tea", price: 25, category: "Tea" },
  { name: "Black Tea", price: 20, category: "Tea" },
  { name: "Tulsi Tea", price: 20, category: "Tea" },
  { name: "Elaichi Tea", price: 20, category: "Tea" },
  { name: "Ginger Tea", price: 20, category: "Tea" },
  { name: "Green Tea", price: 20, category: "Tea" },
  { name: "Lemon Tea", price: 20, category: "Tea" },
  { name: "Masala Tea", price: 20, category: "Tea" },
  { name: "Pink Tea", price: 20, category: "Tea" },
  { name: "Chocolate Tea", price: 20, category: "Tea" },
  { name: "Kesar Badam Milk", price: 20, category: "Tea" },
  { name: "Sugar Free Tea", price: 20, category: "Tea" },

  // 🥛 LASSI
  { name: "Sweet Lassi", price: 40, category: "Lassi" },
  { name: "Kulhar Lassi", price: 50, category: "Lassi" },
  { name: "Flavored Lassi", price: 60, category: "Lassi" },

  // 🥤 SHAKES
  { name: "Strawberry Shake", price: 60, category: "Shake" },
  { name: "Pineapple Shake", price: 60, category: "Shake" },
  { name: "Butter Scotch Shake", price: 60, category: "Shake" },
  { name: "Mango Shake", price: 60, category: "Shake" },
  { name: "Oreo Shake", price: 80, category: "Shake" },
  { name: "KitKat Shake", price: 80, category: "Shake" },

  // 🍋 NIMBU PANI
  { name: "Good Sip", price: 30, category: "Nimbu Pani" },
  { name: "Aam Panna", price: 20, category: "Nimbu Pani" },
  { name: "Nimbu Pani", price: 20, category: "Nimbu Pani" },
  { name: "Masala Cold Drink", price: 30, category: "Nimbu Pani" },
];

async function seedDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");

    await Food.deleteMany();
    console.log("Old food data removed");

    await Food.insertMany(foods);
    console.log("Food menu seeded successfully");

    process.exit();
  } catch (err) {
    console.error("Seed error:", err);
    process.exit(1);
  }
}

seedDB();
