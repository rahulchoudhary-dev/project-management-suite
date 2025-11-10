const milestonesService = require("../services/milestones.service");

async function getMilestonesForProject(req, res) {
  try {
    const { projectId } = req.params;
    const milestones = await milestonesService.getMilestonesByProject(
      projectId
    );
    return res.status(200).json({ data: milestones });
  } catch (error) {
    return res
      .status(400)
      .json({ error: error.message || "Failed to fetch milestones" });
  }
}

async function createMilestone(req, res) {
  try {
    const { projectId } = req.params;
    const payload = req.body;
    const milestone = await milestonesService.createMilestone(
      projectId,
      payload
    );
    return res.status(201).json({ data: milestone });
  } catch (error) {
    return res
      .status(400)
      .json({ error: error.message || "Failed to create milestone" });
  }
}

async function deleteMilestone(req, res) {
  try {
    const { id } = req.params;
    await milestonesService.deleteMilestone(id);
    return res.status(200).json({ message: "Milestone deleted" });
  } catch (error) {
    return res
      .status(error.message === "Milestone not found" ? 404 : 400)
      .json({ error: error.message || "Failed to delete milestone" });
  }
}

async function updateMilestone(req, res) {
  try {
    const { id } = req.params;
    const payload = req.body;
    const updated = await milestonesService.updateMilestone(id, payload);
    return res.status(200).json({ data: updated });
  } catch (error) {
    return res
      .status(error.message === "Milestone not found" ? 404 : 400)
      .json({ error: error.message || "Failed to update milestone" });
  }
}

module.exports = {
  getMilestonesForProject,
  createMilestone,
  deleteMilestone,
  updateMilestone,
};
