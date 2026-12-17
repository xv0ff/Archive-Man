import type { RouteGenericInterface } from "fastify";

/** Options controlling cursor-based pagination. */
export interface PaginationOptions {
    limit?: number;
    before?: string;
    after?: string;
}

/** Options for refreshing attachments. */
export interface RefreshAttachmentsOptions {
    attachmentUrls: string[];
}

/** Base route generic for routes authenticated using a token. */
export interface AuthRouteGeneric extends RouteGenericInterface {
    Params: {
        token: string;
    };
}

/** Route generic for authenticated API routes. */
export interface APIRouteGeneric extends AuthRouteGeneric { }

/** Route generic for routes targeting channels within a guild. */
export interface ChannelsRouteGeneric extends APIRouteGeneric { }

/** Route generic for routes targeting roles within a guild. */
export interface RolesRouteGeneric extends APIRouteGeneric { }

/** Route generic for routes targeting emojis within a guild. */
export interface EmojisRouteGeneric extends APIRouteGeneric { }

/** Route generic for routes targeting the metadata of a guild. */
export interface MetadataRouteGeneric extends APIRouteGeneric { }

/** Route generic for routes targeting members within a guild. */
export interface MembersRouteGeneric extends APIRouteGeneric {
    Querystring: PaginationOptions;
}

/** Route generic for routes targeting messages within a channel. */
export interface ChannelMessagesRouteGeneric extends APIRouteGeneric {
    Params: APIRouteGeneric["Params"] & {
        channelId: string;
    }
    Querystring: PaginationOptions;
}

/** Route generic for routes targeting threads within a channel. */
export interface ThreadsRouteGeneric extends APIRouteGeneric {
    Params: APIRouteGeneric["Params"] & {
        channelId: string;
    }
    Querystring: PaginationOptions;
}

/** Route generic for archive routes. */
export interface ArchiveRouteGeneric extends AuthRouteGeneric {
    Querystring: {
        format?: string;
    }
}

/** Route generic for refreshing urls */
export interface RefreshAttachmentsGeneric extends AuthRouteGeneric {
    Querystring: RefreshAttachmentsOptions;
}
