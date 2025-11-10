const { User, Role } = require("../../models");
const { Op } = require("sequelize");
const { sendInvite } = require("../utils/inviteNewUser.js");

async function listUsers(queryParams) {
  const { page = 1, limit = 10, q = "", role } = queryParams;

  if (Number(limit) > 100)
    throw new Error("Limit cannot exceed 100 records per request");

  const where = {};

  const searchQuery = q.trim();
  if (searchQuery) where.name = { [Op.iLike]: `%${searchQuery}%` };
  if (role) where.roleId = Number(role);

  const offset = (Number(page) - 1) * Number(limit);

  const { count, rows } = await User.findAndCountAll({
    where,
    order: [["id", "DESC"]],
    include: [{ model: Role, as: "role", attributes: ["id", "name", "slug"] }],
    offset,
    limit,
  });

  return {
    success: true,
    message: "fetched users",
    data: {
      users: rows,
      pagination: {
        total: count,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(count / limit),
      },
    },
  };
}

async function createUser(payload) {
  const { password } = payload;
  const user = await User.create(payload);
  await sendInvite({ ...user, password });
  return user;
}

async function deleteUserById(id) {
  const user = await User.findByPk(id);
  if (!user) throw new Error("User not found");
  return await user.destroy();
}

async function updateUserById(id, payload) {
  const { id: _id, password: _password, ...updateFields } = payload;
  const user = await User.findByPk(id);
  if (!user) throw new Error("User not found");
  await user.update(updateFields);
  return {
    success: true,
    message: "User updated successfully",
    data: user,
  };
}

module.exports = {
  listUsers,
  createUser,
  deleteUserById,
  updateUserById,
};
