"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Milestone extends Model {
    static associate(models) {
      Milestone.belongsTo(models.Project, {
        foreignKey: "projectId",
        as: "project",
      });

      Milestone.belongsTo(models.User, {
        foreignKey: "ownerId",
        as: "owner",
      });

      Milestone.hasMany(models.Ticket, {
        foreignKey: "milestone_id",
        as: "tickets",
      });
    }
  }

  Milestone.init(
    {
      milestone_key: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      title: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      description: DataTypes.TEXT,
      ownerId: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: { model: "users", key: "id" },
      },
      priority: {
        type: DataTypes.ENUM("Low", "Medium", "High", "Critical"),
        defaultValue: "Medium",
      },
      status: {
        type: DataTypes.ENUM("pending", "in-progress", "completed"),
        defaultValue: "pending",
      },
      startDate: DataTypes.DATE,
      dueDate: DataTypes.DATE,
      notes: DataTypes.TEXT,
      projectId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: { model: "projects", key: "id" },
      },
    },
    {
      sequelize,
      modelName: "Milestone",
      tableName: "milestones",
    }
  );

  return Milestone;
};
