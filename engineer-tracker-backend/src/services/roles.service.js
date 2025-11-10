const { Role } = require('../../models');

async function listRoles() {
  const roles = await Role.findAll({ order: [['id', 'ASC']] });
  return roles
}

module.exports = {
  listRoles,
};
