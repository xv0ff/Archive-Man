import type { Interaction } from "discord.js";

import type { EventHandler } from "./EventHandler.js";
import type { ArchiveManClient } from "../ArchiveManClient.js";

export default {
    execute: async (interaction: Interaction) => {
        if (!interaction.isChatInputCommand()) return;
    
        const iclient = interaction.client as ArchiveManClient;
        const command = iclient.commands.get(interaction.commandName);

        if (!command) return;
    
        command.execute(interaction);
    }
} as EventHandler;
