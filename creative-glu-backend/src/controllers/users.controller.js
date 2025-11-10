const usersService = require("../services/users.service");
const { sanitizePayload } = require("../utils/sanitize");
const { handleZodError } = require("../utils/zodError");
const { updateUserSchema } = require("../validations/updateUserSchema");
const { createUserSchema } = require("../validations/user.validation");

async function getUsers(req, res) {
  try {
    const queryParams = req.query;
    const result = await usersService.listUsers(queryParams);
    return res.json(result);
  } catch (error) {
    return res
      .status(500)
      .json({ error: error.message || "Failed to fetch users" });
  }
}

async function createUser(req, res) {
  try {
    const { body } = req;
    const parsedPayload = createUserSchema.parse(body);
    const safePayload = sanitizePayload(parsedPayload);

    const newUser = await usersService.createUser(safePayload);
    return res.status(201).json({ data: newUser });
  } catch (error) {
    if (error.name === "ZodError") return handleZodError(res, error);

    if (error.name === "SequelizeUniqueConstraintError") {
      return res.status(409).json({ error: "Email already exists" });
    }
    return res
      .status(400)
      .json({ error: error.message || "Failed to create user" });
  }
}

async function deleteUser(req, res) {
  try {
    const { id } = req.params;
    if (isNaN(id)) {
      return res.status(400).json({ error: "Invalid ID format" });
    }
    await usersService.deleteUserById(id);
    return res.json({ message: "User deleted successfully" });
  } catch (error) {
    return res
      .status(404)
      .json({ error: error.message || "Failed to delete user" });
  }
}

async function updateUser(req, res) {
  try {
    const { id } = req.params;
    if (isNaN(id)) {
      return res.status(400).json({ error: "Invalid ID format" });
    }
    const { body } = req;
    const parsedPayload = updateUserSchema.parse(body);
    const safePayload = sanitizePayload(parsedPayload);

    const result = await usersService.updateUserById(id, safePayload);
    return res.status(200).json(result);
  } catch (error) {
    if (error.name === "ZodError") return handleZodError(res, error);

    if (error.name === "SequelizeUniqueConstraintError") {
      return res.status(409).json({ error: "Email already exists" });
    }

    return res
      .status(400)
      .json({ error: error.message || "Failed to update user" });
  }
}

module.exports = {
  getUsers,
  createUser,
  deleteUser,
  updateUser,
};
