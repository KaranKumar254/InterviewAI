import { env } from './src/config/env.js';
import { connectDatabase } from './src/config/database.js';
import app from './src/app.js';

const start = async () => {
  try {
    await connectDatabase();
    app.listen(env.port, () => {
      console.log(`InterviewAI API listening on port ${env.port}`);
    });
  } catch (error) {
    console.error('Failed to boot server', error);
    process.exit(1);
  }
};

start();
