import type {
    AnyThreadChannel,
    EmbedBuilder,
    Guild,
    GuildBasedChannel,
    GuildEmoji,
    GuildMember,
    Role
} from "discord.js";

import type { Command } from "../Commands/Command.js";

export type EmbedFactory = (...args: any[]) => EmbedBuilder;

export interface EmbedFactories {
    makeHelp: (commands: readonly Command[]) => EmbedBuilder;
    makeHelpUnknownCommand: () => EmbedBuilder;
    makeHelpCommand: (command: Command) => EmbedBuilder;

    makeGuildCreate: () => EmbedBuilder;

    makeArchive: () => EmbedBuilder;
    makeArchiveNotInGuild: () => EmbedBuilder;
    makeArchiveWriteRoles: (roles: Role[]) => EmbedBuilder;
    makeArchiveWriteChannels: (channels: GuildBasedChannel[]) => EmbedBuilder;
    makeArchiveWriteThreads: (threads: AnyThreadChannel[]) => EmbedBuilder;
    makeArchiveWriteMembers: (members: GuildMember[]) => EmbedBuilder;
    makeArchiveWriteEmojis: (emojis: GuildEmoji[]) => EmbedBuilder;
    makeArchiveWriteGuild: (guild: Guild) => EmbedBuilder;
    makeArchiveWriteMessages: (messageCount: number) => EmbedBuilder;
    makeArchiveDone: (url: string, expiresAt: number) => EmbedBuilder;

    makeArchivesInvalidGuild: () => EmbedBuilder;
    makeArchivesDownload: (url: string, expiresAt: number) => EmbedBuilder;
    makeArchivesDeleteDone: (guildId: string) => EmbedBuilder;

    makeBotNoPermissions: () => EmbedBuilder;
    makeUserNoPermissions: () => EmbedBuilder;
}
