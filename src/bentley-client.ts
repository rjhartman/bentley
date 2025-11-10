import { Client, Events, GatewayIntentBits, Guild } from "discord.js";
import { getScheduledEvents, upsertEvent } from "./events.ts";
import { getGuild } from "./guilds.ts";

import { PrismaClient } from "../generated/prisma/client.ts";

/**
 * The Discord server's ID. You can get this by:
 * 1. Enabling Developer Mode in your user settings
 * 2. Right clicking the server's icon and clicking "Copy ID"
 *
 * Discord's API still calls these "guilds" from before they were called servers.
 */
const GUILD_ID = "960306361831415868";

export class BentleyClient {
  #discordClient: Client;
  #prismaClient: PrismaClient;
  #token: string;

  private ingestEvents = async (guild: Guild) => {
    const events = await getScheduledEvents(guild);
    for (const [_id, event] of events.entries()) {
      await upsertEvent(event, this.#prismaClient);
      console.log("Upserted event:", { status: event.status });
    }
  };

  private onReady = async (client: Client<true>) => {
    const guild = await getGuild(client, GUILD_ID);
    if (!guild) {
      console.error(`Could not find a guild with the ID ${GUILD_ID}.`);
      return;
    }
    await this.ingestEvents(guild);
  };

  constructor(token: string) {
    this.#token = token;
    this.#discordClient = new Client({
      intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildScheduledEvents,
      ],
    });

    this.#prismaClient = new PrismaClient();
    this.#discordClient.once(Events.ClientReady, this.onReady);
  }

  login() {
    this.#discordClient.login(this.#token);
  }
}
