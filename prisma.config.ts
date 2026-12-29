import { definePrismaConfig } from "prisma/config";
import { defineConfig, postgres18, postgresDriver, prisma7Schema } from "@prisma/orm-postgres/config";

export default definePrismaConfig({
  orm: defineConfig({
    contract: prisma7Schema("src/prisma/schema.prisma", {
      requiredCapabilities: [...postgres18, ...postgresDriver],
    }),
    output: "src/prisma",
    db: {
      connection: process.env.DATABASE_URL ?? '',
    },
    migrations: {
      dir: "src/prisma/migrations",
    },
  }),
});
