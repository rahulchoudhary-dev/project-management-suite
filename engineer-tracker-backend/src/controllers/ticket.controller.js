const ticketService = require("../services/ticket.service");
const { createTicketSchema } = require("../validations/createTicketSchema");
const { sanitizePayload } = require("../utils/sanitize");
const { handleZodError } = require("../utils/zodError");

async function createTicket(req, res) {
  try {
    const { body, files } = req;
    const authUser = req.user;

    const parsedPayload = createTicketSchema.parse(body);
    const safePayload = sanitizePayload(parsedPayload);
    const result = await ticketService.createTicket({
      ...safePayload,
      createdBy: authUser?.id,
      attachments: files?.map((f) => ({
        fileName: f.originalname,
        filekey: f.key,
        filePath: `/uploads/tickets/${f.originalname}`,
        mimeType: f.mimetype,
        fileUrl: f?.location,
        size: f.size,
      })),
    });

    return res.status(201).json(result);
  } catch (err) {
    if (err.name === "ZodError") return handleZodError(res, err);

    console.error("Error creating ticket:", err);
    return res.status(400).json({ error: err.message });
  }
}

async function getTickets(req, res) {
  try {
    const {
      page,
      limit,
      userId,
      projectId,
      status,
      priority,
      type,
      q,
      milestoneId,
    } = req.query;
    const tickets = await ticketService.getTickets({
      page,
      limit,
      userId: userId ? Number(userId) : undefined,
      projectId: projectId ? Number(projectId) : undefined,
      status,
      priority,
      type,
      q,
      milestoneId,
    });
    res.json(tickets);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

async function getTicketByKey(req, res) {
  try {
    const { ticket_key } = req.params;
    if (!ticket_key)
      return res.status(400).json({ error: "ticket_key required" });
    const ticket = await ticketService.getTicketByKey(ticket_key);
    if (!ticket) return res.status(404).json({ error: "Ticket not found" });
    return res.json({ success: true, data: ticket });
  } catch (err) {
    console.error("getTicketByKey error", err);
    return res.status(400).json({ error: err.message });
  }
}

async function updateTicket(req, res) {
  try {
    const ticketId = req.params.id;
    const { body, files } = req;

    if (req.body.id && req.body.id !== ticketId) {
      return res.status(400).json({ error: "Ticket ID cannot be updated." });
    }
    const updated = await ticketService.updateTicket({
      ticketId,
      body,
      attachments: files?.map((f) => ({
        fileName: f.originalname, // original uploaded file name
        filekey: f.key,
        filePath: `/uploads/tickets/${f.originalname}`,
        mimeType: f.mimetype,
        fileUrl: f?.location, // available only if S3_PUBLIC=true
        size: f.size,
      })),
    });
    res.json({ data: updated });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

async function deleteTicket(req, res) {
  const { id } = req.params;
  if (!id) return res.status(400).json({ error: "Ticket Id Required" });
  await ticketService.deleteTicket(id);
  return res.status(200).json({ message: "Ticket deleted successfully" });
}

module.exports = {
  createTicket,
  getTickets,
  getTicketByKey,
  updateTicket,
  deleteTicket,
};
