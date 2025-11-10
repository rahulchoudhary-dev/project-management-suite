function authorizeUserSelfOrAdmin(req, res, next) {
  const authUser = req.user;
  const targetUserId = Number(req.params.id);

  const isSelf = authUser.id === targetUserId;
  const isAdmin = authUser.role === "Super Admin";

  if (!isSelf && !isAdmin) {
    return res
      .status(403)
      .json({ error: "You are not authorized to perform this action" });
  }

  next();
}

module.exports = authorizeUserSelfOrAdmin;
