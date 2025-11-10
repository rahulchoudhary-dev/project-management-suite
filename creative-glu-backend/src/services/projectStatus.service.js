const { ProjectStatus } = require("../../models");

async function listProjectStatuses() {
  const satatuses = await ProjectStatus.findAll({ order: [["id", "ASC"]] });
  return satatuses;
}

module.exports = {
  listProjectStatuses,
};
