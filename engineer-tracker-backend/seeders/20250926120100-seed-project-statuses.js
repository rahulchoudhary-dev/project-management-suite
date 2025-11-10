"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert("projectStatuses", [
      {
        name: "Not Started",
        slug: "not-started",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "In Progress",
        slug: "in-progress",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Completed",
        slug: "completed",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "On Hold",
        slug: "on-hold",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete("projectStatuses", null, {});
  },
};
