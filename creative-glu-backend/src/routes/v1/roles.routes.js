const express = require("express");
const controller = require("../../controllers/roles.controller");
const router = express.Router();

router.get("/", controller.getUsersRoles);

module.exports = router;
