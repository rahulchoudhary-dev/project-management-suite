"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn("projects", "startDate", {
      type: Sequelize.DATE,
      allowNull: true,
    });
    await queryInterface.addColumn("projects", "endDate", {
      type: Sequelize.DATE,
      allowNull: true,
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeColumn("projects", "startDate");
    await queryInterface.removeColumn("projects", "endDate");
  },
};
