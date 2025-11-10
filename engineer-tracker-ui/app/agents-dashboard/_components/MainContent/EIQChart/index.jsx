import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';

import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';

import { Card, CardHeader, CardContent } from '@/components/ui/card';

const EiQChart = (props) => {
  const { mainAgents } = props;
  return (
    <>
      <div className="animate-slide-left  new-theme-black-light" style={{ animationDelay: '0.1s' }}>
        <Card className=" text-white new-theme-black-light no-border">
          <CardHeader>
            <div className="text-white font-14">Effective Intelligence of All Agents</div>
            <div className="text-white font-10">
              Bar chart showing Effective Intelligence values for all agents
            </div>
          </CardHeader>
          <CardContent className="card-content mt-10">
            <ChartContainer
              config={{
                effectiveIntelligence: {
                  label: 'Effective Intelligence',
                  color: '#8b5cf6',
                },
              }}
              className="h-64 w-full"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={
                    mainAgents?.map((agent) => ({
                      name: agent.fields['Agent Name'],
                      effectiveIntelligence: Math.max(
                        5000,
                        parseInt(agent.fields['Effective Intelligence'] || 0)
                      ),
                    })) || []
                  }
                  margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="rgba(255,255,255,0.1)"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="name"
                    stroke="rgba(255,255,255,0.7)"
                    fontSize={12}
                    angle={-40}
                    textAnchor="end"
                    height={70}
                    tick={{ style: { fill: '#ffffffff', fontSize: '12px' } }}
                  />
                  <YAxis
                    stroke="rgba(255,255,255,0.7)"
                    fontSize={12}
                    axisLine={{ stroke: 'rgba(255,255,255,0.2)' }}
                    tickLine={{ stroke: 'rgba(255,255,255,0.2)' }}
                    tick={{ style: { fill: '#ffffffff', fontSize: '12px' } }}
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
                    dataKey="effectiveIntelligence"
                    fill="#e4edeeff"
                    name="Effective Intelligence"
                    opacity={0.9}
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </>
  );
};
export default EiQChart;
