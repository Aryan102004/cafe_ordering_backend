
const express = require("express");
const router = express.Router();

const {
  placeOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
  cancelMyOrder,
  confirmPayment,
} = require("../controllers/ordercontroller");

const auth = require("../middleware/auth");
const admin = require("../middleware/admin");

/* USER ROUTES */
router.post("/place", auth, placeOrder);
router.get("/my", auth, getMyOrders);
router.put("/:id/cancel", auth, cancelMyOrder);

/* ADMIN ROUTES */
router.get("/", auth, admin, getAllOrders);
router.put("/:id", auth, admin, updateOrderStatus);
router.put("/:id/payment", auth, admin, confirmPayment);

module.exports = router;
