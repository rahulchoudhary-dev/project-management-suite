const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class TicketAttachment extends Model {
    static associate(models) {
      // Each attachment belongs to a single Ticket
      TicketAttachment.belongsTo(models.Ticket, {
        foreignKey: "ticket_id",
        as: "ticket",
        onDelete: "CASCADE",
      });
    }
  }

  TicketAttachment.init(
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      ticket_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "tickets",
          key: "id",
        },
        onDelete: "CASCADE",
      },
      file_name: {
        type: DataTypes.STRING,
        allowNull: false,
        comment: "Original uploaded file name",
      },
      file_url: {
        type: DataTypes.STRING,
        allowNull: false,
        comment: "URL path of the uploaded file",
      },
      file_type: {
        type: DataTypes.STRING,
        allowNull: false,
        comment: "MIME type (e.g. image/png, application/pdf)",
      },
      file_size: {
        type: DataTypes.BIGINT,
        allowNull: true,
        comment: "Size of file in bytes",
      },
      uploaded_by: {
        type: DataTypes.INTEGER,
        allowNull: true,
        comment: "User ID who uploaded the attachment",
      },
      created_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
      updated_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      sequelize,
      modelName: "TicketAttachment",
      tableName: "ticket_attachments",
      timestamps: false,
    }
  );

  return TicketAttachment;
};
