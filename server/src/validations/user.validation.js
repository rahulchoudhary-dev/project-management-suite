const { z } = require("zod");

const createUserSchema = z.object({
  name: z
    .string({
      required_error: "Name is required",
    })
    .min(2, "Name must be at least 2 characters long"),

  email: z
    .string({
      required_error: "Email is required",
    })
    .email("Invalid email format"),

  password: z
    .string({
      required_error: "Password is required",
    })
    .min(6, "Password must be at least 6 characters"),

  roleId: z
    .number({ invalid_type_error: "Role ID must be a number" })
    .refine((val) => [1, 3, 5].includes(val), {
      message: "Invalid role",
    }),
  status: z.enum(["active", "inactive"], {
    required_error: "Status is required",
    invalid_type_error: "Status must be one of: active, inactive",
  }),
});

module.exports = { createUserSchema };
