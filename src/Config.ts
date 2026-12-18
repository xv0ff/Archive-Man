import { z } from "zod";
import { loadEnvFile } from "node:process";
import { Logger } from "./Util/Util.js";

try {
    loadEnvFile();
} catch { }

const ConfigSchema = z.object({
    BOT_TOKEN: z.string().min(1),

    POSTGRESQL_DB: z.string().min(1),
    POSTGRESQL_USER: z.string().min(1),
    POSTGRESQL_PASSWORD: z.string().min(1),
    POSTGRESQL_HOST: z.string().min(1),
    POSTGRESQL_PORT: z.coerce.number().int().min(1).max(65535).default(5432),
    POSTGRESQL_POOL_MAX: z.coerce.number().int().positive().default(10),

    SERVER_HOST: z.string().min(1).default("0.0.0.0"),
    SERVER_PORT: z.coerce.number().int().min(1).max(65535).default(3000),
    SERVER_PUBLIC_URL: z.url().default("http://localhost:3000")
});

const result = ConfigSchema.safeParse(process.env);

if (!result.success) {
    for (const issue of result.error.issues)
        Logger.error(`${issue.path.join(".")}: ${issue.message}`);

    process.exit(1);
}

export const Config = result.data;
