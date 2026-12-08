
const Order = require("../models/Order");
const Food = require("../models/food");

/* PLACE ORDER */
exports.placeOrder = async (req, res) => {
  try {
    const { items, paymentMethod } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "Your cart is empty" });
    }

    if (!["UPI", "Cash"].includes(paymentMethod)) {
      return res.status(400).json({ message: "Please select a valid payment method" });
    }

    const requestedItems = [];

    for (const item of items) {
      const quantity = Number(item.quantity);

      if (!item.foodId || !Number.isInteger(quantity) || quantity < 1) {
        return res.status(400).json({ message: "Invalid food item or quantity" });
      }

      requestedItems.push({ foodId: item.foodId, quantity });
    }

    const foodIds = requestedItems.map((item) => item.foodId);
    const foods = await Food.find({ _id: { $in: foodIds } });

    if (foods.length !== requestedItems.length) {
      return res.status(400).json({ message: "One or more food items could not be found" });
    }

    const foodById = new Map(
      foods.map((food) => [food._id.toString(), food])
    );

    const orderItems = requestedItems.map(({ foodId, quantity }) => {
      const food = foodById.get(foodId.toString());

      if (!food || !Number.isFinite(Number(food.price))) {
        throw new Error("Invalid food price");
      }

      return {
        foodId: food._id,
        name: food.name,
        price: Number(food.price),
        quantity,
      };
    });

    const totalAmount = orderItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );

    const paymentStatus =
      paymentMethod === "UPI" ? "Pending Verification" : "Payment Due";

    const order = new Order({
      user: req.user.id,
      items: orderItems,
      totalAmount,
      paymentMethod,
      paymentStatus,
      status: "Payment Pending",
    });

    await order.save();

    return res.status(201).json({
      message: "Order placed successfully",
      order,
    });
  } catch (error) {
    console.error("PLACE ORDER ERROR:", error);
    return res.status(500).json({ message: "Failed to place order" });
  }
};

/* USER ORDER HISTORY */
exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 });
    return res.json(orders);
  } catch (error) {
    console.error("GET MY ORDERS ERROR:", error);
    return res.status(500).json({ message: "Failed to fetch orders" });
  }
};

/* ADMIN: GET ALL ORDERS */
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find({})
      .populate("user", "name email phone address")
      .sort({ createdAt: -1 });

    return res.json(orders);
  } catch (error) {
    console.error("GET ALL ORDERS ERROR:", error);
    return res.status(500).json({ message: "Failed to fetch orders" });
  }
};

/* USER: CANCEL OWN ORDER */
exports.cancelMyOrder = async (req, res) => {
  try {
    const order = await Order.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id,
        status: "Payment Pending",
        paymentStatus: { $ne: "Paid" },
      },
      { $set: { status: "Cancelled" } },
      { new: true, runValidators: true }
    );

    if (!order) {
      const existingOrder = await Order.findOne({
        _id: req.params.id,
        user: req.user.id,
      });

      if (!existingOrder) {
        return res.status(404).json({ message: "Order not found" });
      }

      return res.status(400).json({
        message: "This order can no longer be cancelled.",
      });
    }

    return res.status(200).json({
      message: "Order cancelled successfully",
      order,
    });
  } catch (error) {
    console.error("CANCEL ORDER ERROR:", error);
    return res.status(500).json({ message: "Failed to cancel order" });
  }
};

/* ADMIN: UPDATE ORDER STATUS */
exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      "Payment Pending",
      "Paid",
      "Preparing",
      "Completed",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid order status" });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    return res.status(200).json({
      message: "Order status updated successfully",
      order,
    });
  } catch (error) {
    console.error("UPDATE ORDER STATUS ERROR:", error);
    return res.status(500).json({ message: "Failed to update order status" });
  }
};

/* ADMIN: CONFIRM UPI PAYMENT AFTER MANUAL VERIFICATION */
exports.confirmPayment = async (req, res) => {
  try {
    const order = await Order.findOneAndUpdate(
      {
        _id: req.params.id,
        paymentMethod: "UPI",
        paymentStatus: "Pending Verification",
        status: { $ne: "Cancelled" },
      },
      { $set: { paymentStatus: "Paid" } },
      { new: true, runValidators: true }
    );

    if (!order) {
      const existingOrder = await Order.findById(req.params.id);

      if (!existingOrder) {
        return res.status(404).json({ message: "Order not found" });
      }

      if (existingOrder.paymentMethod !== "UPI") {
        return res.status(400).json({
          message: "Only UPI orders can be manually verified",
        });
      }

      if (existingOrder.status === "Cancelled") {
        return res.status(400).json({
          message: "Cancelled orders cannot be payment verified",
        });
      }

      if (existingOrder.paymentStatus === "Paid") {
        return res.status(409).json({
          message: "Payment has already been verified",
          order: existingOrder,
        });
      }

      return res.status(400).json({
        message: "This order is not awaiting payment verification",
      });
    }

    return res.status(200).json({
      message: "UPI payment verified successfully",
      order,
    });
  } catch (error) {
    console.error("CONFIRM PAYMENT ERROR:", error);
    return res.status(500).json({ message: "Failed to verify payment" });
  }
};
