const sanitizeHtml = require("sanitize-html");

function sanitizeInput(value) {
  if (typeof value === "string") {
    return sanitizeHtml(value.trim(), {
      allowedTags: [], // remove all HTML tags
      allowedAttributes: {},
    });
  }
  return value;
}

function sanitizePayload(payload) {
  if (Array.isArray(payload)) {
    return payload.map(sanitizePayload);
  } else if (payload && typeof payload === "object") {
    return Object.fromEntries(
      Object.entries(payload).map(([k, v]) => [k, sanitizePayload(v)])
    );
  }
  return sanitizeInput(payload);
}

module.exports = { sanitizeInput, sanitizePayload };
