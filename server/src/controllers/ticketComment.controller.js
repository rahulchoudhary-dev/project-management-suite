"use strict";

const ticketCommentService = require("../services/ticketComment.service");

class TicketCommentController {
  // Get all comments for a ticket
  async getTicketComments(req, res) {
    try {
      const { ticketId } = req.params;
      const comments = await ticketCommentService.getTicketComments(ticketId);
      res.json({ success: true, data: comments });
    } catch (error) {
      console.error("Error fetching comments:", error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  // Create a new comment
  async createComment(req, res) {
    try {
      const { ticketId } = req.params;
      const { content, parentId } = req.body;
      const authorId = req.user.id;

      const comment = await ticketCommentService.createComment({
        content,
        ticketId,
        parentId,
        authorId,
      });

      res.json({ success: true, data: comment });
    } catch (error) {
      console.error("Error creating comment:", error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  // Update a comment
  async updateComment(req, res) {
    try {
      const { id } = req.params;
      const { content } = req.body;
      const userId = req.user.id;

      const comment = await ticketCommentService.updateComment(
        id,
        content,
        userId
      );
      res.json({ success: true, data: comment });
    } catch (error) {
      console.error("Error updating comment:", error);
      if (error.message.includes("Not authorized")) {
        res.status(403).json({ success: false, error: error.message });
      } else if (error.message.includes("not found")) {
        res.status(404).json({ success: false, error: error.message });
      } else {
        res.status(500).json({ success: false, error: error.message });
      }
    }
  }

  // Delete a comment
  async deleteComment(req, res) {
    try {
      const { id } = req.params;

      const userId = req.user.id;

      await ticketCommentService.deleteComment(id, userId);

      res.json({ success: true, message: "Comment deleted successfully" });
    } catch (error) {
      console.error("Error deleting comment:", error);

      if (error.message.includes("Not authorized")) {
        res.status(403).json({ success: false, error: error.message });
      } else if (error.message.includes("not found")) {
        res.status(404).json({ success: false, error: error.message });
      } else {
        res.status(500).json({ success: false, error: error.message });
      }
    }
  }
}

module.exports = new TicketCommentController();
