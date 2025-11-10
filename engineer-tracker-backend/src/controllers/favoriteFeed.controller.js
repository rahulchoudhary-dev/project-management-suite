const favoriteService = require("../services/favoriteFeed.service");

async function addFavorite(req, res) {
  try {
    const userId = req.user.id;
    const { feedId } = req.body;

    if (!feedId) {
      return res
        .status(400)
        .json({ success: false, message: "feedId is required" });
    }

    const data = await favoriteService.addToFavorites(userId, feedId);

    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message || "Failed to add favorite",
    });
  }
}

async function getFavoriteFeeds(req, res) {
  try {
    const userId = req.user.id;

    const data = await favoriteService.getFavorites(userId);

    return res.status(200).json({ data });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message || "Failed to fetch favorites",
    });
  }
}

async function removeFavorite(req, res) {
  try {
    const userId = req.user.id;
    const { feedId } = req.params;

    if (!feedId) {
      return res
        .status(400)
        .json({ success: false, message: "feedId is required" });
    }

    const data = await favoriteService.removeFavorite(userId, feedId);

    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message || "Failed to remove favorite",
    });
  }
}

module.exports = {
  addFavorite,
  getFavoriteFeeds,
  removeFavorite,
};
