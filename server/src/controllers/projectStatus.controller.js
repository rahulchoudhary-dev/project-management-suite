const projectStatusService = require("../services/projectStatus.service");

async function getProjectStatuses(req, res) {
  try {
    const statuses = await projectStatusService.listProjectStatuses();
    return res.json({ data: statuses });
  } catch (error) {
    res
      .status(500)
      .json({ error: error.message || "Failed to fetch project statuses" });
  }
}

module.exports = {
  getProjectStatuses,
};
