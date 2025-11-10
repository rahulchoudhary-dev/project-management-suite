const express = require("express");
const router = express.Router();
const ticketController = require("../../controllers/ticket.controller");
const auth = require("../../middlewares/auth.middleware");
const upload = require("../../middlewares/upload");
const {
  authorizeProjectMember,
} = require("../../middlewares/authorizeProjectMember");

router.post(
  "/",
  auth,
  upload.array("attachments", 5),
  authorizeProjectMember,
  ticketController.createTicket
);

router.get("/", auth, ticketController.getTickets);

// Public access by ticket key (shareable link)
router.get("/key/:ticket_key", ticketController.getTicketByKey);

router.put(
  "/:id",
  auth,
  upload.array("attachments", 5),
  ticketController.updateTicket
);

router.delete("/:id", auth, ticketController.deleteTicket);

module.exports = router;
