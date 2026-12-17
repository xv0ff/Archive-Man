import type { Guild } from "discord.js";

import type { EventHandler } from "./EventHandler.js";
import type { ArchiveManClient } from "../ArchiveManClient.js";

export default {
    execute: async (guild: Guild) => {
        const gclient = guild.client as ArchiveManClient;

        gclient.database.dropGuild(guild.id);
    }
} as EventHandler;
