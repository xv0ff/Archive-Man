import type { RouteHandler } from "../../RouteHandler.js";
import type { ChannelsRouteGeneric } from "../../Generics.js";

export default {
    path: "/api/:token/channels",
    execute: (async (request, reply, rclient) => {
        const data = await rclient.database.exportChannels(request.auth.guild_id);
        return reply.send(data);
    }) satisfies RouteHandler<ChannelsRouteGeneric>
};
