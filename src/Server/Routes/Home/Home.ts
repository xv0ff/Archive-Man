import type { RouteHandlerMethod } from "fastify";

export default {
    path: "/",
    execute: (async (_, reply) => reply.code(200).send("200 OK")) satisfies RouteHandlerMethod,
};
