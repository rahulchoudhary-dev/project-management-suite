const feedsService = require("../services/feeds.service");

async function getDailyFeeds(req, res) {
  try {
    const result = await feedsService.fetchDailyFeed();

    return res.status(200).json({
      success: true,
      message: result.message,
      data: result.data,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message || "Failed to fetch daily feeds",
    });
  }
}

module.exports = {
  getDailyFeeds,
};
