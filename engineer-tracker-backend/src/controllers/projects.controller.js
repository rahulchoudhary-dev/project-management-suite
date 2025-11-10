const projectsService = require("../services/projects.service");
const { createProjectSchema } = require("../validations/project.validation");
const { handleZodError } = require("../utils/zodError");
const { sanitizePayload } = require("../utils/sanitize");

async function updateProject(req, res) {
  try {
    const { id } = req.params;
    const payload = req.body;

    const parsedPayload = createProjectSchema.strict().parse(payload);
    const safePayload = sanitizePayload(parsedPayload);

    const result = await projectsService.updateProject(id, safePayload);
    return res.status(200).json(result);
  } catch (error) {
    if (error.name === "ZodError") return handleZodError(res, error);

    return res
      .status(error.message === "Project not found" ? 404 : 400)
      .json({ error: error.message || "Failed to update project" });
  }
}

async function getProjects(req, res) {
  try {
    const { page = "1", limit = "10", q = "", status } = req.query;
    const result = await projectsService.listProjects({
      page: Number(page),
      limit: Number(limit),
      q,
      status: status !== undefined ? Number(status) : undefined,
    });

    return res.json(result);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Failed to fetch projects" });
  }
}

async function createProject(req, res) {
  try {
    const payload = req.body;
    const authUser = req.user;
    const createdBy = authUser.id;

    const parsedPayload = createProjectSchema.strict().parse(payload);
    const safePayload = sanitizePayload(parsedPayload);

    const result = await projectsService.createProject({
      ...safePayload,
      createdBy,
    });

    return res.status(201).json(result);
  } catch (error) {
    if (error.name === "ZodError") return handleZodError(res, error);
    return res
      .status(400)
      .json({ error: error.message || "Failed to create project" });
  }
}

async function deleteProject(req, res) {
  try {
    const { id } = req.params;

    const result = await projectsService.deleteProject(id);
    return res.status(200).json(result);
  } catch (error) {
    return res
      .status(error.message === "Project not found" ? 404 : 400)
      .json({ error: error.message || "Failed to delete project" });
  }
}
async function getProjectMembers(req, res) {
  try {
    const { id } = req.params;
    if (isNaN(id)) {
      return res.status(400).json({ error: "Invalid ID format" });
    }
    const result = await projectsService.getProjectMembers(id);
    return res.status(200).json(result);
  } catch (error) {
    console.error(error);
    return res
      .status(error.message === "Project not found" ? 404 : 400)
      .json({ error: error.message || "Failed to fetch project users" });
  }
}
module.exports = {
  getProjects,
  createProject,
  deleteProject,
  updateProject,
  getProjectMembers,
};
