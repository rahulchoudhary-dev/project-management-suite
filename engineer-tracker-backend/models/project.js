"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Project extends Model {
    static associate(models) {
      Project.belongsTo(models.User, {
        foreignKey: "createdBy",
        as: "creator",
      });

      Project.belongsTo(models.ProjectStatus, {
        foreignKey: "statusId",
        as: "status",
      });
    }
  }

  Project.init(
    {
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      description: {
        type: DataTypes.TEXT,
      },
      createdBy: {
        type: DataTypes.INTEGER,
        references: { model: "Users", key: "id" },
      },
      statusId: {
        type: DataTypes.INTEGER,
        references: { model: "ProjectStatuses", key: "id" },
        allowNull: false,
      },
      startDate: DataTypes.DATE,
      endDate: DataTypes.DATE,
    },
    {
      sequelize,
      modelName: "Project",
      tableName: "projects",
    }
  );

  return Project;
};
