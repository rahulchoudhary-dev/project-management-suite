const { PasswordResetToken, User } = require("../../models");
const { verifyResetPasswordToken } = require("../utils/resetPasswordToken");

module.exports = async function authenticateResetPassword(req, res, next) {
  try {
    const { resetToken, email } = req.body;

    if (!resetToken || !email) {
      return res
        .status(400)
        .json({ message: "Email and reset token are required" });
    }

    const decoded = verifyResetPasswordToken(resetToken);

    const user = await User.findOne({ where: { email } });
    if (!user || user.id !== decoded.id) {
      return res
        .status(401)
        .json({ message: "Invalid reset token for this email" });
    }

    const tokenRecords = await PasswordResetToken.findAll({
      where: { userId: user.id, isUsed: false },
      order: [["createdAt", "DESC"]],
    });

    if (!tokenRecords || tokenRecords.length === 0) {
      return res.status(401).json({ message: "No valid reset token found" });
    }

    const latestTokenRecord = tokenRecords[0];

    if (latestTokenRecord.token !== resetToken) {
      return res.status(401).json({ message: "Reset token is not the latest" });
    }

    if (new Date(latestTokenRecord.expiresAt) < new Date()) {
      return res.status(401).json({ message: "Reset token expired" });
    }

    await latestTokenRecord.update({ isUsed: true });

    req.resetUser = user;
    req.resetTokenRecord = latestTokenRecord;

    next();
  } catch (err) {
    console.error("Reset Token Middleware Error:", err);
    return res.status(401).json({ message: "Invalid reset token" });
  }
};
