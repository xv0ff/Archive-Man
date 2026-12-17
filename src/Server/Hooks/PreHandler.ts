import type { RouteHandler } from "../RouteHandler.js";
import type { AuthRouteGeneric } from "../Generics.js";

import "../../Util/Fastify.js";

export default (async (request, reply, rclient) => {
    const auth = await rclient.database.fetchAuth(request.params.token);

    if (!auth) {
        return reply.code(401).send({
            code: 401,
            error: "UNAUTHORIZED"
        });
    }

    request.auth = auth;
}) satisfies RouteHandler<AuthRouteGeneric>;
