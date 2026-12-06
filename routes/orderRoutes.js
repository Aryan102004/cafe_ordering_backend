const express = require("express");
const router = express.Router();

const {
  placeOrder,
  getMyOrders,
  getAllOrders,
} = require("../controllers/ordercontroller");

const auth = require("../middleware/auth");
const admin = require("../middleware/admin");

/* USER */
router.post("/place", auth, placeOrder);
router.get("/my", auth, getMyOrders);

/* ADMIN */
router.get("/", auth, admin, getAllOrders);

module.exports = router;
