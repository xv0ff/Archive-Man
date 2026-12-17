import {
    type ChatInputCommandInteraction,
    type ChatInputApplicationCommandData,
    Collection
} from 'discord.js';

/** A Discord slash command module */
export type Command = {
    data: ChatInputApplicationCommandData;
    execute: (interaction: ChatInputCommandInteraction) => Promise<void>;
}

/** A collection of Discord slash commands */
export class CommandCollection extends Collection<string, Command> { }
