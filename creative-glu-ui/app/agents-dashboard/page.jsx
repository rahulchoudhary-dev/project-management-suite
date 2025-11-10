'use client';

import { useState, useEffect } from 'react';
import { useAgentData } from '@/hooks/useAgentData.js';
import agentImage from '../../Assests/ai_agent.webp';
import Loader from './loading.jsx';
import { N8NBot } from './_components/n8n-bot.jsx';
import Cookies from 'js-cookie';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import styles from './Screen.module.css';
import workflowLinkIcon from '../../Assests/fork.svg';
import articleSvgIcon from '../../Assests/article.svg';
import totalExecutionImage from '../../Assests/zap.svg';
import codePenImage from '../../Assests/codepen.svg';
import trendingDown from '../../Assests/trending-down.svg';
import Header from './_components/Header/index.jsx';
import SidebarComponent from './_components/Sidebar/index.jsx';
import AgentDeails from './_components/MainContent/AgentDetails/index.jsx';
import ExecutionCards from './_components/MainContent/StatsCards/index.jsx';
import PerformanceAnalytics from './_components/MainContent/PerformaceAnalytics/index.jsx';
import LastExecutionDetails from './_components/MainContent/LastExecutionDetails/index.jsx';
import ConnectedWorkflows from './_components/MainContent/ConnectedWorkflows/index.jsx';
import EiQChart from './_components/MainContent/EIQChart/index.jsx';
import AwsServicesMatrix from './_components/MainContent/AwsServicesMatrix/index.jsx';
import 'react-toastify/dist/ReactToastify.css';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

function Dashboard() {
  const [showbot, setShowBot] = useState(true);

  const [selectedAgent, setSelectedAgent] = useState(null);
  const [selectedAgentId, setSelectedAgentId] = useState(null);
  const [isrefreshingExecution, setIsrefreshingExecution] = useState(false);
  const [singleExecutionalData, setSingleExecutinalData] = useState(null);
  const [agentRuntime, setAgentRunTime] = useState(null);

  const [qrImage, setQRImage] = useState(null);

  const [isModalOpen, setIsModelOpen] = useState(false);
  const [isPromptModalOpen, setIsPromptModalOpen] = useState(false);
  const [dataToShowInModal, setDataToShowInModal] = useState(null);

  const handlePromptOpen = (data) => {
    setIsPromptModalOpen(true);
    setDataToShowInModal(data);
  };

  const {
    loading,
    error,
    mainAgents,
    getChildAgents,
    refreshData,
    executionData,
    fetchExecutionData,
    sendToBackendToAirtable,
    aiPromptData,
    awsServiceData,
  } = useAgentData();

  useEffect(() => {
    if (!loading && !error && mainAgents?.length > 0 && selectedAgent === null) {
      const interval = setInterval(() => {
        if (document.querySelector('.chat-window')) {
          clearInterval(interval);
        }
      }, 100);

      setupChatWindowInjection();
      setSelectedAgent(mainAgents[0]);
      setSelectedAgentId(mainAgents[0].fields['Workflow id']);
    }
  }, [loading, error, mainAgents, selectedAgent, fetchExecutionData]);

  useEffect(() => {
    if (!selectedAgent) return;

    const originalFetch = window.fetch;

    window.fetch = async (...args) => {
      const response = await originalFetch(...args);
      const clonedResponse = response.clone();

      const url = args[0]?.toString() || '';

      if (url.includes('gluagents.xyz/webhook/') && url.endsWith('/chat')) {
        try {
          const data = await clonedResponse.json();

          if (!(Array.isArray(data.data) && data.data.length === 0)) {
            refreshingExecution(null, true);
          }
        } catch (err) {
          console.error('❌ Error parsing response', err);
        }
      }

      return response;
    };

    // Cleanup to restore original fetch when component unmounts or selectedAgent changes
    return () => {
      window.fetch = originalFetch;
    };
  }, [selectedAgent]);

  useEffect(() => {
    const workflowId = selectedAgent?.fields['Workflow id'];
    const clean = (str) => str?.replace(/\s+/g, '').trim();

    const allExecutionsPerWorkflow = executionData?.records?.filter(
      (record) => clean(record?.fields?.WorkflowId) === clean(workflowId)
    );

    const executionTimes = allExecutionsPerWorkflow?.map((item) => {
      const start = new Date(item.fields['Started At']).getTime();
      const stop = new Date(item.fields['Stopped At']).getTime();
      return stop - start; // in milliseconds
    });

    if (executionTimes && executionTimes.length > 0) {
      const avgResponseTime = executionTimes.reduce((a, b) => a + b, 0) / executionTimes.length;
      const maxResponseTime = Math.max(...executionTimes);

      const totalExecutions = selectedAgent?.fields['Total executions'];
      const successfulExecutions = selectedAgent?.fields['Succesful finished number'];
      const tokenValues = allExecutionsPerWorkflow.map(
        (item) => item.fields?.['Tokens Consumed'] || 5000
      );
      const workflowsTriggered = allExecutionsPerWorkflow.map(
        (item) => item.fields?.['Workflows Triggered'] || 0
      );
      let avgTokens = tokenValues.reduce((a, b) => a + b, 0) / tokenValues.length;
      const maxWorkflowTriggered = Math.max(...workflowsTriggered);

      const successRate = totalExecutions > 0 ? successfulExecutions / totalExecutions : 0;

      // Dynamic weight adjustment
      const closeness = avgResponseTime / maxResponseTime; // 0 (fast) to 1 (slow)

      if (avgTokens < 5000) avgTokens = 5000;
      const tokenFinalConsumed = avgTokens * (maxWorkflowTriggered + 1);
      const agentRuntime =
        tokenFinalConsumed + successRate * tokenFinalConsumed - closeness * tokenFinalConsumed;
      const finalAgentRuntime = agentRuntime < 5000 ? 5000 : agentRuntime?.toFixed(0);
      setAgentRunTime(finalAgentRuntime || null);
      if (agentRuntime) sendToBackendToAirtable(finalAgentRuntime, selectedAgent?.id);
    } else {
      setAgentRunTime(null);
    }

    const el = document.getElementById('n8n-chat');
    if (el) {
      setupChatWindowInjection();
      el.style.display = showbot ? 'block' : 'none';
    }
  }, [showbot, selectedAgent, executionData]);

  function setupChatWindowInjection() {
    const interval = setInterval(() => {
      const wrapper = document.querySelector('.chat-window-wrapper.n8n-chat');
      const chatWindow = document.querySelector('.chat-window');

      if (wrapper && chatWindow) {
        clearInterval(interval);

        wrapper.addEventListener('click', () => {
          if (!document.querySelector('.custom-injected-div')) {
            const newDiv = document.createElement('div');
            newDiv.className = 'custom-injected-div';
            newDiv.style.background = '#1e1e1e';
            newDiv.style.color = '#ffffff';
            newDiv.style.padding = '12px';
            newDiv.style.borderRadius = '8px';
            // newDiv.style.marginTop = "12px";
            newDiv.style.fontFamily = 'monospace';
            newDiv.style.whiteSpace = 'pre-wrap'; // preserves formatting
            newDiv.style.maxHeight = '100%'; // preserves formatting
            newDiv.style.overflowY = 'auto';

            const pre = document.createElement('pre');
            const code = document.createElement('code');
            code.className = 'json-code';

            // Append structure
            pre.appendChild(code);
            newDiv.appendChild(pre);
            chatWindow.appendChild(newDiv);
          }
        });
      }
    }, 100);
  }

  const handleSelection = (agent) => {
    setSelectedAgent(agent);
    setSelectedAgentId(agent.fields['Workflow id']);
  };

  const generatePieChartData = (agent) => {
    const successPercentage = agent.fields['Success percentage'] || 0;
    const failurePercentage = agent.fields['Failure percentage'] || 0;

    return [
      { name: 'Success', value: successPercentage, fill: '#33a58a' },
      { name: 'Failure', value: failurePercentage, fill: '#751919' },
    ];
  };

  const generateLineChartData = (agent) => {
    const executionTimes = agent.fields['Total executions'] || 0;
    const total_success = agent.fields['Succesful finished number'] || 0;
    const total_fail = agent.fields['Unsuccesful finished number'] || 0;

    const trendData = {
      executionTimes: executionTimes,
      successTimes: total_success,
      failureTimes: total_fail,
    };
    return trendData;
  };

  const chartConfig = {
    success: { label: 'Success', color: '#22c55e' },
    failure: { label: 'Failure', color: '#ef4444' },
    executions: { label: 'Executions', color: '#6666a2' },
  };
  const refreshingExecution = async (exeData, isChatTriggerd) => {
    try {
      const workflowId = selectedAgent?.fields['Workflow id'];

      const clean = (str) => str?.replace(/\s+/g, '').trim();

      const filteredExecutions = exeData?.records?.filter(
        (record) => clean(record?.fields?.WorkflowId) === clean(workflowId)
      );

      // Check if there's at least one matching execution
      let currentExecutionId = null;

      if (filteredExecutions && filteredExecutions.length > 0) {
        const latestExecution = filteredExecutions.reduce((latest, current) => {
          return new Date(current.fields['Execution Time']) >
            new Date(latest.fields['Execution Time'])
            ? current
            : latest;
        });

        currentExecutionId = latestExecution.fields['Execution Id'];
      }

      const token = Cookies.get('token');
      if (!isChatTriggerd) setIsrefreshingExecution(true);

      const response = await axios.get(
        `${API_BASE_URL}/api/v1/agents/refresh/${workflowId}/${currentExecutionId}?isChatTriggered=${isChatTriggerd}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const executionalData = await response.data;
      if (!isChatTriggerd) {
        await fetchExecutionData();
        setIsrefreshingExecution(false);
        toast('Execution details Updated Successfully', { theme: 'dark' });
      } else {
        feedContentToExistingLogger(executionalData);
      }
    } catch (error) {
      // console.error("Failed to fetch agent data:", error);
      setIsrefreshingExecution(false);
      toast.error('Failed to get execution details', { theme: 'dark' });
    }
  };

  const feedContentToExistingLogger = (data) => {
    const loggerDiv = document.querySelector('.json-code');
    loggerDiv.textContent = '';
    loggerDiv.textContent =
      data && JSON.stringify(data?.lastSingleExecutionData?.data?.resultData.runData, null, 2);
    loggerDiv.style.color = 'white'; // Sets the text color to white
  };

  const getQRCode = async (selectedAgent) => {
    try {
      const workflowId = selectedAgent?.fields['Workflow id'];
      const response = await axios.get(`${API_BASE_URL}/api/v1/agents/qr?agent=${workflowId}`);
      const { qr, link } = response.data;

      setIsModelOpen(true);
      setQRImage({ qr: qr, link: link });
      return { qr, link };
    } catch (error) {
      console.error('❌ Error fetching QR code:', error);
      return null;
    }
  };
  const handleCloseModal = () => {
    setIsModelOpen(false);
  };

  const handlePromptCloseModal = () => {
    setIsPromptModalOpen(false);
  };

  const [descriptionState, setDescriptionState] = useState(false);
  const descriptionToggle = () => {
    setDescriptionState(!descriptionState);
  };

  const [isSidebarOpen, setIsSideBarOpen] = useState(true);

  const handleSidebarToggle = () => {
    setIsSideBarOpen(!isSidebarOpen);
  };
  const pathName = usePathname();

  return (
    <>
      <div className="flex h-screen bg-background dashboard-container">
        <Header
          agentImage={selectedAgent?.fields['Image link']}
          handleSidebarToggle={handleSidebarToggle}
        />
        {pathName === '/agents-dashboard' && (
          <N8NBot workflowName={selectedAgent?.fields['Agent Name']} />
        )}

        <SidebarComponent
          isSidebarOpen={isSidebarOpen}
          error={error}
          loading={loading}
          handleSelection={handleSelection}
          mainAgents={mainAgents}
          selectedAgent={selectedAgent}
        />

        {/* Main content section starts here  */}
        <div className="flex-1 overflow-hidden main-content margin-top-header">
          {!loading && selectedAgent ? (
            <div className="h-full p-6 overflow-y-auto ">
              <div className="mx-auto space-y-6">
                <AgentDeails
                  descriptionToggle={descriptionToggle}
                  selectedAgent={selectedAgent}
                  handlePromptOpen={handlePromptOpen}
                  getQRCode={getQRCode}
                  isModalOpen={isModalOpen}
                  isPromptModalOpen={isPromptModalOpen}
                  handlePromptCloseModal={handlePromptCloseModal}
                  aiPromptData={aiPromptData}
                  dataToShowInModal={dataToShowInModal}
                  handleCloseModal={handleCloseModal}
                  qrImage={qrImage}
                  descriptionState={descriptionState}
                  workflowLinkIcon={workflowLinkIcon}
                  articleSvgIcon={articleSvgIcon}
                  agentRuntime={agentRuntime}
                />

                <ExecutionCards
                  selectedAgent={selectedAgent}
                  totalExecutionImage={totalExecutionImage}
                  codePenImage={codePenImage}
                  trendingDown={trendingDown}
                />

                <div className="space-y-4 animate-fade-smooth" style={{ animationDelay: '0.2s' }}>
                  {/* effective intelligence only shownn for dan  */}
                  {selectedAgent.fields['Workflow id'] === 'Pj4V8ZpUbZluPXf3' && (
                    <EiQChart mainAgents={mainAgents} />
                  )}

                  {/* dont show performace matrix and last executions when workflow is danny -the devops */}
                  {selectedAgent.fields['Workflow id'] !== 'GF1Dhh3Mc637QqFr' ? (
                    <>
                      <div className="new-theme-black-light">
                        <PerformanceAnalytics
                          selectedAgent={selectedAgent}
                          chartConfig={chartConfig}
                          generatePieChartData={generatePieChartData}
                          generateLineChartData={generateLineChartData}
                        />
                      </div>
                      <LastExecutionDetails
                        selectedAgent={selectedAgent}
                        executionData={executionData}
                        isrefreshingExecution={isrefreshingExecution}
                        refreshingExecution={refreshingExecution}
                      />
                    </>
                  ) : (
                    <AwsServicesMatrix awsServiceData={awsServiceData} />
                  )}
                </div>

                {/* connected subworkflow section  */}
                {selectedAgent?.fields?.Childs &&
                  JSON.parse(selectedAgent?.fields?.Childs).length > 0 && (
                    <>
                      <div
                        className="space-y-4 animate-fade-smooth"
                        style={{ animationDelay: '0.3s' }}
                      >
                        <div className="">
                          <div className={styles.dataTableTableHeaderTiGroup}>
                            <div className={styles.dataTableTableHeaderTi1}>
                              <div className={styles.title1}>Connected Sub Workflow Agents</div>
                            </div>
                            {getChildAgents(selectedAgent).map((childAgent, index) => (
                              <ConnectedWorkflows
                                childAgent={childAgent}
                                workflowLinkIcon={workflowLinkIcon}
                                articleSvgIcon={articleSvgIcon}
                                handlePromptOpen={handlePromptOpen}
                                chartConfig={chartConfig}
                                generatePieChartData={generatePieChartData}
                                index={index}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    </>
                  )}
              </div>
            </div>
          ) : loading ? (
            <div className="loader-container">
              <Loader />
            </div>
          ) : (
            <div className="h-full flex items-center justify-center">
              <div className="text-center animate-pulse-subtle">
                <Image
                  src={agentImage}
                  alt="ai-agent"
                  width="80"
                  className="mx-auto mb-4 opacity-50"
                />
                <p className="text-white-light text-lg">Select an agent to view details</p>
              </div>
            </div>
          )}
        </div>
        <ToastContainer />
      </div>
    </>
  );
}

export default Dashboard;
