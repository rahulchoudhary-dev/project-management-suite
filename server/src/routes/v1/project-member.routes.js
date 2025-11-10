const express = require("express");
const controller = require("../../controllers/projectMember.controller");
const auth = require("../../middlewares/auth.middleware");

const router = express.Router();

router.post("/", auth, controller.addProjectMember);
router.get("/user/:userId/projects", auth, controller.getUserProjects);

module.exports = router;
