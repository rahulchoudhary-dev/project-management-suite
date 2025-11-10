const {
  Project,
  User,
  Ticket,
  Sequelize,
  TicketAttachment,
  sequelize,
  Milestone,
} = require("../../models");
const { Op } = Sequelize;

async function createTicket(ticketData) {
  const t = await sequelize.transaction();
  try {
    const { attachments, ...ticketFields } = ticketData;
    const ticket = await Ticket.create(ticketFields, { transaction: t });
    if (attachments && attachments.length > 0) {
      const attachmentsData = attachments.map((file) => ({
        ticket_id: ticket.id,
        file_name: file?.fileName,
        file_url: file?.fileUrl,
        file_type: file?.mimeType,
        file_size: file?.size,
        uploaded_by: ticket?.createdBy,
      }));

      await TicketAttachment.bulkCreate(attachmentsData, { transaction: t });
    }

    await t.commit();

    return {
      status: true,
      message: "Ticket Created Successfully",
    };
  } catch (error) {
    await t.rollback();
    throw new Error(`Ticket creation failed: ${error.message}`);
  }
}

async function getTickets({
  page,
  limit,
  userId,
  projectId,
  status,
  priority,
  type,
  q,
  milestoneId,
}) {
  const where = {};
  const offset = (Number(page) - 1) * Number(limit);

  // User filter: tickets created by or assigned to user
  if (userId) {
    where[Op.or] = [{ createdBy: userId }, { assignee_id: userId }];
  }
  // Project filter
  if (projectId) {
    where.project_id = projectId;
  }
  if (milestoneId) {
    where.milestone_id = milestoneId;
  }
  // Status filter
  if (status) {
    where.status = status;
  }
  // Priority filter
  if (priority) {
    where.priority = priority;
  }
  // Type filter
  if (type) {
    where.type = type;
  }
  if (q && q.trim() !== "") {
    const searchValue = `%${q.trim()}%`;

    where[Op.and] = [
      ...(where[Op.and] || []),
      {
        [Op.or]: [{ title: { [Op.iLike]: searchValue } }],
      },
    ];
  }

  const { count, rows } = await Ticket.findAndCountAll({
    where,
    order: [["created_at", "DESC"]],
    include: [
      { model: User, as: "creator" },
      { model: User, as: "assignee" },
      { model: Project },
      { model: TicketAttachment, as: "attachments" },
      {
        model: Milestone,
        as: "milestone",
        attributes: [
          "id",
          "milestone_key",
          "title",
          "status",
          "priority",
          "dueDate",
        ],
      },
    ],

    offset,
    limit: Number(limit),
  });
  return {
    success: true,
    message: "Tickets fetched successfully",
    data: {
      tickets: rows,
      pagination: {
        total: count,
        totalPages: Math.ceil(count / limit),
        page: Number(page),
        limit: Number(limit),
      },
    },
  };
}

async function updateTicket(ticketData) {
  const t = await sequelize.transaction();
  const { ticketId, body, attachments } = ticketData;
  // Remove id from updateData if present
  if (body.id) delete body.id;
  const ticket = await Ticket.findByPk(ticketId);
  if (!ticket) throw new Error("Ticket not found");
  await ticket.update(body, { transaction: t });

  if (attachments && attachments.length > 0) {
    const attachmentsData = attachments.map((file) => ({
      ticket_id: ticket.id,
      file_name: file?.fileName,
      file_url: file?.fileUrl,
      file_type: file?.mimeType,
      file_size: file?.size,
      uploaded_by: ticket?.createdBy,
    }));

    await TicketAttachment.bulkCreate(attachmentsData, { transaction: t });
  }

  await t.commit();

  return ticket;
}

async function deleteTicket(id) {
  const ticket = await Ticket.findByPk(id);
  if (!ticket) throw new Error("Ticket not found");

  await ticket.destroy();
  return { success: true };
}

module.exports = {
  createTicket,
  getTickets,
  updateTicket,
  deleteTicket,
};

async function getTicketByKey(ticketKey) {
  const ticket = await Ticket.findOne({
    where: { ticket_key: ticketKey },
    include: [
      { model: User, as: "creator" },
      { model: User, as: "assignee" },
      { model: Project },
      { model: TicketAttachment, as: "attachments" },
      {
        model: Milestone,
        as: "milestone",
        attributes: [
          "id",
          "milestone_key",
          "title",
          "status",
          "priority",
          "dueDate",
        ],
      },
    ],
  });
  return ticket;
}

module.exports.getTicketByKey = getTicketByKey;
