function authorizeRole(...allowedRoles) {
  return (req, res, next) => {
    const user = req.user;

    if (!user || !allowedRoles.includes(user.role)) {
      return res.status(403).json({
        error: "You are not authorized to perform this action",
      });
    }

    next();
  };
}

module.exports = authorizeRole;
