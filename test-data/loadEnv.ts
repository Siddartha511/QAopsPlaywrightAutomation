import { existsSync } from 'node:fs';
import path from 'node:path';

const envPath = path.resolve(__dirname, '..', '.env');
if (existsSync(envPath)) {
  if (typeof process.loadEnvFile !== 'function') {
    throw new Error('Loading .env files requires Node.js 20.12 or newer');
  }
  process.loadEnvFile(envPath);
}
