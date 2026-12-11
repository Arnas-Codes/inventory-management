import dotenv from 'dotenv';
import { z } from 'zod';
import app from './app.js';

dotenv.config({ quiet: true });

const portSchema = z
  .string()
  .regex(/^\d+$/)
  .transform(Number)
  .pipe(z.number().int().min(1).max(65535));

const port = portSchema.safeParse(process.env.PORT ?? '3000');

if (!port.success) {
  console.error('PORT must be an integer between 1 and 65535.');
  process.exit(1);
}

app
  .listen(port.data, '0.0.0.0', () => {
    console.log(`Server listening on port ${port.data}`);
  })
  .on('error', (error) => {
    console.error('Unable to start the server:', error.message);
    process.exitCode = 1;
  });
