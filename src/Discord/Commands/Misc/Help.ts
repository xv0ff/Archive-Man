import {
    type ChatInputCommandInteraction,
    MessageFlags
} from "discord.js";

import type { Command } from "../Command.js";
import { HelpOptions } from "./Options/HelpOptions.js";
import { ArchiveManClient } from "../../ArchiveManClient.js";

export default {
    data: {
        name: "help",
        description: "Provides helpful information about Archive Man.",
        dmPermission: true,
        options: HelpOptions
    },
    execute: async (interaction: ChatInputCommandInteraction) => {
        let embed;

        const command_name = (interaction.options.getString("command") ?? "").toLowerCase();
        const iclient = interaction.client as ArchiveManClient;
        const command = iclient.commands.get(command_name);

        if (command) {
            embed = iclient.embeds.makeHelpCommand(command);
        } else if (!command_name) {
            embed = iclient.embeds.makeHelp(iclient.commands.values().toArray());
        } else {
            embed = iclient.embeds.makeHelpUnknownCommand();
        }

        interaction.reply({ embeds: [embed], flags: MessageFlags.Ephemeral });
    }
} satisfies Command;
