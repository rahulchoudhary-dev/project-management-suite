const { Milestone, User, Project } = require("../../models");

async function getMilestonesByProject(projectId) {
  if (!projectId) throw new Error("Project ID is required");

  const milestones = await Milestone.findAll({
    where: { projectId },
    order: [["dueDate", "ASC"]],
    include: [
      { model: User, as: "owner", attributes: ["id", "name", "email"] },
    ],
  });

  return milestones;
}

async function createMilestone(projectId, payload) {
  if (!projectId) throw new Error("Project ID is required");

  const {
    title,
    description,
    dueDate,
    startDate,
    notes,
    ownerId,
    priority,
    status,
  } = payload;

  if (!title) throw new Error("title is required");

  const project = await Project.findByPk(projectId);
  const projectKey = project?.name?.toUpperCase().replace(/\s+/g, "") || "PROJ";

  const lastMilestone = await Milestone.findOne({
    where: { projectId },
    order: [["createdAt", "DESC"]],
  });

  const lastNumber = lastMilestone?.milestone_key
    ? parseInt(lastMilestone.milestone_key.split("-").pop(), 10)
    : 0;

  const newNumber = String(lastNumber + 1).padStart(3, "0");

  const milestone_key = `${projectKey}-MILESTONE-${newNumber}`;

  const milestone = await Milestone.create({
    title,
    description: description || null,
    dueDate: dueDate || null,
    startDate: startDate || null,
    notes: notes || null,
    ownerId: ownerId || null,
    priority: priority || "Medium",
    status: status || "pending",
    projectId,
    milestone_key,
  });

  return milestone;
}

async function deleteMilestone(milestoneId) {
  if (!milestoneId) throw new Error("Milestone ID is required");

  const milestone = await Milestone.findByPk(milestoneId);
  if (!milestone) throw new Error("Milestone not found");

  await milestone.destroy();
  return { success: true };
}

async function updateMilestone(milestoneId, payload) {
  if (!milestoneId) throw new Error("Milestone ID is required");
  const milestone = await Milestone.findByPk(milestoneId);
  if (!milestone) throw new Error("Milestone not found");
  const allowed = [
    "title",
    "description",
    "dueDate",
    "startDate",
    "notes",
    "ownerId",
    "priority",
    "status",
  ];
  const updatePayload = {};
  allowed.forEach((key) => {
    if (Object.prototype.hasOwnProperty.call(payload, key)) {
      updatePayload[key] = payload[key] === "" ? null : payload[key];
    }
  });

  await milestone.update(updatePayload);

  await milestone.reload();

  return milestone;
}

module.exports = {
  getMilestonesByProject,
  createMilestone,
  deleteMilestone,
  updateMilestone,
};
