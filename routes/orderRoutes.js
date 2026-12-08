
const express = require("express");
const router = express.Router();

const {
  placeOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
  cancelMyOrder,
} = require("../controllers/ordercontroller");

const auth = require("../middleware/auth");
const admin = require("../middleware/admin");

/* USER ROUTES */
router.post("/place", auth, placeOrder);
router.get("/my", auth, getMyOrders);

/* ADMIN ROUTES */
router.get("/", auth, admin, getAllOrders);
router.put("/:id", auth, admin, updateOrderStatus);

module.exports = router;
