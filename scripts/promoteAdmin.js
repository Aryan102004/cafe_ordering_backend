
require("dotenv").config();

const mongoose = require("mongoose");
const User = require("../models/user");

const email = process.argv[2];

async function promoteAdmin() {
  if (!email) {
    throw new Error("Please provide the registered user's email.");
  }

  try {
    await mongoose.connect(process.env.MONGO_URI);

    const user = await User.findOne({
      email: email.toLowerCase().trim(),
    });

    if (!user) {
      console.log("User not found. Register this account first.");
      return;
    }

    user.role = "admin";
    await user.save();

    console.log(`Success! ${user.email} is now an admin.`);
  } finally {
    await mongoose.disconnect();
  }
}

promoteAdmin().catch((error) => {
  console.error("Admin promotion failed:", error.message);
  process.exitCode = 1;
});
