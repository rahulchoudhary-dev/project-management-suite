const express = require("express");
const controller = require("../../controllers/users.controller");
const auth = require("../../middlewares/auth.middleware");
const authorizeRole = require("../../middlewares/authorizeRole");
const authorizeUserSelfOrAdmin = require("../../middlewares/authorizeUserSelfOrAdmin");
const router = express.Router();

router.get("/", auth, controller.getUsers);
router.post(
  "/",
  auth,
  authorizeRole("Super Admin", "Project Manager"),
  controller.createUser
);
router.delete("/:id", auth, authorizeUserSelfOrAdmin, controller.deleteUser);
router.patch("/:id", auth, authorizeUserSelfOrAdmin, controller.updateUser);

module.exports = router;
