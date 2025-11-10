const express = require("express");
const controller = require("../../controllers/milestones.controller");
const auth = require("../../middlewares/auth.middleware");

const router = express.Router({ mergeParams: true });

router.get("/", auth, controller.getMilestonesForProject);

router.post("/", auth, controller.createMilestone);

router.delete("/:id", auth, controller.deleteMilestone);

router.put("/:id", auth, controller.updateMilestone);
router.patch("/:id", auth, controller.updateMilestone);

module.exports = router;
