const { DailyFeed } = require("../../models");
const { Op } = require("sequelize");
const redis = require("../utils/redis.js");

async function fetchDailyFeed() {
  try {
    const todayKey = `daily_feed_${new Date().toISOString().slice(0, 10)}`;
    const cached = await redis.get(todayKey);

    // ✅ Check if cached exists AND not empty array
    if (cached) {
      const parsed = JSON.parse(cached);

      // ✅ If parsed cache is NOT empty → return cache
      if (Array.isArray(parsed) && parsed.length > 0) {
        console.log("✅ Returned from Redis cache");
        return {
          success: true,
          message: "Daily feed fetched from cache",
          data: parsed,
        };
      }
    }

    // ✅ Cache is empty or null → fetch from DB
    console.log("⚠ No valid cache found → Fetching from DB");

    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    const result = await DailyFeed.findAll({
      where: {
        createdAt: {
          [Op.between]: [startOfDay, endOfDay],
        },
      },
      order: [["createdAt", "DESC"]],
    });

    console.log("✅ Fetched from Postgres:", result.length);

    // ✅ Save only valid data
    await redis.set(todayKey, JSON.stringify(result), "EX", 60 * 60 * 24);

    return {
      success: true,
      message: "Daily feed fetched successfully",
      data: result,
    };
  } catch (error) {
    const message =
      error?.response?.data || error?.message || "Failed to fetch daily feed";

    throw new Error(
      typeof message === "string" ? message : JSON.stringify(message)
    );
  }
}

module.exports = { fetchDailyFeed };

// const { DailyFeed, FavoriteFeed } = require("../../models");
// const { Op } = require("sequelize");
// const redis = require("../utils/redis.js");

// async function fetchDailyFeed(userId) {
//   try {
//     console.log("Fetching today's daily feeds...");

//     const todayKey = `daily_feed_${new Date().toISOString().slice(0, 10)}_${userId}`;
//     const cached = await redis.get(todayKey);

//     if (cached) {
//       console.log("✅ Returned from Redis cache");
//       return {
//         data: JSON.parse(cached),
//         message: "Daily feed fetched from cache",
//         success: true,
//       };
//     }

//     // ✅ Fetch today's feeds
//     const startOfDay = new Date();
//     startOfDay.setHours(0, 0, 0, 0);

//     const endOfDay = new Date();
//     endOfDay.setHours(23, 59, 59, 999);

//     const result = await DailyFeed.findAll({
//       where: {
//         createdAt: {
//           [Op.between]: [startOfDay, endOfDay],
//         },
//       },
//       order: [["createdAt", "DESC"]],
//     });

//     console.log("✅ Fetched from Postgres", result.length);

//     // ✅ Fetch user's favorites
//     const userFavorites = await FavoriteFeed.findAll({
//       where: { userId },
//       attributes: ["feedId"],
//       raw: true,
//     });

//     const favoriteFeedIds = new Set(userFavorites.map(f => f.feedId));

//     // ✅ Attach isFavorite to each feed
//     const finalData = result.map(feed => ({
//       ...feed.dataValues,
//       isFavorite: favoriteFeedIds.has(feed.id),
//     }));

//     // ✅ Cache per-user feed result
//     await redis.set(todayKey, JSON.stringify(finalData), "EX", 60 * 60 * 24);

//     return {
//       data: finalData,
//       message: "Daily feed fetched successfully",
//       success: true,
//     };

//   } catch (error) {
//     console.log("Error fetching feed", error);
//     const message =
//       error?.response?.data || error?.message || "Failed to fetch daily feed";

//     throw new Error(
//       typeof message === "string" ? message : JSON.stringify(message)
//     );
//   }
// }

// module.exports = {
//   fetchDailyFeed,
// };
