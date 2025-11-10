import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Bar,
} from 'recharts';

import { Card, CardContent, CardHeader } from '@/components/ui/card';

import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';

import styles from '../../../Screen.module.css';

const PerformanceAnalytics = (props) => {
  const { selectedAgent, chartConfig, generatePieChartData, generateLineChartData } = props;

  const pieData = generatePieChartData(selectedAgent);
  const barData = [
    {
      name: 'Current Stats',
      ...generateLineChartData(selectedAgent),
    },
  ];

  return (
    <div className="animate-slide-left new-theme-black-light" style={{ animationDelay: '0.1s' }}>
      <div className={styles.performanceAnalyticsWrapper}>
        <div className="font-14 text-white mt-5 ml-5">Performance Analytics</div>
      </div>

      <div className="performance-analytics-grid new-theme-black-light">
        {/* Pie Chart */}
        <Card className="no-border text-white new-theme-black-light">
          <CardHeader>
            <div className={styles.frameParent3}>
              <div className={styles.successfailureDistributionParent}>
                <div className="font-14 text-white">Success/Failure Distribution</div>
                <div className={styles.pieChartShowing}>
                  Pie chart showing success vs failure rates
                </div>
              </div>
            </div>
          </CardHeader>

          <CardContent className="card-content new-theme-black-light">
            <ChartContainer config={chartConfig} className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                    animationBegin={0}
                    animationDuration={800}
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <ChartTooltip
                    content={<ChartTooltipContent className="color-black" />}
                    formatter={(value) => [`${value}%`, '']}
                  />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Bar Chart */}
        <Card className="no-border new-theme-black-light">
          <CardHeader>
            <div className={styles.frameParent3}>
              <div className={styles.successfailureDistributionParent}>
                <div className="font-14 text-white">Execution Trends</div>
                <div className={styles.pieChartShowing}>
                  Line graph showing success trends over executions
                </div>
              </div>
            </div>
          </CardHeader>

          <CardContent className="card-content">
            <ChartContainer config={chartConfig} className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={barData}
                  margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                  maxBarSize={40}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="rgba(255,255,255,0.1)"
                    vertical={false}
                  />
                  <XAxis dataKey="day" stroke="rgba(255,255,255,0.7)" fontSize={12} />
                  <YAxis
                    stroke="rgba(255,255,255,0.7)"
                    fontSize={12}
                    axisLine={{ stroke: 'rgba(255,255,255,0.2)' }}
                    tickLine={{ stroke: 'rgba(255,255,255,0.2)' }}
                  />
                  <ChartTooltip
                    content={<ChartTooltipContent />}
                    contentStyle={{
                      backgroundColor: 'rgba(0, 0, 0, 0.9)',
                      border: '1px solid rgba(255, 255, 255, 0.2)',
                      borderRadius: '6px',
                      color: 'white',
                      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.3)',
                    }}
                    cursor={false}
                  />
                  <Bar
                    dataKey="executionTimes"
                    fill={chartConfig.executions.color}
                    name="Total Executions"
                    opacity={0.9}
                    radius={[2, 2, 0, 0]}
                  />
                  <Bar
                    dataKey="successTimes"
                    fill={chartConfig.success.color}
                    name="Successful Executions"
                    opacity={0.9}
                    radius={[2, 2, 0, 0]}
                  />
                  <Bar
                    dataKey="failureTimes"
                    fill={chartConfig.failure.color}
                    name="Failed Executions"
                    opacity={0.9}
                    radius={[2, 2, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PerformanceAnalytics;
