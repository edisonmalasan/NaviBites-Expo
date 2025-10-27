const { customerService } = require("../../service/customerService");

const customerController = {
  getProfile: async (req, res) => {
    try {
      const user = await customerService.getProfile(req.user.userId);
      res.status(200).json(user);
    } catch (error) {
      res.status(error.statusCode || 500).json({ error: error.message });
    }
  },

  updateProfile: async (req, res) => {
    try {
      const updatedUser = await customerService.updateProfile(
        req.user.userId,
        req.body
      );
      res.status(200).json(updatedUser);
    } catch (error) {
      res.status(error.statusCode || 500).json({ error: error.message });
    }
  },

  deactivateAccount: async (req, res) => {
    try {
      const response = await customerService.deactivateAccount(req.user.userId);
      req.status(200).json(response);
    } catch (error) {
      res.status(error.statusCode || 500).json({ error: error.message });
    }
  },
};

module.exports = { customerController };
