const authService = require("../services/auth.service");

async function login(req, res) {
  try {
    const { email, password } = req.body;
    const result = await authService.login(email, password);
    return res.json(result);
  } catch (error) {
    return res
      .status(401)
      .json({ error: error.message || "invalid credentials" });
  }
}

async function sendOtp(req, res) {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ error: "Email is required" });
    }

    const result = await authService.sendOtp(email);

    return res.json({
      message: "OTP sent successfully",
      ...result,
    });
  } catch (error) {
    return res.status(500).json({
      error: error.message || "Unable to send OTP",
    });
  }
}

async function verifyOTP(req, res) {
  try {
    const { email, otp } = req.body;
    const result = await authService.verifyOTP(email, otp);
    return res.json({ data: result });
  } catch (error) {
    return res.status(400).json({
      success: false,
      error: error.message || "Invalid OTP",
    });
  }
}
async function resetPassword(req, res) {
  try {
    const { email, newPassword } = req.body;
    if (!email || !newPassword) {
      return res.status(400).json({
        success: false,
        message: "Email and newPassword are required",
      });
    }

    const resp = await authService.resetPassword(email, newPassword);

    return res.json({
      success: true,
      message: "Password reset successfully",
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message || "Password reset failed",
    });
  }
}
module.exports = {
  login,
  sendOtp,
  verifyOTP,
  resetPassword,
};
