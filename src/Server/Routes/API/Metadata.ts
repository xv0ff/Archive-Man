import type { RouteHandler } from "../../RouteHandler.js";
import type { MetadataRouteGeneric } from "../../Generics.js";

export default {
    path: "/api/:token/metadata",
    execute: (async (request, reply, rclient) => {
        const data = await rclient.database.exportMetadata(request.auth.guild_id);
        return reply.send(data);
    }) satisfies RouteHandler<MetadataRouteGeneric>
};
