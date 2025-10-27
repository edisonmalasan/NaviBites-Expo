const { authService } = require("../../service/authService");

const authController = {
  handleRegister: async (req, res) => {
    try {
      const userData = req.body;
      const result = await authService.register(userData);
      res.status(201).json({ success: true, data: result });
    } catch (error) {
      res
        .status(error.statusCode || 500)
        .json({ success: false, error: error.message });
    }
  },

  handleLogin: async (req, res) => {
    try {
      const { email, password } = req.body;
      const result = await authService.login(email, password);
      res.status(200).json({ success: true, data: result });
    } catch (error) {
      res
        .status(error.statusCode || 500)
        .json({ success: false, error: error.message });
    }
  },
};

module.exports = authController;
