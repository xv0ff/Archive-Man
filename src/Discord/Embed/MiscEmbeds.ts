import { createBaseEmbed } from "./EmbedHelpers.js";

export const makeMiscEmbeds = () => ({
    makeBotNoPermissions: () =>
        createBaseEmbed()
            .setTitle("Error")
            .setDescription("Bot permissions insufficient to perform this action. Required permission: `ADMINISTRATOR`."),

    makeUserNoPermissions: () =>
        createBaseEmbed()
            .setTitle("Error")
            .setDescription("User permissions insufficient to perform this action. Required permission: `ADMINISTRATOR`.")
});
