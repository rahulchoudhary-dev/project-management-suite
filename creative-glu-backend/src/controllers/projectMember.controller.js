const projectMemberService = require("../services/projectMember.service");

async function addProjectMember(req, res) {
  try {
    const { projectId, userId, addedBy } = req.body;
    const member = await projectMemberService.addProjectMember({
      projectId,
      userId,
      addedBy,
    });
    return res.status(201).json({ data: member });
  } catch (error) {
    return res
      .status(400)
      .json({ error: error.message || "Failed to add project member" });
  }
}

async function getUserProjects(req, res) {
  try {
    const { userId } = req.params;
    const { page = 1, limit = 10, q = "", status } = req.query;
    const result = await projectMemberService.getUserProjects(userId, {
      page,
      limit,
      q,
      status: status !== undefined ? Number(status) : undefined,
    });
    return res.status(200).json(result);
  } catch (error) {
    return res
      .status(400)
      .json({ error: error.message || "Failed to fetch user projects" });
  }
}

module.exports = {
  addProjectMember,
  getUserProjects,
};
