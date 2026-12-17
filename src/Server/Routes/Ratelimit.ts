import type { RateLimitPluginOptions } from "@fastify/rate-limit";

import type { AuthRouteGeneric } from "../Generics.js";

export const makeRatelimitOptions = (max: number): RateLimitPluginOptions => ({
    max,
    timeWindow: 60_000,
    keyGenerator: ({ params }) => (params as AuthRouteGeneric["Params"]).token,
    errorResponseBuilder: (_, context) => ({
        code: 429,
        error: "Too Many Requests",
        retryAfter: context.ttl
    })
});
