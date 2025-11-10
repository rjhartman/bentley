import { Guild } from "discord.js";
import { ClientReady } from "../util/types.ts";

/**
 * Gets a given guild, fetching if necessary.
 * @param client    The client to fetch a guild from.
 * @param guildId   The ID of the guild to fetch.
 * @returns         The fetched guild, or null if it did not exist.
 */
export async function getGuild(
  client: ClientReady,
  guildId: string
): Promise<Guild | null> {
  const guild = client.guilds.cache.get(guildId);
  if (guild) {
    return guild;
  }

  console.debug(`Guild "${guildId}" did not exist in cache. Fetching...`);
  return (await client.guilds.fetch(guildId)) ?? null;
}
