const express = require("express");
const router = express.Router();

const favoriteController = require("../../controllers/favoriteFeed.controller");
const auth = require("../../middlewares/auth.middleware");
router.post("/", auth, favoriteController.addFavorite);
router.get("/", auth, favoriteController.getFavoriteFeeds);
router.delete("/:feedId", auth, favoriteController.removeFavorite);

module.exports = router;
