import { PrismaNeon } from '@prisma/adapter-neon';
import { getDatabaseUrl } from './config.ts';
import { PrismaClient } from './generated/prisma/client.ts';

const adapter = new PrismaNeon({ connectionString: getDatabaseUrl() });

export const prisma = new PrismaClient({ adapter });