const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Ticket extends Model {
    static associate(models) {
      Ticket.belongsTo(models.User, { as: "creator", foreignKey: "createdBy" });
      Ticket.belongsTo(models.User, {
        as: "assignee",
        foreignKey: "assignee_id",
      });
      Ticket.belongsTo(models.Project, { foreignKey: "project_id" });
      Ticket.hasMany(models.TicketAttachment, {
        foreignKey: "ticket_id",
        as: "attachments",
        onDelete: "CASCADE",
      });
      Ticket.belongsTo(models.Milestone, {
        foreignKey: "milestone_id",
        as: "milestone",
      });
    }
  }

  Ticket.init(
    {
      title: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      description: DataTypes.TEXT,
      type: {
        type: DataTypes.ENUM("bug", "task", "feature", "story", "epic"),
        defaultValue: "task",
      },
      priority: {
        type: DataTypes.ENUM("low", "medium", "high", "urgent", "blocker"),
        defaultValue: "medium",
      },
      status: {
        type: DataTypes.ENUM(
          "open",
          "in_progress",
          "in_review",
          "done",
          "closed",
          "reopened"
        ),
        defaultValue: "open",
      },
      createdBy: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      milestone_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: "milestones",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "SET NULL",
      },
      ticket_key: {
        type: DataTypes.STRING(50),
        unique: true,
      },
      assignee_id: DataTypes.INTEGER,
      project_id: DataTypes.INTEGER,
      sprint_id: DataTypes.INTEGER,
      due_date: DataTypes.DATEONLY,
      created_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
      updated_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      sequelize,
      modelName: "Ticket",
      tableName: "tickets",
      timestamps: false,
      hooks: {
        async beforeCreate(ticket) {
          const Project = sequelize.models.Project;
          const Ticket = sequelize.models.Ticket;

          // Get project name
          const project = await Project.findByPk(ticket.project_id);
          const projectKey =
            project?.name?.toUpperCase().replace(/\s+/g, "") || "PROJ";
          const typeKey = ticket.type?.toUpperCase() || "TASK";

          let newNumber;
          let ticketKey;
          let attempt = 0;

          while (true) {
            // Get last ticket for this project+type
            const lastTicket = await Ticket.findOne({
              where: { project_id: ticket.project_id, type: ticket.type },
              order: [["created_at", "DESC"]],
            });

            const lastNumber = lastTicket?.ticket_key
              ? parseInt(lastTicket.ticket_key.split("-").pop(), 10)
              : 0;

            // Increment last number + attempts to avoid collision
            newNumber = String(lastNumber + 1 + attempt).padStart(3, "0");
            ticketKey = `${projectKey}-${typeKey}-${newNumber}`;

            // Check if this ticketKey already exists
            const exists = await Ticket.findOne({
              where: { ticket_key: ticketKey },
            });

            if (!exists) break; // unique key found

            attempt++; // try next number
          }

          ticket.ticket_key = ticketKey;
          console.log("Generated Ticket Key:", ticket.ticket_key);
        },
      },
    }
  );

  return Ticket;
};
