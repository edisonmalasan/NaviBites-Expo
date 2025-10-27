const express = require("express");
const shopRouter = express.Router();
const shopController = require("../controllers/shopController");
const authMiddleware = require("../../middleware/authMiddleware");

shopRouter.use(
  authMiddleware.validateToken(),
  authMiddleware.requireRole("shop")
);

shopRouter.get("/profile", shopController.getShopProfile);
shopRouter.put("/profile", shopController.updateShopProfile);
shopRouter.get("/menu", shopController.getShopMenu);
shopRouter.post("/menu", shopController.addMenuItem);
shopRouter.put("/menu/:id", shopController.updateMenuItem);
shopRouter.delete("/menu/:id", shopController.deleteMenuItem);
shopRouter.get("/orders", shopController.getShopOrders);

shopRouter.patch("/orders/:id/accept", shopController.handleAcceptOrder);
shopRouter.patch("/orders/:id/reject", shopController.handleRejectOrder);
shopRouter.patch("/orders/:id/status", shopController.updateOrderStatus); // e.g. preparing, on the way, delivered
shopRouter.patch("/orders/:id/cancel", shopController.handleCancelOrder);

shopRouter.get("/reports/daily", shopController.getDailySalesReport);
shopRouter.get("/reports/weekly", shopController.getWeeklySalesReport);
shopRouter.get("/notifications", shopController.getShopNotifications);

module.exports = shopRouter;
