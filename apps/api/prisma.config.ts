import 'dotenv/config';

import { defineConfig } from 'prisma/config';

const defaultDatabaseUrl = 'postgresql://cadentra:cadentra@localhost:5432/cadentra?schema=public';

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations'
  },
  datasource: {
    url: process.env.DATABASE_URL ?? defaultDatabaseUrl
  }
});
