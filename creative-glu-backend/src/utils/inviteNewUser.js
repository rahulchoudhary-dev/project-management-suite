const axios = require("axios");
const sendInvite = async (userDetails) => {
  const { email } = userDetails;
  try {
    await axios.post("https://gluagents.xyz/webhook/sent-invite", userDetails);
    console.log(`✅ Invite sent to ${email}`);
  } catch (error) {
    console.error(`❌ Failed to send invite to ${email}:`, error.message);
  }
};
module.exports = { sendInvite };
