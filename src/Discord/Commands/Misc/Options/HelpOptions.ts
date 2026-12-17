import {
    type ApplicationCommandOptionData,
    ApplicationCommandOptionType
} from "discord.js";

export const HelpOptions = [
    {
        name: "command",
        description: "Provides additional info about said command.",
        type: ApplicationCommandOptionType.String,
        required: false
    }
] satisfies ApplicationCommandOptionData[];
