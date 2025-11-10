const { Op } = require("sequelize");
const {
  Project,
  User,
  Role,
  ProjectStatus,
  ProjectMember,
} = require("../../models");
const { includes } = require("zod");

async function listProjects({ page = 1, limit = 10, q = "", status } = {}) {
  const where = {};
  if (q) {
    where.name = { [Op.iLike]: `%${q}%` };
  }
  if (status) {
    where.statusId = status;
  }
  const offset = (Number(page) - 1) * Number(limit);
  const { count, rows } = await Project.findAndCountAll({
    where,
    order: [["id", "DESC"]],
    include: [
      {
        model: User,
        as: "creator",
        attributes: ["id", "name", "email"],
        include: [
          { model: Role, as: "role", attributes: ["id", "name", "slug"] },
        ],
      },
      {
        model: ProjectStatus,
        as: "status",
        attributes: ["id", "name", "slug"],
      },
    ],
    offset,
    limit: Number(limit),
  });
  return {
    success: true,
    message: "Prjects fetched successfully",
    data: {
      projects: rows,
      pagination: {
        total: count,
        totalPages: Math.ceil(count / limit),
        page: Number(page),
        limit: Number(limit),
      },
    },
  };
}
async function deleteProject(projectId) {
  const project = await Project.findByPk(projectId);
  await project.destroy();
  return { success: true, message: "Project deleted successfully", data: {} };
}
async function createProject(payload) {
  const { name, description, createdBy, statusId, startDate, endDate } =
    payload;

  const project = await Project.create({
    name,
    description,
    createdBy: createdBy || null,
    statusId: statusId || null,
    startDate: startDate || null,
    endDate: endDate || null,
  });
  return {
    status: true,
    message: "Project Created Successfully",
    data: project,
  };
}
async function updateProject(projectId, payload) {
  const existingProject = await Project.findByPk(projectId);
  if (!existingProject) throw new Error("Project not found");
  const updatedProject = await existingProject.update(payload);
  return {
    status: true,
    message: "Project updated successfully",
    data: updatedProject,
  };
}

async function getProjectMembers(projectId) {
  const projectMembers = await ProjectMember.findAll({
    where: {
      projectId,
      "$User.role.name$": { [Op.ne]: "Super Admin" }, // Filter at the root level
    },
    include: [
      {
        model: User,
        attributes: ["id", "name", "email"],
        include: [
          {
            model: Role,
            as: "role",
            attributes: ["id", "name"],
          },
        ],
      },
    ],
  });

  return {
    status: true,
    message: "Project members fetched successfully",
    data: projectMembers,
  };
}

module.exports = {
  listProjects,
  createProject,
  deleteProject,
  updateProject,
  getProjectMembers,
};
