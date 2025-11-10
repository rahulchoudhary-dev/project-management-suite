const jwt = require("jsonwebtoken");

const RESET_PASSWORD_SECRET =
  process.env.RESET_PASSWORD_SECRET || "reset-secret-key";
const RESET_PASSWORD_EXPIRES_IN = "10m";

const generateResetPasswordToken = (payload) => {
  return jwt.sign(payload, RESET_PASSWORD_SECRET, {
    expiresIn: RESET_PASSWORD_EXPIRES_IN,
  });
};

const verifyResetPasswordToken = (token) => {
  return jwt.verify(token, RESET_PASSWORD_SECRET);
};

module.exports = {
  generateResetPasswordToken,
  verifyResetPasswordToken,
};
