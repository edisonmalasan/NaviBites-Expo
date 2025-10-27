const express = require("express");
const adminRouter = express.Router();
const adminController = require("../controllers/adminController");
const authMiddleware = require("../../middleware/authMiddleware");

adminRouter.use(
  authMiddleware.validateToken(),
  authMiddleware.requireRole("admin")
);

adminRouter.get("/users", adminController.getAllUsers);
adminRouter.put("/users/:id/status", adminController.updateUserStatus);
adminRouter.get("/shops", adminController.getAllShops);
adminRouter.put("/shops/:id/verify", adminController.verifyShop);
adminRouter.put("/shops/:id/status", adminController.updateShopStatus);
adminRouter.get("/orders", adminController.getAllOrders);
adminRouter.get("reports/overview", adminController.getPlatformOverviewReport);

module.exports = adminRouter;
