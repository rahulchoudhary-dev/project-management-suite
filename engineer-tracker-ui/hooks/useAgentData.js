import { useState, useEffect } from 'react';
import axios from 'axios';
import Cookies from 'js-cookie';
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

const fetchAgentData = async () => {
  try {
    const token = Cookies.get('token');

    const response = await axios.get(`${API_BASE_URL}api/v1/agents/getAllAgentData`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return await response.data;
  } catch (error) {
    console.error('Failed to fetch agent data:', error);
    return [];
  }
};

const fetchExecutionData = async () => {
  try {
    const token = Cookies.get('token');

    const response = await axios.get(`${API_BASE_URL}api/v1/agents/getExecutionData`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return await response.data;
  } catch (error) {
    console.error('Failed to fetch agent data:', error);
    return [];
  }
};

export const useAgentData = () => {
  const [data, setData] = useState(null);
  const [executionData, setExecutionData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [aiPromptData, setaiPromptData] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);
        const result = await fetchAgentData();
        setData(result);
        const executionRun = await fetchExecutionData();
        const aiPromptData = await fetchPromptData();
        setExecutionData(executionRun);
        setaiPromptData(aiPromptData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  useEffect(() => {}, [executionData]);

  // Utility functions for data processing
  const getMainAgents = () => {
    if (!data) return [];

    const childAgentNames = new Set();

    // Collect all child agent names
    data?.records?.forEach((record) => {
      if (record.fields.Childs) {
        try {
          // Remove outer single quotes and replace inner single quotes with double quotes
          let childAgentsStr = record.fields.Childs;
          if (childAgentsStr.startsWith("'") && childAgentsStr.endsWith("'")) {
            childAgentsStr = childAgentsStr.slice(1, -1);
          }
          childAgentsStr = childAgentsStr.replace(/'/g, '"');
          const childAgents = JSON.parse(childAgentsStr);
          childAgents?.forEach((name) => childAgentNames.add(name));
        } catch (e) {
          console.error('Error parsing child agents:', e);
        }
      }
    });

    // Return agents that are not in the child agents list
    return data.records?.filter((record) => !childAgentNames.has(record.fields['Agent Name']));
  };

  const getChildAgents = (parentAgent) => {
    if (!data || !parentAgent.fields.Childs) return [];

    try {
      // Remove outer single quotes and replace inner single quotes with double quotes
      let childAgentsStr = parentAgent.fields.Childs;
      if (childAgentsStr.startsWith("'") && childAgentsStr.endsWith("'")) {
        childAgentsStr = childAgentsStr.slice(1, -1);
      }
      childAgentsStr = childAgentsStr.replace(/'/g, '"');
      const childAgentNames = JSON.parse(childAgentsStr);
      return data.records.filter((record) => childAgentNames.includes(record.fields['Agent Name']));
    } catch (e) {
      console.error('Error parsing child agents:', e);
      return [];
    }
  };

  const getAgentById = (id) => {
    if (!data) return null;
    return data.records.find((record) => record.id === id);
  };

  const refreshData = async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await fetchAgentData();
      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Modified fetchExecutionData function to update state and return data
  const fetchExecutionDataAndUpdate = async () => {
    try {
      const executionRun = await fetchExecutionData();
      setExecutionData(executionRun);
      return executionRun;
    } catch (error) {
      console.error('Failed to fetch execution data:', error);
      return null;
    }
  };

  const sendToBackendToAirtable = async (agentRunTime, recordId) => {
    try {
      const token = Cookies.get('token');

      const response = await axios.post(
        `${API_BASE_URL}api/v1/agents/feed-agentruntime`,
        {
          recordId,
          agentRunTime,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );

      return response.data;
    } catch (error) {
      console.error('❌ Failed to update Airtable runtime:', error.response?.data || error.message);
      return null;
    }
  };

  const fetchPromptData = async () => {
    try {
      const token = Cookies.get('token');
      const response = await axios.get(`${API_BASE_URL}api/v1/agents/getAiPromptDetails`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return response.data;
    } catch (error) {
      console.error('Failed to fetch prompt data', error);
      return [];
    }
  };

  const awsServiceData = async () => {
    try {
      const token = Cookies.get('token');
      console.log('🚀 Calling AWS Service Check API...');
      const response = await axios.get(`${API_BASE_URL}api/v1/agents/aws-service-check`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      console.log('✅ AWS Service Check Data:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Failed to fetch AWS service data:', error);
      throw error;
    }
  };

  return {
    data,
    executionData,
    loading,
    error,
    mainAgents: getMainAgents(),
    getChildAgents,
    getAgentById,
    refreshData,
    fetchExecutionData: fetchExecutionDataAndUpdate,
    sendToBackendToAirtable,
    aiPromptData,
    awsServiceData,
  };
};
