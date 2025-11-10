"use strict";

const { ENUM } = require("sequelize");

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.sequelize.query(`
      CREATE TYPE ticket_type AS ENUM ('bug', 'task', 'feature', 'story', 'epic');
      CREATE TYPE ticket_priority AS ENUM ('low', 'medium', 'high', 'urgent', 'blocker');
      CREATE TYPE ticket_status AS ENUM ('open', 'in_progress', 'in_review', 'done', 'closed', 'reopened');
    `);
    await queryInterface.createTable("tickets", {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      title: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },
      description: {
        type: Sequelize.TEXT,
      },
      type: {
        type: "ticket_type",
        defaultValue: "task",
      },
      priority: {
        type: "ticket_priority",
        defaultValue: "medium",
      },
      status: {
        type: "ticket_status",
        defaultValue: "open",
      },
      createdBy: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: "Users", key: "id" },
        onDelete: "CASCADE",
      },
      assignee_id: {
        type: Sequelize.INTEGER,
        references: { model: "Users", key: "id" },
        onDelete: "SET NULL",
      },
      project_id: {
        type: Sequelize.INTEGER,
        references: { model: "projects", key: "id" },
        onDelete: "CASCADE",
      },
      sprint_id: {
        type: Sequelize.INTEGER,
      },
      due_date: {
        type: Sequelize.DATEONLY,
      },
      created_at: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
      },
      updated_at: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
      },
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable("tickets");
    await queryInterface.sequelize.query(`
      DROP TYPE IF EXISTS ticket_type;
      DROP TYPE IF EXISTS ticket_priority;
      DROP TYPE IF EXISTS ticket_status;
    `);
  },
};
