import type { FastifyPluginAsync } from "fastify";
import fastifyRateLimit from "@fastify/rate-limit";

import {
    type AuthRouteGeneric,
    type ChannelsRouteGeneric,
    type MembersRouteGeneric,
    type EmojisRouteGeneric,
    type MetadataRouteGeneric,
    type ChannelMessagesRouteGeneric,
    type RefreshAttachmentsGeneric,
    type RolesRouteGeneric,
    type ThreadsRouteGeneric
} from "../Generics.js";

import type { ArchiveManClient } from "../../Discord/ArchiveManClient.js";

import PreHandler from "../Hooks/PreHandler.js";
import Metadata from "./API/Metadata.js";
import Members from "./API/Members.js";
import Emojis from "./API/Emojis.js";
import Channels from "./API/Channels.js";
import ChannelMessages from "./API/ChannelMessages.js";
import RefreshAttachments from "./API/RefreshAttachments.js";
import Roles from "./API/Roles.js";
import Threads from "./API/Threads.js";

import { makeRatelimitOptions } from "./Ratelimit.js";

export const APIRoute: FastifyPluginAsync<ArchiveManClient> = async (server, rclient) => {
    await server.register(fastifyRateLimit, makeRatelimitOptions(100));

    server.addHook<AuthRouteGeneric>(
        "preHandler",
        (request, reply) => PreHandler(request, reply, rclient)
    );

    server.get<MetadataRouteGeneric>(
        Metadata.path,
        async (request, reply) => Metadata.execute(request, reply, rclient)
    );

    server.get<MembersRouteGeneric>(
        Members.path,
        async (request, reply) => Members.execute(request, reply, rclient)
    );

    server.get<EmojisRouteGeneric>(
        Emojis.path,
        async (request, reply) => Emojis.execute(request, reply, rclient)
    );

    server.get<ChannelsRouteGeneric>(
        Channels.path,
        async (request, reply) => Channels.execute(request, reply, rclient)
    );

    server.get<ChannelMessagesRouteGeneric>(
        ChannelMessages.path,
        async (request, reply) => ChannelMessages.execute(request, reply, rclient)
    );

    server.get<RefreshAttachmentsGeneric>(
        RefreshAttachments.path,
        async (request, reply) => RefreshAttachments.execute(request, reply, rclient)
    );

    server.get<RolesRouteGeneric>(
        Roles.path,
        async (request, reply) => Roles.execute(request, reply, rclient)
    );

    server.get<ThreadsRouteGeneric>(
        Threads.path,
        async (request, reply) => Threads.execute(request, reply, rclient)
    );
};
