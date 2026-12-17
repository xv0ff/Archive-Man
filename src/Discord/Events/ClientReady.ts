import { Pool } from "pg";
import { ActivityType } from "discord.js";

import type { EventHandler } from "./EventHandler.js";
import type { ArchiveManClient } from "../ArchiveManClient.js";

import { Config } from "../../Config.js";
import { loadCommands } from "../Commands/CommandLoader.js";
import { Database } from "../Database/Database.js";
import { startServer } from "../../Server/Server.js";
import { Logger } from "../../Util/Util.js";

export default {
    execute: async (rclient: ArchiveManClient<true>) => {
        try {
            const pool = new Pool({
                database: Config.POSTGRESQL_DB,
                user: Config.POSTGRESQL_USER,
                password: Config.POSTGRESQL_PASSWORD,
                host: Config.POSTGRESQL_HOST,
                port: Config.POSTGRESQL_PORT,
                max: Config.POSTGRESQL_POOL_MAX
            });

            rclient.commands = await loadCommands(rclient);
            rclient.database = new Database(pool);

            // await rclient.database.resetSchema();
            await rclient.database.initialize();
            await startServer(rclient);

            Logger.success(`Logged in as ${rclient.user.tag}.`);
        } catch (err) {
            Logger.error(`Failed to initialize Archive Man: ${err}.`);
            return;
        }

        rclient.user.setActivity({
            name: "/help | Archiving servers",
            type: ActivityType.Streaming,
            url: "https://www.twitch.tv/doggie"
        });
    }
} as EventHandler;
