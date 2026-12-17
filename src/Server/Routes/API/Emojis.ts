import type { RouteHandler } from "../../RouteHandler.js";
import type { EmojisRouteGeneric } from "../../Generics.js";

export default {
    path: "/api/:token/emojis",
    execute: (async (request, reply, rclient) => {
        const data = await rclient.database.exportEmojis(request.auth.guild_id);
        return reply.send(data);
    }) satisfies RouteHandler<EmojisRouteGeneric>
};
