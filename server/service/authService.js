const User = require("../../models/userModel");
import { Customer } from "../../models/customerModel.js";
import { Shop } from "../../models/shopModel.js";
const bcrypt = require("bcrypt");
const { generateToken } = require("../../utility/jwtUtil");

const authService = {
  login: async (email, password) => {
    const user = await User.findOne({ email: email.toLowerCase() });

    if (!user) {
      const error = new Error("Invalid email or password");
      error.statusCode = 401;
      throw error;
    }

    // verify password
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      const error = new Error("Invalid email or password");
      error.statusCode = 401;
      throw error;
    }

    if (user.status !== "active") {
      const error = new Error("Account is inactive");
      error.statusCode = 403;
      throw error;
    }

    const token = generateToken({
      userId: user._id,
      email: user.email,
      role: user.role,
    });

    return {
      token,
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    };
  },

  registerCustomer: async (userData) => {
    const existing = await User.findOne({
      email: userData.email.toLowerCase(),
    });
    if (existing) {
      const error = new Error("Email already exists");
      error.statusCode = 409;
      throw error;
    }

    const hashedPassword = await bcrypt.hash(userData.password, 10);

    const customer = await Customer.create({
      name: userData.name,
      email: userData.email.toLowerCase(),
      password: hashedPassword,
      department: userData.department,
      gender: userData.gender,
      status: "active",
    });

    const token = generateToken({
      userId: customer._id,
      email: customer.email,
      role: "customer",
    });

    return {
      token,
      user: {
        id: customer._id,
        email: customer.email,
        name: customer.name,
        role: "customer",
        department: customer.department,
        gender: customer.gender,
      },
    };
  },

  registerShop: async (userData) => {
    const existing = await User.findOne({
      email: userData.email.toLowerCase(),
    });

    if (existing) {
      const error = new Error("Email already exists");
      error.statusCode = 409;
      throw error;
    }

    const hashedPassword = await bcrypt.hash(userData.password, 10);

    const shop = await Shop.create({
      name: userData.name,
      email: userData.email.toLowerCase(),
      password: hashedPassword,
      shop_name: userData.shop_name,
      contact_number: userData.contact_number,
      delivery_radius: userData.delivery_radius,
      delivery_fee: userData.delivery_fee,
      business_permit_url: userData.business_permit_url,
      status: "pending", // verification field
    });

    const token = generateToken({
      userId: shop._id,
      email: shop.email,
      role: "shop",
    });

    return {
      token,
      user: {
        id: shop._id,
        name: shop.name,
        email: shop.email,
        role: "shop",
        shop_name: shop.shop_name,
        status: shop.status,
      },
    };
  },
};

module.exports = { authService };
