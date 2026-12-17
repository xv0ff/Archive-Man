import { Config } from "../Config.js";

import { HomeRoute } from "./Routes/HomeRoute.js";
import { APIRoute } from "./Routes/APIRoute.js";
import { ArchiveRoute } from "./Routes/ArchiveRoute.js";
import { ArchiveManClient } from "../Discord/ArchiveManClient.js";

export const startServer = async (rclient: ArchiveManClient<true>) => {
    rclient.server.register(HomeRoute);

    rclient.server.register(async (server) => {
        server.register(APIRoute, rclient);
        server.register(ArchiveRoute, rclient);
    });

    await rclient.server.listen({
        port: Config.SERVER_PORT,
        host: Config.SERVER_HOST
    });
};
