import type {
    FastifyReply,
    FastifyRequest,
    RouteGenericInterface
} from "fastify";

import type { ArchiveManClient } from "../Discord/ArchiveManClient.js";

/**
 * A handler function for a Fastify route.
 * 
 * @template T - The Fastify route's generic interface, including its parameters, query string, body, and response types.
 * @param request - The incoming Fastify request.
 * @param reply - The Fastify reply used to send a response.
 * @param client - The Archive Man client instance.
 * @returns A promise resolving to the route's response.
 */
export type RouteHandler<T extends RouteGenericInterface = RouteGenericInterface> = (
    request: FastifyRequest<T>,
    reply: FastifyReply,
    client: ArchiveManClient
) => Promise<unknown>;
