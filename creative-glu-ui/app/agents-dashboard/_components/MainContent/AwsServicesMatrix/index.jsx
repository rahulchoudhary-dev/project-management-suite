import { useEffect, useState } from 'react';
import { Card, CardHeader, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

const AwsServicesMatrix = ({ awsServiceData }) => {
  const [projectData, setProjectData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const result = await awsServiceData();
        const projects = result?.data?.projects?.projects || [];
        setProjectData(projects);
      } catch (err) {
        console.error('❌ AWS Service Fetch Error:', err);
        setError(err.message || 'Failed to load AWS Service Data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [awsServiceData]);

  if (loading)
    return (
      <div className="text-white text-center mt-10 animate-pulse-subtle">
        Loading AWS Service Data...
      </div>
    );

  if (error) return <p className="text-red-500 text-sm text-center mt-6">Error: {error}</p>;

  if (!projectData || projectData.length === 0)
    return <p className="text-gray-400 text-sm text-center mt-6">No AWS Service Data found.</p>;

  return (
    <div className="space-y-6 bg-black p-4">
      {projectData.map((project, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: i * 0.1 }}
          className="bg-black py-4 rounded-xl"
        >
          <Card className="text-white new-theme-black-light no-border bg-gray-900/50 border border-gray-800">
            {/* Header */}
            <CardHeader className="flex flex-row items-center justify-between border-b border-gray-700 pb-3">
              <div className="flex items-center gap-2">
                <div
                  className="w-2.5 h-2.5 rounded-full animate-pulse"
                  style={{ backgroundColor: '#33a58a' }}
                />
                <div className="text-lg font-semibold tracking-wide text-white">
                  {project.project_name || 'Unnamed Project'}
                </div>
              </div>
              {project.production_url && (
                <Button
                  asChild
                  variant="outline"
                  className="bg-transparent border-gray-600 hover:bg-[#33a58a]/10 text-[#33a58a] text-sm flex items-center gap-2 transition-all duration-300 hover:scale-105"
                >
                  <a href={project.production_url} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4" />
                    Visit Production
                  </a>
                </Button>
              )}
            </CardHeader>

            {/* Services */}
            <CardContent className="mt-4">
              {project.services && project.services.length > 0 ? (
                <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(320px,1fr))]">
                  {project.services.map((service, idx) => {
                    const isHealthy = service.status === '200';
                    const statusText = isHealthy ? '🟢 Running' : '🔴 Down';
                    const region = 'United States (N. Virginia)';

                    return (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4, delay: idx * 0.1 }}
                        className="relative p-6 rounded-2xl border border-gray-700 hover:border-gray-600 transition-all duration-300 flex flex-col justify-between h-52 bg-gray-900/40"
                      >
                        {/* Header Row */}
                        <div className="flex items-center justify-between">
                          <span className="text-base font-semibold truncate">
                            {service.service_name}
                          </span>
                          <span
                            className={`text-sm font-semibold ${
                              isHealthy ? 'text-[#33a58a]' : 'text-[#8d2d2d]'
                            }`}
                          >
                            {statusText}
                          </span>
                        </div>

                        {/* Tier & Region */}
                        <div className="flex flex-col text-sm text-gray-300 mt-2 space-y-1">
                          <span>
                            Tier:{' '}
                            <span className="text-gray-200 font-medium">
                              {service.tier_details || 'N/A'}
                            </span>
                          </span>
                          <span>
                            Region: <span className="text-gray-200">{region}</span>
                          </span>
                        </div>

                        {/* Health Bar */}
                        <div className="mt-4 w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{
                              width: isHealthy ? '100%' : '50%',
                              backgroundColor: isHealthy ? '#33a58a' : '#8d2d2d',
                            }}
                            transition={{ duration: 0.8 }}
                            className="h-full rounded-full"
                          />
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-gray-400 text-sm">No services available for this project.</p>
              )}
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
};

export default AwsServicesMatrix;
