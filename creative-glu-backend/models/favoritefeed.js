"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class FavoriteFeed extends Model {
    static associate(models) {
      FavoriteFeed.belongsTo(models.User, {
        foreignKey: "userId",
        onDelete: "CASCADE",
      });

      FavoriteFeed.belongsTo(models.DailyFeed, {
        foreignKey: "feedId",
        onDelete: "CASCADE",
      });
    }
  }

  FavoriteFeed.init(
    {
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      feedId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: "FavoriteFeed",
      tableName: "favorite_feeds",
      timestamps: true,
      indexes: [
        {
          unique: true,
          fields: ["userId", "feedId"],
        },
      ],
    }
  );

  return FavoriteFeed;
};
