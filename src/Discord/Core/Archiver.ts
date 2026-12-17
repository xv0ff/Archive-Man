import {
    type Guild,
    type GuildTextBasedChannel,
    type GuildBasedChannel,
    type EmbedBuilder,
    type User,
    type Message,
    Collection,
    ChannelType
} from "discord.js";

import type { ArchiveManClient } from "../ArchiveManClient.js";

export class Archiver {
    private channels: GuildBasedChannel[] = [];

    constructor(
        private readonly guild: Guild,
        private readonly iclient: ArchiveManClient,
        private readonly user: User | null
    ) { }

    public async archiveGuild(): Promise<void> {
        const embed = this.iclient.embeds.makeArchiveWriteGuild(this.guild);

        await this.iclient.database.writeGuild(this.guild);
        await this.sendMessage(embed);
    }

    public async archiveMembers(limit: number): Promise<void> {
        const members = (await this.guild.members.fetch({ limit })).values().toArray();
        const embed = this.iclient.embeds.makeArchiveWriteMembers(members);

        await this.iclient.database.writeMembers(members);
        await this.sendMessage(embed);
    }

    public async archiveEmojis(): Promise<void> {
        const emojis = (await this.guild.emojis.fetch()).values().toArray();
        const embed = this.iclient.embeds.makeArchiveWriteEmojis(emojis);

        await this.iclient.database.writeEmojis(emojis);
        await this.sendMessage(embed);
    }

    public async archiveRoles(): Promise<void> {
        const roles = (await this.guild.roles.fetch()).values().toArray();
        const embed = this.iclient.embeds.makeArchiveWriteRoles(roles);

        await this.iclient.database.writeRoles(roles);
        await this.sendMessage(embed);
    }

    public async archiveChannels(included: string[], excluded: string[]): Promise<void> {
        const channels = Archiver.filterFromCollection(
            (await this.guild.channels.fetch()).filter(channel => channel !== null),
            included,
            excluded
        );

        const nonCategoryChannels = channels.filter(({ type }) => type !== ChannelType.GuildCategory);
        const embed = this.iclient.embeds.makeArchiveWriteChannels(nonCategoryChannels);

        await this.iclient.database.writeChannels(channels);
        await this.sendMessage(embed);

        this.channels.push(...nonCategoryChannels);
    }

    public async archiveThreads(included: string[], excluded: string[]): Promise<void> {
        const channels = (await this.guild.channels.fetch())
            .filter(channel => channel !== null && "threads" in channel);

        const results = await Promise.all(channels.map(async (channel) => {
            const [active, publicArchived, privateArchived] = await Promise.all([
                channel.threads.fetchActive(),
                channel.threads.fetchArchived({ type: "public", fetchAll: true }),
                channel.threads.fetchArchived({ type: "private", fetchAll: true })
            ]);

            return [...active.threads, ...publicArchived.threads, ...privateArchived.threads];
        }));

        const threads = Archiver.filterFromCollection(
            new Collection(results.flat()),
            included,
            excluded
        );

        const embed = this.iclient.embeds.makeArchiveWriteThreads(threads);

        await this.iclient.database.writeThreads(threads);
        await this.sendMessage(embed);

        this.channels.push(...threads);
    }

    public async archiveMessages(maxMessages: number): Promise<void> {
        let totalMessageCount = 0;

        const embed = this.iclient.embeds.makeArchiveWriteMessages(totalMessageCount);
        const message = await this.sendMessage(embed);

        const updateMessage = () => {
            const newEmbed = this.iclient.embeds.makeArchiveWriteMessages(totalMessageCount);
            return this.editMessage(message, newEmbed);
        };

        const interval = setInterval(updateMessage, 10_000);

        try {
            const channels = this.channels.filter(channel => channel.isTextBased());

            for (const channel of channels) {
                const messages = await Archiver.fetchMessages(
                    channel,
                    maxMessages,
                    messageCount => totalMessageCount += messageCount
                );

                await this.iclient.database.writeMessages(messages);
            }
        } finally {
            clearInterval(interval);
            await updateMessage();
        }
    }

    private static filterFromCollection<T>(
        collection: Collection<string, T>,
        include: string[] = [],
        exclude: string[] = []
    ): T[] {
        const excludedSet = new Set(exclude);
        const source = include.length ? include : [...collection.keys()];

        return source
            .filter(id => collection.has(id) && !excludedSet.has(id))
            .map(id => collection.get(id)!);
    }

    private static async fetchMessages(
        channel: GuildTextBasedChannel,
        maxMessages: number,
        callback: (messageCount: number) => void
    ): Promise<Message[]> {
        const messages: Message[] = [];
        let before: string | undefined;

        while (messages.length < maxMessages) {
            const fetched = await channel.messages.fetch({
                limit: Math.min(100, maxMessages - messages.length),
                before
            });

            if (fetched.size === 0) break;

            for (const message of fetched.values()) {
                if (messages.length >= maxMessages) break;
                messages.push(message);
            }

            before = messages[messages.length - 1].id;
            callback(messages.length);
        }

        return messages;
    }

    private async sendMessage(embed: EmbedBuilder) {
        return this.user?.send({ embeds: [embed] }).catch(() => { });
    }

    private async editMessage(message: Message | void, embed: EmbedBuilder) {
        return message?.edit({ embeds: [embed] }).catch(() => { });
    }
}
