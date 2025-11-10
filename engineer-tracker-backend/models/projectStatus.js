"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class ProjectStatus extends Model {
    static associate(models) {
      ProjectStatus.hasMany(models.Project, {
        foreignKey: "statusId",
        as: "projects",
      });
    }
  }

  ProjectStatus.init(
    {
      name: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true, // e.g., "Active", "Completed", "On Hold"
      },
      slug: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true, // e.g., "active", "completed", "on-hold"
      },
    },
    {
      sequelize,
      modelName: "ProjectStatus",
      tableName: "projectStatuses",
    }
  );

  return ProjectStatus;
};
