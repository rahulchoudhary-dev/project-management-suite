"use strict";

const models = require("../../models");
const { TicketComment, User } = models;
const buildCommentTree = require("../utils/buildCommentTree");
class TicketCommentService {
  async getTicketComments(ticketId) {
    try {
      const comments = await TicketComment.findAll({
        where: { ticketId },
        include: [
          {
            model: User,
            as: "author",
            attributes: ["id", "name", "email"],
          },
        ],
        order: [["createdAt", "ASC"]],
      });

      return buildCommentTree(comments);
    } catch (error) {
      throw new Error("Failed to fetch comments: " + error.message);
    }
  }

  async createComment(data) {
    try {
      const { content, ticketId, parentId, authorId } = data;
      const comment = await TicketComment.create({
        content,
        ticketId,
        parentId,
        authorId,
      });

      return comment;
    } catch (error) {
      throw new Error("Failed to create comment: " + error.message);
    }
  }

  async updateComment(id, content, userId) {
    try {
      const comment = await TicketComment.findByPk(id);
      if (!comment) {
        throw new Error("Comment not found");
      }

      // Check if the user is the author of the comment
      if (comment.authorId !== userId) {
        throw new Error("Not authorized to update this comment");
      }

      await comment.update({
        content,
        isEdited: true,
      });

      return comment;
    } catch (error) {
      throw new Error("Failed to update comment: " + error.message);
    }
  }

  async deleteComment(id, userId) {
    try {
      const comment = await TicketComment.findByPk(id, {
        include: [
          {
            model: TicketComment,
            as: "replies",
          },
        ],
      });

      if (!comment) {
        throw new Error("Comment not found");
      }

      // ✅ Check permission
      if (comment.authorId !== userId) {
        throw new Error("Not authorized to delete this comment");
      }

      // ✅ Function to recursively delete all children
      const deleteNestedReplies = async (commentId) => {
        const replies = await TicketComment.findAll({
          where: { parentId: commentId },
        });

        for (const reply of replies) {
          await deleteNestedReplies(reply.id);
          await reply.destroy();
        }
      };

      // ✅ Delete all replies first
      await deleteNestedReplies(comment.id);

      // ✅ Delete parent
      await comment.destroy();

      return true;
    } catch (error) {
      throw new Error("Failed to delete comment: " + error.message);
    }
  }

  // Additional helper methods
  async findById(id) {
    try {
      return await TicketComment.findByPk(id, {
        include: [
          {
            model: User,
            as: "author",
            attributes: ["id", "name", "email", "avatar"],
          },
        ],
      });
    } catch (error) {
      throw new Error("Failed to find comment: " + error.message);
    }
  }

  async getReplies(commentId) {
    try {
      return await TicketComment.findAll({
        where: { parentId: commentId },
        include: [
          {
            model: User,
            as: "author",
            attributes: ["id", "name", "email", "avatar"],
          },
        ],
        order: [["createdAt", "ASC"]],
      });
    } catch (error) {
      throw new Error("Failed to fetch replies: " + error.message);
    }
  }
}

module.exports = new TicketCommentService();
