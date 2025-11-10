const { FavoriteFeed, DailyFeed } = require("../../models");

async function addToFavorites(userId, feedId) {
  try {
    console.log(userId, feedId);
    const exists = await FavoriteFeed.findOne({
      where: { userId, feedId },
    });

    if (exists) {
      throw new Error("Feed is already in favorites");
    }

    const saved = await FavoriteFeed.create({ userId, feedId });

    return {
      success: true,
      message: "Feed added to favorites",
      result: saved,
    };
  } catch (err) {
    console.log("errr", err);
    throw new Error(err.message || "Failed to add favorite");
  }
}

async function getFavorites(userId) {
  try {
    const favorites = await FavoriteFeed.findAll({
      where: { userId },

      attributes: ["id", "userId", "feedId", "createdAt"],
      include: [
        {
          model: DailyFeed,
          attributes: [
            "id",
            "title",
            "category",
            "summary",
            "key_points",
            "source",
            "publishedAt",
            "createdAt",
            "updatedAt",
          ],
        },
      ],

      raw: true, // ✅ raw SQL output
      nest: false, // ✅ no nested keys
      order: [["createdAt", "DESC"]],
    });

    // ✅ CLEAN FLATTEN RESULT (FINAL SHAPE)
    const final = favorites.map((row) => {
      return {
        favoriteId: row.id,
        savedAt: row.createdAt,

        // ✅ Spread all DailyFeed.* fields
        id: row["DailyFeed.id"],
        title: row["DailyFeed.title"],
        category: row["DailyFeed.category"],
        summary: row["DailyFeed.summary"],
        key_points: row["DailyFeed.key_points"],
        source: row["DailyFeed.source"],
        publishedAt: row["DailyFeed.publishedAt"],
        createdAt: row["DailyFeed.createdAt"],
        updatedAt: row["DailyFeed.updatedAt"],
      };
    });

    return {
      success: true,
      message: "Favorite feeds fetched successfully",
      result: final,
    };
  } catch (err) {
    throw new Error(err.message || "Failed to fetch favorites");
  }
}

async function removeFavorite(userId, feedId) {
  try {
    const deleted = await FavoriteFeed.destroy({
      where: { userId, feedId },
    });

    if (!deleted) {
      return {
        success: false,
        message: "Favorite not found",
      };
    }

    return {
      success: true,
      message: "Favorite removed successfully",
    };
  } catch (err) {
    throw new Error(err.message || "Failed to remove favorite");
  }
}

module.exports = {
  addToFavorites,
  getFavorites,
  removeFavorite,
};
