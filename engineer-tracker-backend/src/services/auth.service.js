const jwt = require("jsonwebtoken");
const { User, Role, Otp, PasswordResetToken } = require("../../models");
const { comparePassword } = require("../utils/bcrypt-pass");
const { sendOtpWebhook } = require("../utils/sendOtpWebhook");
const { generateResetPasswordToken } = require("../utils/resetPasswordToken");
const { generateOtp } = require("../utils/generateOtp");
const JWT_SECRET = process.env.JWT_SECRET || "devsecret";

async function login(email, password) {
  if (!email || !password) throw new Error("email and password are required");

  const user = await User.scope("withPassword").findOne({
    where: { email },
    include: [{ model: Role, as: "role", attributes: ["name", "slug"] }],
  });

  const isValid = user && (await comparePassword(password, user.password));

  if (!isValid) throw new Error("Invalid email or password");

  const token = jwt.sign(
    { id: user.id, role: user.role ? user.role.name : null },
    JWT_SECRET,
    { expiresIn: "7d" }
  );

  const safeUser = {
    id: user.id,
    name: user.name,
    role: user.role
      ? {
          name: user.role.name,
          slug: user.role.slug,
        }
      : null,
  };

  return { token, user: safeUser };
}

async function sendOtp(email) {
  const user = await User.findOne({ where: { email } });

  if (!user) throw new Error("User not found");

  const otp = generateOtp();
  await Otp.create({
    userId: user.id,
    otp,
    expiresAt: new Date(Date.now() + 60 * 1000),
  });
  await sendOtpWebhook(email, user.name, otp);

  return {
    success: true,
    message: "OTP sent successfully",
  };
}

async function verifyOTP(email, otp) {
  const user = await User.findOne({ where: { email } });
  if (!user) throw new Error("User not found");

  const otpRecord = await Otp.findOne({
    where: { userId: user.id },
    order: [["createdAt", "DESC"]],
  });

  if (!otpRecord) throw new Error("OTP not found or expired");

  if (otpRecord.otp !== otp) throw new Error("Invalid OTP");

  const now = new Date();
  const diff = (now - otpRecord.createdAt) / 1000; // seconds elapsed

  if (diff > 60) throw new Error("OTP expired");

  await Otp.destroy({ where: { id: otpRecord.id } });

  const token = generateResetPasswordToken({
    id: user.id,
    email: user.email,
  });

  await PasswordResetToken.create({
    userId: user.id,
    token,
    expiresAt: new Date(Date.now() + 10 * 60 * 1000), // 10 mins expiry
    isUsed: false,
  });

  return {
    token,
    message: "OTP verified. Password reset token generated.",
  };
}

async function resetPassword(email, newPassword) {
  try {
    console.log("email, newPassword", email, newPassword);
    const user = await User.findOne({ where: { email } });

    if (!user) {
      return { success: false, message: "User not found" };
    }

    await user.update({ password: newPassword });

    return { success: true, message: "Password reset successfully" };
  } catch (error) {
    console.error("Reset password error:", error);
    throw new Error(error?.message || "Something went wrong");
  }
}

module.exports = { login, sendOtp, verifyOTP, resetPassword };
