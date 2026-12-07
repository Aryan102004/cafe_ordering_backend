
const Order = require("../models/Order");
const Food = require("../models/food");

exports.placeOrder = async (req, res) => {
  try {
    const { items } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        message: "Your cart is empty",
      });
    }

    const requestedItems = [];

    for (const item of items) {
      const quantity = Number(item.quantity);

      if (
        !item.foodId ||
        !Number.isInteger(quantity) ||
        quantity < 1
      ) {
        return res.status(400).json({
          message: "Each order item must have a valid foodId and quantity",
        });
      }

      requestedItems.push({
        foodId: item.foodId,
        quantity,
      });
    }

    const foodIds = requestedItems.map((item) => item.foodId);
    const foods = await Food.find({
      _id: { $in: foodIds },
    });

    if (foods.length !== requestedItems.length) {
      return res.status(400).json({
        message: "One or more selected food items could not be found",
      });
    }

    const foodById = new Map(
      foods.map((food) => [food._id.toString(), food])
    );

    const orderItems = requestedItems.map(({ foodId, quantity }) => {
      const food = foodById.get(foodId.toString());

      if (!food || !Number.isFinite(Number(food.price))) {
        throw new Error("A selected food item has an invalid price");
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

    const order = new Order({
      user: req.user.id,
      items: orderItems,
      totalAmount,
      status: "Payment Pending",
    });

    await order.save();

    return res.status(201).json({
      message: "Order placed successfully",
      order,
    });
  } catch (error) {
    console.error("PLACE ORDER ERROR:", error);

    return res.status(500).json({
      message: "Failed to place order",
    });
  }
};

exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    return res.json(orders);
  } catch (error) {
    console.error("GET MY ORDERS ERROR:", error);

    return res.status(500).json({
      message: "Failed to fetch orders",
    });
  }
};

exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find({}).sort({
      createdAt: -1,
    });

    return res.json(orders);
  } catch (error) {
    console.error("GET ALL ORDERS ERROR:", error);

    return res.status(500).json({
      message: "Failed to fetch orders",
    });
  }
};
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

    res.status(200).json({
      message: "Order status updated successfully",
      order,
    });
  } catch (error) {
    console.error("UPDATE ORDER STATUS ERROR:", error);
    res.status(500).json({ message: "Failed to update order status" });
  }
};