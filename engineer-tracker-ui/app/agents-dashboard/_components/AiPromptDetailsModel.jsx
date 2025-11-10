import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { useEffect } from 'react';
import { useState } from 'react';

const PromptDetailModal = ({ isOpen, onClose, aiPromptData, selectedAgent }) => {
  const [data, setData] = useState(null);

  useEffect(() => {
    if (aiPromptData?.records) {
      const currentWorkflowID = selectedAgent?.fields['Workflow id'];
      const comingRecords = aiPromptData?.records;
      const filteredData = comingRecords?.filter(
        (item) => item?.fields?.['Workflow Id'] === currentWorkflowID
      );
      setData(filteredData);
    }
  }, [aiPromptData, selectedAgent]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="fixed inset-0 prompt-transparent-color  bg-opacity-10 transition-opacity"
        onClick={onClose}
      ></div>

      {/* Card Modal */}
      <Card className="relative z-50 stat-card text-white  max-w-5xl w-full mx-4 p-6">
        {/* Close button inside Card */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-white-light uppercase tracking-wide">
            Execution Data
          </CardTitle>
        </CardHeader>
        <div className=" p-6 rounded-xl s max-h-96 overflow-y-auto">
          <div className="w-full">
            <table style={{ width: '100%', tableLayout: 'fixed' }}>
              <thead>
                <tr
                  style={{
                    fontSize: '12px',
                    fontWeight: 500,
                    color: '#ffffff',
                    height: '30px',
                    verticalAlign: 'middle',
                    textAlign: 'left',
                  }}
                >
                  <th
                    style={{
                      width: '25%',
                      padding: '12px 8px',
                      verticalAlign: 'middle',
                    }}
                  >
                    Workflow ID
                  </th>
                  <th
                    style={{
                      width: '25%',
                      padding: '12px 8px',
                      verticalAlign: 'middle',
                    }}
                  >
                    Node Name
                  </th>
                  <th
                    style={{
                      width: '25%',
                      padding: '12px 8px',
                      verticalAlign: 'middle',
                    }}
                  >
                    Node Id
                  </th>
                  <th
                    style={{
                      width: '25%',
                      padding: '12px 8px',
                      verticalAlign: 'middle',
                    }}
                  >
                    Prompt Link
                  </th>
                </tr>
                <tr>
                  <td colSpan="6">
                    <div
                      style={{
                        borderTop: '1px solid rgba(118, 118, 128, 0.12)',
                        height: '1px',
                        width: '100%',
                      }}
                    />
                  </td>
                </tr>
              </thead>
              <tbody>
                {data.map((execution, index) => (
                  <>
                    <tr
                      key={index}
                      style={{
                        fontSize: '12px',
                        fontWeight: 400,
                        color: '#ffffff',
                        height: '60px',
                        verticalAlign: 'middle',
                        textAlign: 'left',
                      }}
                    >
                      {/* Workflow ID */}
                      <td
                        style={{
                          width: '25%',
                          padding: '12px 8px',
                          verticalAlign: 'middle',
                        }}
                      >
                        {execution.fields['Workflow Id']}
                      </td>

                      {/* Node Name */}
                      <td
                        style={{
                          width: '25%',
                          padding: '12px 8px',
                          verticalAlign: 'middle',
                        }}
                      >
                        {execution.fields['Node name']}
                      </td>

                      {/* Node ID */}
                      <td
                        style={{
                          width: '25%',
                          padding: '12px 8px',
                          verticalAlign: 'middle',
                        }}
                      >
                        {execution.fields['Node Id']}
                      </td>

                      {/* Prompt Link */}
                      <td
                        style={{
                          width: '25%',
                          padding: '12px 8px',
                          verticalAlign: 'middle',
                        }}
                      >
                        <a
                          href={execution.fields['Doc link']}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <div className="">
                            <button className="view-propt-button">View Prompt</button>
                          </div>
                        </a>
                      </td>
                    </tr>
                    {/* Divider Row */}
                    <tr>
                      <td colSpan="6">
                        <div
                          style={{
                            borderTop: '1px solid rgba(118, 118, 128, 0.12)',
                            height: '1px',
                            width: '100%',
                          }}
                        />
                      </td>
                    </tr>
                  </>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default PromptDetailModal;
