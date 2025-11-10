const { ProjectMember } = require("../../models");

async function authorizeProjectMember(req, res, next) {
  try {
    const authUser = req.user;
    let { project_id, assignee_id } = req.body;
    const projectId = project_id || req.params.projectId || req.query.projectId;

    if (!projectId) {
      return res.status(400).json({
        status: false,
        message: "Project ID is required.",
      });
    }

    const projectIdNum = Number(projectId);
    const assigneeIdNum = assignee_id ? Number(assignee_id) : null;

    if (isNaN(projectIdNum)) {
      return res.status(400).json({
        status: false,
        message: "Invalid Project ID format.",
      });
    }

    const isMember = await ProjectMember.findOne({
      where: {
        projectId: projectIdNum,
        userId: authUser.id,
      },
    });

    if (!isMember) {
      return res.status(403).json({
        status: false,
        message:
          "You are not authorized to access or modify this project resource.",
      });
    }

    if (assigneeIdNum) {
      if (isNaN(assigneeIdNum)) {
        return res.status(400).json({
          status: false,
          message: "Invalid assignee ID format.",
        });
      }

      const isAssigneeMember = await ProjectMember.findOne({
        where: {
          projectId: projectIdNum,
          userId: assigneeIdNum,
        },
      });

      if (!isAssigneeMember) {
        return res.status(400).json({
          status: false,
          message: "The selected assignee is not a member of this project.",
        });
      }
    }

    next();
  } catch (error) {
    console.error("Authorization Error:", error);
    return res.status(500).json({
      status: false,
      message: "Failed to verify project membership.",
    });
  }
}

module.exports = { authorizeProjectMember };
