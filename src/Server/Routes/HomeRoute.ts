import type { FastifyPluginAsync } from "fastify";

import Home from "./Home/Home.js";

export const HomeRoute: FastifyPluginAsync = async (server) => {
    server.get(Home.path, Home.execute);
};
