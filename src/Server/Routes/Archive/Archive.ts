import type { FastifyReply } from "fastify";

import type { RouteHandler } from "../../RouteHandler.js";
import type { ArchiveRouteGeneric } from "../../Generics.js";

const writeJSONArray = async <T>(stream: AsyncIterable<T>, reply: FastifyReply): Promise<void> => {
    let first = true;
    for await (const item of stream) {
        if (!first)
            reply.raw.write(",");
        reply.raw.write(JSON.stringify(item));
        first = false;
    }
};

export default {
    path: "/archive/:token",
    execute: (async ({ auth, query }, reply, rclient) => {
        if (query.format?.toLowerCase() !== "json")
            return reply.sendFile("archive.html");

        reply.type("application/json");

        const metadata = await rclient.database.exportMetadata(auth.guild_id);
        const channels = await rclient.database.exportChannels(auth.guild_id);
        const threads = rclient.database.exportThreadsStream(auth.guild_id);
        const members = rclient.database.exportMembersStream(auth.guild_id);
        const messages = rclient.database.exportMessagesStream(auth.guild_id);

        reply.raw.write("{");

        reply.raw.write('"metadata":');
        reply.raw.write(JSON.stringify(metadata));
        reply.raw.write(',"channels":');
        reply.raw.write(JSON.stringify(channels));
        reply.raw.write(',"threads":[');
        await writeJSONArray(threads, reply);
        reply.raw.write('],"members":[');
        await writeJSONArray(members, reply);
        reply.raw.write('],"messages":{');

        let currentChannelId: string | undefined;
        let firstChannel = true;
        let firstMessage = true;

        for await (const message of messages) {
            if (message.channel_id !== currentChannelId) {
                if (currentChannelId !== undefined)
                    reply.raw.write("]");

                if (!firstChannel)
                    reply.raw.write(",");

                currentChannelId = message.channel_id;
                firstChannel = false;
                firstMessage = true;

                reply.raw.write(JSON.stringify(currentChannelId));
                reply.raw.write(":[");
            }

            if (!firstMessage)
                reply.raw.write(",");

            firstMessage = false;

            reply.raw.write(JSON.stringify(message));
        }

        if (currentChannelId !== undefined)
            reply.raw.write("]");

        reply.raw.write("}}");
        reply.raw.end();
    }) satisfies RouteHandler<ArchiveRouteGeneric>,
};
