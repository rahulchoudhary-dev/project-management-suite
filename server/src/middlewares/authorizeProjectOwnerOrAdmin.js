const { Project } = require("../../models");

async function authorizeProjectOwnerOrAdmin(req, res, next) {
  try {
    const projectId = req.params.id;
    const user = req.user;

    if (!user || !user.id) {
      return res.status(401).json({ error: "Unauthorized access" });
    }

    const project = await Project.findByPk(projectId);
    if (!project) {
      return res.status(404).json({ error: "Project not found" });
    }

    const isAdmin = user.role === "Admin" || user.role === "Super Admin";
    const isOwner = project.createdBy === user.id;

    if (!isAdmin && !isOwner) {
      return res.status(403).json({
        error:
          "Access denied. Only the project owner or an admin can perform this action.",
      });
    }

    req.project = project;

    next();
  } catch (error) {
    console.error("Project authorization error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}

module.exports = authorizeProjectOwnerOrAdmin;
