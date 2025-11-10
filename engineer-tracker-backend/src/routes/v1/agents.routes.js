const express = require("express");
const router = express.Router();
const agentController = require("../../controllers/agents.controller");
const auth = require("../../middlewares/auth.middleware");

router.get("/", agentController.healthCheck);
router.get("/qr", agentController.generateQr);

router.get("/getAllAgentData", agentController.getAllAgentData);
router.get("/getAiPromptDetails", agentController.getAiPromptDetails);
router.get("/getExecutionData", agentController.getExecutionData);
router.post("/feed-agentruntime", agentController.feedAgentRuntime);
router.get("/refresh/:workflowId/:executionId", agentController.refresh);
router.get("/aws-service-check", agentController.awsCheckInstanceHealth);

module.exports = router;
