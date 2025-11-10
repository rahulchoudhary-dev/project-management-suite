const express = require("express");
const router = express.Router();

const rolesRouter = require("./roles.routes");
const usersRouter = require("./users.routes");
const projectsRouter = require("./projects.routes");
const projectStatusRouter = require("./project-status.routes");
const authRouter = require("./auth.routes");
const projectMemberRouter = require("./project-member.routes");
const ticketRouter = require("./ticket.routes");
const agentsRouter = require("./agents.routes");
const milestonesRouter = require("./milestones.routes");
const ticketComments = require("./ticketComment.routes.js");
const feedsRouter = require("./feeds.routes");
const favoriteRoutes = require("./favoriteFeed.routes");

router.use("/roles", rolesRouter);
router.use("/users", usersRouter);
router.use("/projects", projectsRouter);
router.use("/projects/:projectId/milestones", milestonesRouter);
router.use("/milestones", milestonesRouter);
router.use("/project-statuses", projectStatusRouter);
router.use("/auth", authRouter);
router.use("/project-members", projectMemberRouter);
router.use("/tickets", ticketRouter);
router.use("/agents", agentsRouter);
router.use("/comments", ticketComments);
router.use("/feeds", feedsRouter);
router.use("/favorites", favoriteRoutes);

module.exports = router;
