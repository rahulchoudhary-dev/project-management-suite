module.exports = {
  apps: [
    {
      name: "glu-agents-pm-app-server",
      script: "src/server.js",
      env_production: {
        NODE_ENV: "production",
      },
    },
  ],
};
