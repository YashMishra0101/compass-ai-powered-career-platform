import { existsSync } from 'node:fs';
import { loadEnvFile } from 'node:process';

if (existsSync('.env')) {
  loadEnvFile('.env');
}

const portText = process.env.PORT ?? '3000';
const port = Number(portText);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PORT must be a whole number from 1 to 65535.');
}

export { port };

export function getDatabaseUrl(): string {
  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    throw new Error('DATABASE_URL is required to connect to the database.');
  }

  return databaseUrl;
}

// import { existsSync } from 'node:fs'; -->existsSync() checks whether a file or folder exists.

// import { loadEnvFile } from 'node:process'; -->loadEnvFile() loads environment variables from a .env file into process.env.

// const portText = process.env.PORT ?? '3000';-->?? (Nullish Coalescing Operator): Uses the right-side value only when the left-side value is null or undefined.
