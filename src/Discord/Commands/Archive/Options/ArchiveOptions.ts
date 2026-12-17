import {
    type ApplicationCommandOptionData,
    ApplicationCommandOptionType
} from "discord.js";

import { ARCHIVE_FORMATS } from "../../../Core/ArchiveManager.js";

export const ArchiveOptions = [
    {
        name: "archive_metadata",
        description: "Archive server metadata (default: `true`).",
        type: ApplicationCommandOptionType.Boolean,
        required: false
    },
    {
        name: "archive_members",
        description: "Archive all server members (default: `true`).",
        type: ApplicationCommandOptionType.Boolean,
        required: false
    },
    {
        name: "archive_emojis",
        description: "Archive all server emojis (default: `true`).",
        type: ApplicationCommandOptionType.Boolean,
        required: false
    },
    {
        name: "archive_roles",
        description: "Archive all server roles (default: `true`).",
        type: ApplicationCommandOptionType.Boolean,
        required: false
    },
    {
        name: "archive_channels",
        description: "Archive all server channels (default: `true`).",
        type: ApplicationCommandOptionType.Boolean,
        required: false
    },
    {
        name: "archive_threads",
        description: "Archive all server threads (default: `true`).",
        type: ApplicationCommandOptionType.Boolean,
        required: false
    },
    {
        name: "archive_messages",
        description: "Archive all server messages (default: `true`).",
        type: ApplicationCommandOptionType.Boolean,
        required: false
    },
    {
        name: "included_channels",
        description: "Channels to archive, given by ID and separated by commas (default: `all`).",
        type: ApplicationCommandOptionType.String,
        required: false
    },
    {
        name: "included_threads",
        description: "Threads to archive, given by ID and separated by commas (default: `all`).",
        type: ApplicationCommandOptionType.String,
        required: false
    },
    {
        name: "excluded_channels",
        description: "Channels to ignore, given by ID and separated by commas (default: `null`).",
        type: ApplicationCommandOptionType.String,
        required: false
    },
    {
        name: "excluded_threads",
        description: "Threads to ignore, given by ID and separated by commas (default: `null`).",
        type: ApplicationCommandOptionType.String,
        required: false
    },
    {
        name: "max_messages",
        description: "Maximum amount of messages to fetch per channel (default: `all`).",
        type: ApplicationCommandOptionType.Integer,
        required: false
    },
    {
        name: "max_members",
        description: "Maximum amount of members to fetch (default: `all`).",
        type: ApplicationCommandOptionType.Integer,
        required: false
    },
    {
        name: "verbose",
        description: "Occasionally send progress updates (default: `false`).",
        type: ApplicationCommandOptionType.Boolean,
        required: false
    },
    {
        name: "format",
        description: "The format of the archive (default: `html`).",
        type: ApplicationCommandOptionType.String,
        required: false,
        choices: ARCHIVE_FORMATS.map(format => ({
            name: format.toUpperCase(),
            value: format
        }))
    }
] satisfies ApplicationCommandOptionData[];
