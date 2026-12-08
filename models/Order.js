const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    items: [
      {
        foodId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Food",
        },
        name: String,
        price: Number,
        quantity: Number,
      },
    ],

    totalAmount: {
      type: Number,
      required: true,
    },
    

paymentMethod: {
  type: String,
  enum: ["UPI", "Cash"],
  required: true,
},

paymentStatus: {
  type: String,
  enum: ["Pending Verification", "Payment Due", "Paid"],
  default: "Payment Due",
},

transactionReference: {
  type: String,
  default: "",
},

    status: {
      type: String,
      default: "Payment Pending",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);
