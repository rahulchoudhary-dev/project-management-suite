const express = require("express");
const feedsController = require("../../controllers/feeds.controller");
const authMiddleware = require("../../middlewares/auth.middleware");

const router = express.Router();

router.get("/daily", authMiddleware, feedsController.getDailyFeeds);

module.exports = router;
