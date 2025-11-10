import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';

import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle } from 'lucide-react';

import { Fade } from 'react-awesome-reveal';

const SidebarComponent = (props) => {
  const { isSidebarOpen, error, loading, handleSelection, mainAgents, selectedAgent } = props;
  return (
    <div
      className={`${
        isSidebarOpen ? 'sidebar-width' : 'sidebar-width-0'
      } sidebar bg-gray-900 border-r border-border sidebar-css margin-top-header`}
    >
      <ScrollArea className="h-[calc(100vh-0px)] mt-10 pb-10">
        <div className="p-4 space-y-3">
          {error && (
            <Alert variant="destructive" className="modern-card">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>Failed to load agent data: {error}</AlertDescription>
            </Alert>
          )}

          {loading
            ? Array.from({ length: 3 }).map((_, index) => (
                <Card
                  key={index}
                  className="animate__animated bg-gray-900 animate__fadeIn animate__delay-1s modern-card loading-fade"
                >
                  <CardContent className="p-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Skeleton className="h-4 w-24" />
                        <Skeleton className="h-6 w-16" />
                      </div>
                      <div className="flex items-center gap-4">
                        <Skeleton className="h-3 w-16" />
                        <Skeleton className="h-3 w-20" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            : mainAgents?.map((agent, index) => (
                <Fade direction="up" triggerOnce key={agent.id} delay={index * 100}>
                  <Card
                    className={`cursor-pointer transition-all duration-300 hover:shadow-md agent-card ${
                      selectedAgent?.id === agent.id ? 'selected-agent ' : 'unselected-agent'
                    }`}
                    onClick={() => handleSelection(agent)}
                  >
                    <div className="p-4 text-white">
                      {/* First line: Agent Name + Total Runs */}
                      <div className="flex items-center justify-between mb-2">
                        {/* Left: Agent Name */}
                        <div
                          className="text-sm text-white"
                          style={{
                            fontSize: '13px',
                            maxWidth: '130px',
                            wordWrap: 'break-word',
                          }}
                        >
                          <span className="font-semibold text-white">
                            {agent.fields['Agent Name']}
                          </span>
                        </div>

                        {/* Right: Total Runs */}
                        <div className="flex items-center gap-1 text-white transition-colors duration-200 hover:text-blue-400 text-sm">
                          <span>{agent.fields['Total executions']} RUNS</span>
                        </div>
                      </div>

                      {/* Second line: Has Child Agents + Success Rate */}
                      <div className="flex items-center justify-between text-sm text-white flex-wrap">
                        {/* Left: Has Child Agents */}
                        {agent.fields.Childs ? (
                          <div
                            style={{
                              fontSize: '13px',
                              maxWidth: '130px',
                              wordWrap: 'break-word',
                            }}
                            className="flex items-center gap-1 text-white transition-colors duration-200 hover:text-purple-400"
                          >
                            <span className="font-12 text-white-light">Has child agents</span>
                          </div>
                        ) : (
                          <div></div> // Keep empty for spacing when there's no child
                        )}

                        {/* Right: Success Percentage */}
                        <div className="flex items-center gap-1 text-sm transition-colors duration-200">
                          <span
                            className={
                              agent.fields['Success percentage'] >= 50
                                ? 'standard-green text-xs'
                                : 'standard-red text-xs'
                            }
                          >
                            {agent.fields['Success percentage']}% SUCCESS
                          </span>
                        </div>
                      </div>
                    </div>
                  </Card>
                </Fade>
              ))}
        </div>
      </ScrollArea>
    </div>
  );
};
export default SidebarComponent;
