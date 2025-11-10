const axios = require("axios");
const QRCode = require("qrcode");

const baseId = process.env.BASEID;
const AIRTABLE_API_KEY = process.env.TOKEN;
const CHAT_GPT_KEY = process.env.CHAT_GPT_KEY;
const N8N_AUTH_KEY = process.env.N8N_AUTH_KEY;
const AwsAgentWebHookUrl = process.env.AWS_AGENT_WEBHOOK_URL;

const AIRTABLE_URLS = {
  AGENTS: `https://api.airtable.com/v0/${baseId}/Table 1`,
  PROMPTS: `https://api.airtable.com/v0/${baseId}/Prompts`,
  EXECUTIONS: `https://api.airtable.com/v0/${baseId}/Executions`,
};

// ✅ Helper function for Axios error logging
const handleAxiosError = (error, context) => {
  console.error(`❌ ${context} failed:`);
  if (error.response) {
    console.error("Status:", error.response.status);
    console.error("Data:", error.response.data);
  } else if (error.request) {
    console.error("No response received:", error.request);
  } else {
    console.error("Error:", error.message);
  }
};

// ✅ Fetch Airtable data safely
exports.fetchAirtableData = async (type) => {
  try {
    const url = AIRTABLE_URLS[type];
    if (!url) throw new Error(`Invalid Airtable type: ${type}`);

    const response = await axios.get(url, {
      headers: {
        Authorization: `Bearer ${AIRTABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      timeout: 10000, // 10s timeout
    });

    return response.data;
  } catch (error) {
    handleAxiosError(error, `fetchAirtableData(${type})`);
    throw new Error("Failed to fetch Airtable data");
  }
};

// ✅ Update Agent Runtime safely
exports.updateAgentRuntime = async ({ agentRunTime, recordId }) => {
  try {
    if (!agentRunTime || !recordId)
      throw new Error("Missing agentRunTime or recordId");

    const url = `${AIRTABLE_URLS.AGENTS}/${recordId}`;
    const response = await axios.patch(
      url,
      { fields: { "Effective Intelligence": JSON.stringify(agentRunTime) } },
      {
        headers: {
          Authorization: `Bearer ${AIRTABLE_API_KEY}`,
          "Content-Type": "application/json",
        },
        timeout: 10000,
      }
    );

    return { success: true, data: response.data };
  } catch (error) {
    handleAxiosError(error, "updateAgentRuntime");
    throw new Error("Failed to update Airtable record");
  }
};

// ✅ Refresh Executions safely
exports.refreshExecutions = async (
  workflowId,
  executionId,
  isChatTriggered
) => {
  try {
    if (!workflowId) throw new Error("Workflow ID missing");

    const parsedChatTriggered = isChatTriggered
      ? JSON.parse(isChatTriggered)
      : false;

    const executionLimit = parsedChatTriggered ? "1" : "3";
    const firstApiUrl = `https://gluagents.xyz/api/v1/executions?workflowId=${workflowId}&limit=${executionLimit}`;

    const firstResponse = await axios.get(firstApiUrl, {
      headers: { "X-N8N-API-KEY": N8N_AUTH_KEY },
      timeout: 15000,
    });

    const executionList = firstResponse.data?.data || [];
    if (!executionList.length)
      return { message: "No executions found for given workflow ID" };

    const latestExecution = executionList.reduce((latest, current) =>
      new Date(current.stoppedAt) > new Date(latest.stoppedAt)
        ? current
        : latest
    );

    if (parseInt(latestExecution.id) === parseInt(executionId))
      return { message: "Already up-to-date" };

    for (const execution of executionList) {
      const execId = execution.id;
      if (!execId) continue;

      const detailUrl = `https://gluagents.xyz/api/v1/executions/${execId}?includeData=true`;
      const secondResponse = await axios.get(detailUrl, {
        headers: { "X-N8N-API-KEY": N8N_AUTH_KEY },
        timeout: 20000,
      });

      const execData = secondResponse.data;
      if (execData && parsedChatTriggered)
        return { message: "Single execution processed", data: execData };
    }

    return {
      message: "All executions processed successfully",
      count: executionList.length,
    };
  } catch (error) {
    handleAxiosError(error, "refreshExecutions");
    throw new Error("Error while fetching execution details");
  }
};

// ✅ Telegram QR Generation
exports.generateBotQR = async (workflowId) => {
  try {
    const botMap = {
      lAPIuCmaQTMxdaXp: "logan_cg_bot",
      P52GHv5dPorHBzxZ: "Hanna_Agent_bot",
      EKQmuaB2MsYDcmMa: "SantorioPersonalHealthBot",
      Pj4V8ZpUbZluPXf3: "TheDanChatBot",
      o0r09BiDeStqCAE9: "AI_marketing_NET_Bot",
      "38538K8WY3LLyuOB": "Samy_Sales_bot",
      fHsFWfZCkLyQweew: "CreativegluHelenBot",
      // kCChtEurzPCgPyET:""
    };

    const botName = botMap[workflowId];
    if (!botName) throw new Error("Invalid workflowId");

    const telegramLink = `https://t.me/${botName}`;
    const qr = await QRCode.toDataURL(telegramLink);
    return { qr, link: telegramLink };
  } catch (error) {
    console.error("❌ generateBotQR failed:", error.message);
    throw error;
  }
};

exports.awsCheckServicesHealth = async () => {
  try {
    const url = AwsAgentWebHookUrl;

    const response = await axios.get(url, {
      headers: {
        Accept: "application/json",
      },
      timeout: 10000,
    });

    return { success: true, data: response.data };
  } catch (error) {
    throw new Error("Failed to trigger webhook");
  }
};
