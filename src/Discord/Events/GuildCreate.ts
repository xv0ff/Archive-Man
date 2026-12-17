import type { Guild } from "discord.js";

import type { EventHandler } from "./EventHandler.js";
import type { ArchiveManClient } from "../ArchiveManClient.js";

export default {
    execute: async (guild: Guild) => {
        const gclient = guild.client as ArchiveManClient;
        const embed = gclient.embeds.makeGuildCreate();
        const owner = await guild.fetchOwner();

        await owner.send({ embeds: [embed] });
    }
} as EventHandler;
