import * as customerService from "../../service/customerService.js";

export const getProfile = async (req, res) => {
  try {
    const user = await customerService.getProfile(req.user.userId);
    res.status(200).json({ success: true, data: user });
  } catch (error) {
    res.status(error.statusCode || 500).json({
      success: false,
      error: error.message,
    });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const updatedUser = await customerService.updateProfile(
      req.user.userId,
      req.body
    );
    res.status(200).json({ success: true, data: updatedUser });
  } catch (error) {
    res.status(error.statusCode || 500).json({
      success: false,
      error: error.message,
    });
  }
};

export const deactivateAccount = async (req, res) => {
  try {
    const response = await customerService.deactivateAccount(req.user.userId);
    res.status(200).json({ success: true, data: response });
  } catch (error) {
    res.status(error.statusCode || 500).json({
      success: false,
      error: error.message,
    });
  }
};
