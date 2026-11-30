import path from 'node:path';
import { fileURLToPath } from 'node:url';

try {
  process.loadEnvFile(
    path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../.env')
  );
} catch {
  // Cloud Run sets the environment itself.
}

const read = (name: string) => {
  const value = process.env[name];

  if (!value) {
    throw new Error(`${name} is not set in .env`);
  }

  return value;
};

export const PORT = Number(read('PORT'));
export const KICL_CLIENT_KEY = read('KICL_CLIENT_KEY');
