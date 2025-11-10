"use strict";

const express = require("express");
const router = express.Router();
const ticketCommentController = require("../../controllers/ticketComment.controller");
const auth = require("../../middlewares/auth.middleware");

router.get(
  "/tickets/:ticketId/comments",
  auth,
  ticketCommentController.getTicketComments
);

router.post(
  "/tickets/:ticketId/comments",
  auth,
  ticketCommentController.createComment
);

router.put("/comments/:id", auth, ticketCommentController.updateComment);

router.delete(
  "/tickets-comments/:id",
  auth,
  ticketCommentController.deleteComment
);

module.exports = router;
