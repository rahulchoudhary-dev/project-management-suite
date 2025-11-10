const { sequelize } = require('../models');

async function checkDatabaseConnection() {
  try {
    await sequelize.authenticate();
    return { ok: true };
  } catch (error) {
    return { ok: false, error: error.message };
  }
}

module.exports = {
  checkDatabaseConnection,
};
