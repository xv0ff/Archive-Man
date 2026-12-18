import {
    type ApplicationCommandOptionData,
    ApplicationCommandOptionType
} from "discord.js";

import { ARCHIVE_FORMATS } from "../../../Core/ArchiveManager.js";

export const ArchivesOptions = [
    {
        name: "fetch",
        description: "Fetch a saved archive.",
        type: ApplicationCommandOptionType.Subcommand,
        options: [
            {
                name: "server_id",
                description: "The server ID associated with the saved archive.",
                type: ApplicationCommandOptionType.String,
                required: false
            },
            {
                name: "format",
                description: "The format to use when exporting the archive (default: `JSON`).",
                type: ApplicationCommandOptionType.String,
                required: false,
                choices: ARCHIVE_FORMATS.map(format => ({
                    name: format.toUpperCase(),
                    value: format
                }))
            }
        ]
    },
    {
        name: "delete",
        description: "Delete a saved archive.",
        type: ApplicationCommandOptionType.Subcommand,
        options: [
            {
                name: "server_id",
                description: "The server ID associated with the saved archive.",
                type: ApplicationCommandOptionType.String,
                required: false
            }
        ]
    }
] satisfies ApplicationCommandOptionData[];
