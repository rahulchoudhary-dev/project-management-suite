import styles from '../../../Screen.module.css';
import { Button } from '@/components/ui/button';
import { RefreshCw } from 'lucide-react';
import Image from 'next/image';

const LastExecutionDetails = (props) => {
  const { selectedAgent, executionData, isrefreshingExecution, refreshingExecution } = props;
  return (
    <>
      <div className="space-y-4 animate-fade-smooth" style={{ animationDelay: '0.3s' }}>
        <div className={styles.dataTableTableHeaderTiParent}>
          <div className={styles.dataTableTableHeaderTi}>
            <div className="d-flex align-items-center font-14">
              Execution Details
              <Button
                variant="outline"
                size="sm"
                onClick={() => refreshingExecution(executionData, false)}
                disabled={isrefreshingExecution}
                className="refresh-button ml-2 text-white cursor-pointer"
              >
                <RefreshCw className={`w-3  h-4 ${isrefreshingExecution ? 'animate-spin' : ''}`} />
              </Button>
            </div>

            <div className={styles.pieChartShowing}>Execution Data</div>
          </div>
          <div className={styles.tileReadOnly01Enabled6}>
            {/* <Image alt="" src="Frame 13.svg" width={"15"} /> */}
            <table style={{ width: '100%', tableLayout: 'fixed' }}>
              <thead>
                <tr
                  style={{
                    fontSize: '12px',
                    fontWeight: 500,
                    color: '#ffffff',
                    height: '30px',
                    verticalAlign: 'middle',
                  }}
                >
                  <th style={{ width: '10.66%', padding: '12px 8px' }}>Status</th>
                  <th style={{ width: '17.87%', padding: '12px 8px' }}>Input Node</th>
                  <th style={{ width: '17.87%', padding: '12px 8px' }}>Input Text</th>
                  <th style={{ width: '17.87%', padding: '12px 8px' }}>Output Node</th>
                  <th style={{ width: '17.87%', padding: '12px 8px' }}>Output Text</th>
                  <th style={{ width: '17.87%', padding: '12px 8px' }}>Execution Time</th>
                </tr>
              </thead>
              <tbody>
                {(() => {
                  const workflowId = selectedAgent?.fields['Workflow id'];
                  const clean = (str) => str?.replace(/\s+/g, '').trim();

                  const filteredExecutions = executionData?.records?.filter(
                    (record) => clean(record?.fields?.WorkflowId) === clean(workflowId)
                  );

                  if (!filteredExecutions || filteredExecutions.length === 0) {
                    return (
                      <tr>
                        <td
                          colSpan={6}
                          style={{
                            color: 'white',
                            textAlign: 'center',
                            padding: '16px',
                          }}
                        >
                          No data to display
                        </td>
                      </tr>
                    );
                  }

                  const lastThreeExecutions = filteredExecutions
                    .sort(
                      (a, b) =>
                        new Date(b.fields['Execution Time']) - new Date(a.fields['Execution Time'])
                    )
                    .slice(0, 3);

                  const truncateWords = (text, wordLimit) => {
                    if (!text) return '';
                    const words = text.trim().split(/\s+/);
                    return words.length > wordLimit
                      ? words.slice(0, wordLimit).join(' ') + '...'
                      : text;
                  };

                  return lastThreeExecutions.map((execution, index) => (
                    <>
                      <tr
                        style={{
                          fontSize: '12px',
                          fontWeight: 400,
                          color: '#ffffff',
                          height: '60px',
                          verticalAlign: 'baseline',
                        }}
                      >
                        {/* Status */}
                        <td style={{ width: '10.66%', padding: '12px 8px' }}>
                          <div
                            style={{
                              borderRadius: '99px',
                              border: '1px solid #34c759',
                              padding: '4px 8px',
                              display: 'inline-block',
                              color: '#34c759',
                              fontWeight: 500,
                              fontSize: '12px',
                              background: 'transparent',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {execution.fields.Status || 'N/A'}
                          </div>
                        </td>
                        <td style={{ width: '17.87%', padding: '12px 8px' }}>
                          <div>
                            {(() => {
                              const text = execution.fields['Input Node'] || '';
                              const words = text.trim().split(/\s+/);
                              return words.length > 20
                                ? words.slice(0, 20).join(' ') + '...'
                                : text;
                            })()}
                          </div>
                        </td>

                        {/* Input Text */}

                        <td style={{ width: '17.87%', padding: '12px 8px' }}>
                          <div>
                            {(() => {
                              const text = execution.fields['Input Text'] || '';
                              const words = text.trim().split(/\s+/);
                              return words.length > 20
                                ? words.slice(0, 20).join(' ') + '...'
                                : text;
                            })()}
                          </div>
                        </td>

                        {/* Output Node */}
                        <td style={{ width: '17.87%', padding: '12px 8px' }}>
                          <div
                            style={{
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                            }}
                          >
                            {execution.fields['Output Node']}
                          </div>
                        </td>

                        {/* Output Text (truncated) */}
                        <td style={{ width: '17.87%', padding: '12px 8px' }}>
                          <div>
                            {(() => {
                              const text = execution.fields['Output Text'] || '';
                              const words = text.trim().split(/\s+/);
                              return words.length > 20
                                ? words.slice(0, 20).join(' ') + '...'
                                : text;
                            })()}
                          </div>
                        </td>
                        {/* Execution Time */}
                        <td style={{ width: '17.87%', padding: '12px 8px' }}>
                          <div style={{ whiteSpace: 'nowrap' }}>
                            {new Date(execution.fields['Execution Time']).toLocaleString('en-US', {
                              timeZone: 'America/New_York',
                              dateStyle: 'short',
                              timeStyle: 'short',
                            })}{' '}
                            EST
                          </div>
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
                  ));
                })()}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};
export default LastExecutionDetails;
