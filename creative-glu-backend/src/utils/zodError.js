function handleZodError(res, error) {
  const details =
    error.issues?.map((issue) => {
      const field = issue.path?.join(".") || "field";
      return `${field}: ${issue.message}`;
    }) || [];

  return res.status(400).json({
    error: "Validation failed",
    details,
  });
}

module.exports = { handleZodError };
