const express = require("express");
const router = express.Router();
const controller = require("../../controllers/projects.controller");
const auth = require("../../middlewares/auth.middleware");
const authorizeRole = require("../../middlewares/authorizeRole");
const authorizeProjectOwnerOrAdmin = require("../../middlewares/authorizeProjectOwnerOrAdmin");

router.get("/", auth, authorizeRole("Super Admin"), controller.getProjects);
router.post(
  "/",
  auth,
  authorizeRole("Super Admin", "Project Manager"),
  controller.createProject
);
router.delete(
  "/:id",
  auth,
  authorizeProjectOwnerOrAdmin,
  controller.deleteProject
);
router.patch(
  "/:id",
  auth,
  authorizeProjectOwnerOrAdmin,
  controller.updateProject
);
router.get(
  "/:id/project_mambers",
  auth,
  authorizeRole("Super Admin", "Project Manager"),
  controller.getProjectMembers
);

module.exports = router;
