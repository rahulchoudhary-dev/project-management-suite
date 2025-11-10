const express = require("express");
const projectStatusController = require("../../controllers/projectStatus.controller");
const auth = require("../../middlewares/auth.middleware");

const router = express.Router();

router.get("/", auth, projectStatusController.getProjectStatuses);

module.exports = router;
