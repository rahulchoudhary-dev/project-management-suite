"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class DailyFeed extends Model {
    static associate(models) {
      // Define associations here if needed
    }
  }
  DailyFeed.init(
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      title: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      category: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      summary: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      key_points: {
        type: DataTypes.JSON,
        allowNull: true,
      },
      source: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      publishedAt: {
        type: DataTypes.DATE,
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: "DailyFeed",
      tableName: "daily_feeds",
      timestamps: true,
    }
  );
  return DailyFeed;
};
