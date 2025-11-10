const express = require("express");
const controller = require("../../controllers/auth.controller");
const validateResetPasswordToken = require("../../middlewares/validateResetPasswordToken");
const router = express.Router();

router.post("/login", controller.login);

router.post("/send-otp", controller.sendOtp);
router.post("/verify-otp", controller.verifyOTP);
router.post(
  "/reset-password",
  validateResetPasswordToken,
  controller.resetPassword
);

module.exports = router;
