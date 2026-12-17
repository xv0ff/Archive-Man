import type { Command } from "../Commands/Command.js";
import { createBaseEmbed, commandsToFields, optionsToFields } from "./EmbedHelpers.js";

export const makeHelpEmbeds = () => ({
    makeHelp: (commands: readonly Command[]) =>
        createBaseEmbed()
            .setTitle("Commands")
            .addFields(commandsToFields(commands)),

    makeHelpUnknownCommand: () =>
        createBaseEmbed()
            .setTitle("Error")
            .setDescription("Unknown command."),

    makeHelpCommand: (command: Command) =>
        createBaseEmbed()
            .setTitle(`Options - \`/${command.data.name}\``)
            .addFields(optionsToFields(command.data.options ?? []))
});
