const rolesService = require("../services/roles.service");

async function getUsersRoles(_, res) {
  try {
    const roles = await rolesService.listRoles();
    return res.json({ data: roles });
  } catch (error) {
    return res.status(500).json({ error: "Failed to fetch roles" });
  }
}

module.exports = {
  getUsersRoles,
};
