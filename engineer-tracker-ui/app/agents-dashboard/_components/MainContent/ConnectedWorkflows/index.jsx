import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';

import styles from '../../../Screen.module.css'; // Already present
import Image from 'next/image';

const ConnectedWorkflows = (props) => {
  const {
    childAgent,
    workflowLinkIcon,
    articleSvgIcon,
    handlePromptOpen,
    chartConfig,
    generatePieChartData,
    index,
  } = props;
  return (
    <>
      <div className={styles.frameParent12}>
        <div className={styles.dataTableTableHeaderTiContainer}>
          <div className={styles.dataTableTableHeaderTi2}>
            <div className={styles.santorioSubagentParent}>
              <div className={styles.performanceAnalytics}> {childAgent.fields['Agent Name']}</div>
              {/* <div className={styles.pieChartShowing}>Aura Health Trends</div> */}
            </div>
            <div className={styles.tag01DefaultBlue01EGroup}>
              <div className={styles.tag01DefaultBlue01E5}>
                <Image
                  className={styles.iconJamIconsOutlineL}
                  alt=""
                  src={workflowLinkIcon}
                  width="150"
                />
                <a
                  className={styles.performanceAnalytics}
                  target="_blank"
                  href={childAgent.fields['Workflow link']}
                >
                  Workflow
                </a>
              </div>
              <div className={styles.tag01DefaultBlue01E6}>
                <Image
                  className={styles.iconJamIconsOutlineL}
                  alt=""
                  src={articleSvgIcon}
                  width="150"
                />
                <button
                  target="_blank"
                  onClick={() => handlePromptOpen(childAgent)}
                  className={styles.performanceAnalytics}
                >
                  AI Prompts
                </button>
              </div>
            </div>
          </div>
          <div className={styles.tileReadOnly01Enabled7}>
            <div className={styles.tileReadOnly01EnabledItem} />
            <div className={styles.frameParent13}>
              <div className={styles.executionsParent}>
                <div className={styles.executions}>Executions</div>
                <div className={styles.div25}> {childAgent.fields['Total executions']}</div>
              </div>
              <div className={styles.executionsParent}>
                <div className={styles.executions}>SUCCESS RATE</div>
                <div className={styles.div25}> {childAgent.fields['Success percentage']}%</div>
              </div>
            </div>
            <div className={styles.frameParent13}>
              <div className={styles.executionsParent}>
                <div className={styles.executions}>failure rate</div>
                <div className={styles.div25}> {childAgent.fields['Failure percentage']}%</div>
              </div>
              <div className={styles.executionsParent}>
                <div className={styles.executions}>failed count</div>
                <div className={styles.div25}>
                  {childAgent.fields['Unsuccesful finished number']}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.tileReadOnly01Enabled8}>
          <div className={styles.frameParent15}>
            <div className={styles.ouraHealthTrendsSuccessRParent}>
              <div className={styles.performanceAnalytics}>
                {childAgent.fields['Agent Name']} - Success Rate
              </div>
              <div className={styles.pieChartShowing}>Performance Distribution</div>
            </div>
            <div className={styles.tileReadOnly01EnabledItem} />
          </div>
          <div className={styles.gaugeItemCarbonChartsLibWrapper}>
            <ChartContainer config={chartConfig} className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={generatePieChartData(childAgent)}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                    animationBegin={index * 200}
                    animationDuration={800}
                  >
                    {generatePieChartData(childAgent).map((entry, idx) => (
                      <Cell key={`cell-${idx}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <ChartTooltip
                    content={<ChartTooltipContent className="color-black" />}
                    formatter={(value) => [`${value}%`, '']}
                  />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
          </div>
        </div>
      </div>
    </>
  );
};
export default ConnectedWorkflows;
