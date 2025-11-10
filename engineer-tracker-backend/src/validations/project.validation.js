const { z } = require("zod");
const { sanitizeInput } = require("../utils/sanitize");

const createProjectSchema = z.object({
  name: z
    .string({
      required_error: "Project name is required",
    })
    .min(3, "Project name must be at least 3 characters long")
    .transform(sanitizeInput),

  description: z
    .string()
    .optional()
    .nullable()
    .transform((val) => sanitizeInput(val || "")),

  statusId: z.number({
    required_error: "statusId is required",
    invalid_type_error: "statusId must be a number",
  }),

  startDate: z
    .string({
      required_error: "startDate is required",
    })
    .refine((val) => !isNaN(Date.parse(val)), {
      message: "startDate must be a valid date",
    }),

  endDate: z
    .string()
    .optional()
    .refine((val) => !val || !isNaN(Date.parse(val)), {
      message: "endDate must be a valid date",
    }),
});

module.exports = { createProjectSchema };
