const axios = require("axios");

async function sendOtpWebhook(email, userName, otp) {
  try {
    const webhookUrl = process.env.SEND_OTP_WEBHOOK_URL;

    await axios.post(webhookUrl, {
      email,
      userName,
      otp,
    });

    return true;
  } catch (error) {
    console.error(
      "Error sending OTP webhook:",
      error?.response?.data || error.message
    );
    return false;
  }
}

module.exports = { sendOtpWebhook };
