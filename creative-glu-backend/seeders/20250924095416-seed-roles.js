"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const now = new Date();
    await queryInterface.bulkInsert(
      "Roles",
      [
        {
          id: 1,
          name: "Project Manager",
          createdAt: now,
          updatedAt: now,
          slug: "project-manager",
        },
        {
          id: 3,
          name: "Engineer",
          createdAt: now,
          updatedAt: now,
          slug: "engineer",
        },
        {
          id: 5,
          name: "Super Admin",
          createdAt: now,
          updatedAt: now,
          slug: "super-admin",
        },
      ],
      {}
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete(
      "Roles",
      {
        id: [1, 2, 3, 4, 5],
      },
      {}
    );
  },
};
