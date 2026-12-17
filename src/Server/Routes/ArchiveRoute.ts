import { join } from "node:path";

import fastifyStatic from "@fastify/static";
import fastifyRateLimit from "@fastify/rate-limit";
import type { FastifyPluginAsync } from "fastify";

import type { ArchiveRouteGeneric } from "../Generics.js";
import type { ArchiveManClient } from "../../Discord/ArchiveManClient.js";

import Archive from "./Archive/Archive.js";

import { makeRatelimitOptions } from "./Ratelimit.js";

export const ArchiveRoute: FastifyPluginAsync<ArchiveManClient> = async (server, rclient) => {
    await server.register(fastifyRateLimit, makeRatelimitOptions(100));

    server.register(fastifyStatic, {
        root: join(process.cwd(), "public")
    });

    server.get<ArchiveRouteGeneric>(
        Archive.path,
        (request, reply) => Archive.execute(request, reply, rclient)
    );
};
