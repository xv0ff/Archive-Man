import type { RouteHandler } from "../../RouteHandler.js";
import type { RefreshAttachmentsGeneric } from "../../Generics.js";

export default {
    path: "/api/:token/attachments/refresh",
    execute: (async (request, reply, rclient) => {
        const raw = request.query.attachmentUrls;
        const urls = (Array.isArray(raw) ? raw : raw ? [raw] : []).filter(Boolean);

        if (urls.length === 0) return reply.send({ refreshed_urls: [] });

        const chunks = [];
        for (let i = 0; i < urls.length; i += 50)
            chunks.push(urls.slice(i, i + 50));

        const refreshed_urls = [];
        for (const chunk of chunks) {
            const options = { body: { attachment_urls: chunk } };
            const res = await rclient.rest.post("/attachments/refresh-urls", options) as { refreshed_urls: string[] };
            refreshed_urls.push(...res.refreshed_urls);
        }

        return reply.send({ refreshed_urls });
    }) satisfies RouteHandler<RefreshAttachmentsGeneric>
};
