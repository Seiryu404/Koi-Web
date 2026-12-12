import { drizzle } from "drizzle-orm/libsql";
import { createClient } from "@libsql/client";

const databaseUrl = process.env.DATABASE_URL || "file:./koi.db";
const client = createClient({ url: databaseUrl });
export const db = drizzle(client);