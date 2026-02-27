const app = require('./app');
const sequelize = require('./config/db');
const env = require('./config/env');
const logger = require('./utils/logger');
require('./models');

async function bootstrap() {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    app.listen(env.port, () => logger.info(`Server running on port ${env.port}`));
  } catch (error) {
    logger.error(error);
    process.exit(1);
  }
}

bootstrap();
