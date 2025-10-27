const { User } = require("../models/userModel");

const customerService = {
  getProfile: async (userId) => {
    const user = await User.findById(userId).select("-password");
    if (!user) {
      const error = new Error("Customer not found");
      error.statusCode = 404;
      throw error;
    }
    return user;
  },

  updateProfile: async (userId, updates) => {
    const allowedFields = ["name", "email", "contact", "address"];
    const filteredUpdates = {};

    for (const key of allowedFields) {
      if (updates[key]) filteredUpdates[key] = updates[key];
    }

    const updatedUser = await User.findByIdAndUpdate(userId, filteredUpdates, {
      new: true,
      runValidators: true,
    }).select("-password");

    if (!updatedUser) {
      const error = new Error("Customer not Found");
      error.statusCode = 404;
      throw error;
    }
    return updatedUser;
  },

  deactivateAccount: async (userId) => {
    const user = await User.findByIdAndUpdate(
      userId,
      { status: "inactive" },
      { new: true }
    );

    if (!user) {
      const error = new Error("Customer not found");
      error.statusCode = 404;
      throw error;
    }

    return { message: "Account deactivated successfully" };
  },
};

module.exports = { customerService };
