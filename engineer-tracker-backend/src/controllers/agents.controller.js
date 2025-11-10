const agentService = require("../services/agents.service");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const QRCode = require("qrcode");

const JWT_SECRET = process.env.JWT_SECRET;

exports.healthCheck = (req, res) => {
  console.log("server up and running");
  res.status(200).json({ message: "Connected to server" });
};

exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;
    const hashedPassword = bcrypt.hashSync(process.env.AUTH_PASSWORD, 10);

    if (
      username === process.env.AUTH_USERNAME &&
      bcrypt.compareSync(password, hashedPassword)
    ) {
      const token = jwt.sign({ username }, JWT_SECRET, { expiresIn: "7d" });
      return res.status(200).json({ token });
    } else {
      return res.status(401).json({ message: "Invalid credentials" });
    }
  } catch (error) {
    res.status(500).json({ message: "Login failed", error: error.message });
  }
};

exports.getAllAgentData = async (req, res) => {
  try {
    const data = await agentService.fetchAirtableData("AGENTS");
    res.json(data);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Failed to fetch agent data" });
  }
};

exports.getAiPromptDetails = async (req, res) => {
  try {
    const data = await agentService.fetchAirtableData("PROMPTS");
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch AI prompts" });
  }
};

exports.getExecutionData = async (req, res) => {
  try {
    const data = await agentService.fetchAirtableData("EXECUTIONS");
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch execution data" });
  }
};

exports.feedAgentRuntime = async (req, res) => {
  try {
    const result = await agentService.updateAgentRuntime(req.body);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: "Failed to update Airtable record" });
  }
};

exports.refresh = async (req, res) => {
  try {
    const { workflowId, executionId } = req.params;
    const { isChatTriggered } = req.query;

    const result = await agentService.refreshExecutions(
      workflowId,
      executionId,
      isChatTriggered
    );
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching execution details",
      error: error.message,
    });
  }
};

exports.generateQr = async (req, res) => {
  try {
    const { agent } = req.query;
    const { qr, link } = await agentService.generateBotQR(agent);
    res.json({ qr, link });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.awsCheckInstanceHealth = async (req, res) => {
  try {
    const { success, data } = await agentService.awsCheckServicesHealth();
    res.json({
      success,
      message: "EC-2 Service Health Check triggered successfully.",
      data,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
