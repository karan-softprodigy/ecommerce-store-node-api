import { createApp } from './app.js';
import { config } from './config/env.js';
import { seedAdminUser } from './data/seedAdmin.js';
import { logger } from './utils/logger.js';

async function main() {
  await seedAdminUser();

  const app = createApp();

  app.listen(config.port, () => {
    logger.info(`Fieldgoods API listening on port ${config.port}`, {
      env: config.nodeEnv,
      docs: `http://localhost:${config.port}/api/docs`
    });
  });
}

main().catch((error) => {
  logger.error('Failed to start server', { message: (error as Error).message });
  process.exit(1);
});
