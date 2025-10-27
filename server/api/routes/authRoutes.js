const express = require("express");
const authRouter = express.Router();
const authController = require("../controller/authController");
const authMiddleware = require("../../middleware/authMiddleware");

authRouter.post("/register", authController.handleRegister);
authRouter.post("/login", authController.handleLogin);

authRouter.post("/refresh-token", authController.handleTokenRefresh);
authRouter.get("/verify-email/:token", authController.handleEmailVerification);
authRouter.post("/forgot-password", authController.handleForgotPassword);
authRouter.post("/reset-password/:token", authController.handleResetPassword);

// protected
authRouter.post(
  "/logout",
  authMiddleware.validateToken(),
  authController.handleLogout
);

module.exports = authRouter;
