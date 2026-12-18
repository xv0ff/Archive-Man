import {
    type ChatInputCommandInteraction,
    MessageFlags,
    PermissionFlagsBits
} from "discord.js";

import type { Command } from "../Command.js";
import type { ArchiveManClient } from "../../ArchiveManClient.js";
import type { ArchiveFormat } from "../../Core/ArchiveManager.js";
import { ArchivesOptions } from "./Options/ArchivesOptions.js";
import { ArchiveManager } from "../../Core/ArchiveManager.js";

export default {
    data: {
        name: "archives",
        description: "Manage saved archives.",
        dmPermission: true,
        options: ArchivesOptions
    },
    execute: async (interaction: ChatInputCommandInteraction) => {
        const options = interaction.options;
        const iclient = interaction.client as ArchiveManClient;

        const subcommand = options.getSubcommand();
        const guildId = options.getString("server_id") ?? interaction.guildId;
        const format = options.getString("format") ?? "html";

        const guild = guildId ? await iclient.guilds.fetch(guildId) : null;

        if (!guild) {
            const embed = iclient.embeds.makeArchivesInvalidGuild();
            await interaction.reply({ embeds: [embed], flags: MessageFlags.Ephemeral });

            return;
        }

        const user = await guild.members.fetch(interaction.user);
        const isAdmin = user.permissions.has(PermissionFlagsBits.Administrator);
        
        if (!isAdmin) {
            const embed = iclient.embeds.makeUserNoPermissions();
            await interaction.reply({ embeds: [embed], flags: MessageFlags.Ephemeral });

            return;
        }

        const manager = new ArchiveManager(guild, iclient, interaction.user);

        switch (subcommand) {
            case "fetch": {
                const { auth, url } = await manager.fetchArchive(format as ArchiveFormat);
                const embed = iclient.embeds.makeArchivesDownload(url, auth.expires_at);
                await interaction.user.send({ embeds: [embed] });
                break;
            }

            case "delete": {
                await manager.deleteArchive();
                const embed = iclient.embeds.makeArchivesDeleteDone(guild.id);
                await interaction.user.send({ embeds: [embed] });
                break;
            }
        }
    }
} satisfies Command;
