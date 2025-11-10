const { ProjectMember, Project, User, ProjectStatus } = require("../../models");

async function addProjectMember({ projectId, userId, addedBy }) {
  if (!projectId || !userId)
    throw new Error("projectId and userId are required");

  // Check for duplicate member in the same project
  const existing = await ProjectMember.findOne({
    where: { projectId, userId },
  });
  if (existing) {
    throw new Error("This user is already a member of the project.");
  }

  return await ProjectMember.create({ projectId, userId, addedBy });
}

async function getUserProjects(
  userId,
  { page = 1, limit = 10, q = "", status } = {}
) {
  if (!userId) throw new Error("userId is required");
  const whereProject = {};
  if (q) {
    whereProject.name = { [require("sequelize").Op.iLike]: `%${q}%` };
  }
  if (status) {
    whereProject.statusId = status;
  }
  const offset = (Number(page) - 1) * Number(limit);
  const members = await ProjectMember.findAndCountAll({
    where: { userId },
    include: [
      {
        model: Project,
        as: "project",
        where: whereProject,
        include: [
          { model: User, as: "creator", attributes: ["id", "name", "email"] },
          {
            model: ProjectStatus,
            as: "status",
            attributes: ["id", "name", "slug"],
          },
        ],
      },
    ],
    offset,
    limit: Number(limit),
  });
  return {
    data: members.rows.map((m) => m.project),
    pagination: {
      total: members.count,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.ceil(members.count / limit),
    },
  };
}

module.exports = {
  addProjectMember,
  getUserProjects,
};
