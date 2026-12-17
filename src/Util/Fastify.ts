import type { DBAuthToken } from "../Discord/Database/DatabaseSchema.js";

declare module "fastify" {
    interface FastifyRequest {
        auth: DBAuthToken;
    }
}
