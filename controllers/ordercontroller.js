const Order = require("../models/Order");

/* =========================
   PLACE ORDER
========================= */
exports.placeOrder = async (req, res) => {
  try {
    const { items, totalAmount } = req.body;

    const order = new Order({
      user: req.user.id,
      items,
      totalAmount,
      status: "Payment Pending",
    });

    await order.save();

    res.status(201).json({
      message: "Order placed successfully",
      order,
    });
  } catch (error) {
    console.error("PLACE ORDER ERROR:", error);
    res.status(500).json({ message: "Failed to place order" });
  }
};

/* =========================
   USER ORDER HISTORY
========================= */
exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id })
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    console.error("GET MY ORDERS ERROR:", error);
    res.status(500).json({ message: "Failed to load orders" });
  }
};

/* =========================
   ADMIN: ALL ORDERS
========================= */
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find({})
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    console.error("GET ALL ORDERS ERROR:", error);
    res.status(500).json({ message: "Failed to load orders" });
  }
};
