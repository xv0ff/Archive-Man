import type { RouteHandler } from "../../RouteHandler.js";
import type { RolesRouteGeneric } from "../../Generics.js";

export default {
    path: "/api/:token/roles",
    execute: (async (request, reply, rclient) => {
        const data = await rclient.database.exportRoles(request.auth.guild_id);
        return reply.send(data);
    }) satisfies RouteHandler<RolesRouteGeneric>,
};
