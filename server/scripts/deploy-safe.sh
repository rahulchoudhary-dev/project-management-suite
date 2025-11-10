set -e

echo "🚀 Starting safe deployment for production..."

export $(grep -v '^#' .env.production | xargs)

echo "🔄 Running database migrations..."
if dotenv -e .env.production -- npx sequelize-cli db:migrate --env production; then
  echo "✅ Migration successful!"
else
  echo "❌ Migration failed! Rolling back..."
  dotenv -e .env.production -- npx sequelize-cli db:migrate:undo --env production
  echo "⚠️ Rolled back the last migration."
  exit 1
fi

echo "📦 Installing dependencies..."
npm install --production

APP_NAME="glu-agents-pm-app-server"

if pm2 list | grep -q $APP_NAME; then
  echo "♻️ Reloading existing PM2 app..."
  pm2 reload $APP_NAME
else
  echo "🚀 Starting new PM2 app..."
  pm2 start src/server.js --name $APP_NAME
fi

echo "✅ Deployment completed successfully!"
