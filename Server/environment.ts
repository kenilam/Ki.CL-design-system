import appRoot from 'app-root-path';

try {
  process.loadEnvFile(appRoot.resolve('.env'));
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
