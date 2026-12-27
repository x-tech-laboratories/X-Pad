// Where drizzle-kit reads the pad's schema and writes its migrations; `npm run db:generate` runs it.
export default { dialect: "sqlite", schema: "./src/shared/pad/schema.ts", out: "./src/shared/pad/migrations" };
