const { z } = require("zod");

const createTicketSchema = z.object({
  title: z
    .string({ required_error: "Title is required" })
    .min(1, "Title cannot be empty")
    .max(255, "Title must be less than 255 characters"),

  description: z
    .string({ required_error: "Description is required" })
    .min(1, "Description cannot be empty"),

  type: z
    .string({ required_error: "Type is required" })
    .refine(
      (val) =>
        ["task", "bug", "feature", "story", "epic"].includes(val.toLowerCase()),
      "Type must be one of: task, bug, feature"
    ),

  priority: z
    .string({ required_error: "Priority is required" })
    .refine(
      (val) =>
        ["low", "medium", "high", "urgent", "blocker"].includes(
          val.toLowerCase()
        ),
      "Priority must be one of: low, medium, high"
    ),

  status: z
    .string({ required_error: "Status is required" })
    .refine(
      (val) =>
        [
          "open",
          "in_progress",
          "closed",
          "done",
          "in_review",
          "closed",
        ].includes(val.toLowerCase()),
      "Status must be one of: open, in_progress, closed"
    ),

  milestone_id: z.string().optional(),
  sprint_id: z.string().optional(),

  assignee_id: z.string({ required_error: "Assignee ID is required" }),

  project_id: z.string({ required_error: "Project ID is required" }),

  due_date: z
    .string()
    .optional()
    .refine(
      (val) => !val || !isNaN(Date.parse(val)),
      "Due date must be a valid date string (YYYY-MM-DD)"
    ),
});

module.exports = { createTicketSchema };
