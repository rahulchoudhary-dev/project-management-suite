"use strict";

const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class TicketComment extends Model {
    static associate(models) {
      TicketComment.belongsTo(models.Ticket, {
        foreignKey: "ticketId",
        as: "ticket",
      });

      TicketComment.belongsTo(models.User, {
        foreignKey: "authorId",
        as: "author",
      });

      TicketComment.belongsTo(TicketComment, {
        foreignKey: "parentId",
        as: "parent",
      });

      TicketComment.hasMany(TicketComment, {
        foreignKey: "parentId",
        as: "replies",
      });
    }
  }

  TicketComment.init(
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
      },
      content: {
        type: DataTypes.TEXT,
        allowNull: false,
        validate: {
          notEmpty: true,
        },
      },
      ticketId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      parentId: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      authorId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      isEdited: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
    },
    {
      sequelize,
      modelName: "TicketComment",
    }
  );

  return TicketComment;
};
