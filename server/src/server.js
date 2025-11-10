require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const path = require("path");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./docs/swagger");
const { checkDatabaseConnection } = require("./db");
const v1Routes = require("./routes/v1");

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());
app.use(helmet());

app.get("/health", (_, res) => {
  res.json({ status: "ok", env: process.env.NODE_ENV || "development" });
});

app.get("/health/db", async (_, res) => {
  const result = await checkDatabaseConnection();
  result.ok
    ? res.json({ status: "ok" })
    : res.status(500).json({ status: "error", error: result.error });
});

app.use("/uploads", express.static(path.resolve("uploads")));
app.use("/api/v1", v1Routes);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

module.exports = app;
