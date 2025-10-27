const User = require("../../models/userModel");
const bcrypt = require("bcrypt");
const { generateToken } = require("../../utility/jwtUtil");

const authService = {
  register: async (userData) => {
    const existing = await User.findOne({
      email: userData.email.toLowerCase(),
    });
    if (existing) {
      const error = new Error("Email already exists");
      error.statusCode = 409;
      throw error;
    }

    const hashedPassword = await bcrypt.hash(userData.password, 10);
    const newUser = await User.create({
      name: userData.name,
      email: userData.email.toLowerCase,
      password: hashedPassword,
      role: userData.role || "customer",
      status: "active",
    });

    const token = generateToken({
      userId: newUser._id,
      email: newUser.email,
      role: newUser.role,
    });

    return {
      token,
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
      },
    };
  },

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
};

module.exports = { authService };
