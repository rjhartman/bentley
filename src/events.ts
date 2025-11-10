import {
  Collection,
  Guild,
  GuildScheduledEvent,
  GuildScheduledEventStatus,
} from "discord.js";
import { EventStatus, PrismaClient } from "../generated/prisma/client.ts";

/**
 * A mapping from Discord's event enums to our enums.
 */
const EVENT_STATUS_MAP: Readonly<
  Record<GuildScheduledEventStatus, EventStatus>
> = Object.freeze({
  [GuildScheduledEventStatus.Scheduled]: EventStatus.SCHEDULED,
  [GuildScheduledEventStatus.Active]: EventStatus.ACTIVE,
  [GuildScheduledEventStatus.Canceled]: EventStatus.CANCELED,
  [GuildScheduledEventStatus.Completed]: EventStatus.COMPLETED,
});

/**
 * Returns scheduled events from a guild.
 * @param guild The guild to retrieve events from.
 */
export async function getScheduledEvents(
  guild: Guild
): Promise<Collection<string, GuildScheduledEvent>> {
  const events = guild.scheduledEvents.cache;
  if (events.size > 0) {
    return events;
  }

  console.info("Cache contained no events. Fetching instead.");
  return await guild.scheduledEvents.fetch();
}

/**
 * Inserts or updates an event to our database.
 * @param event   The event to upsert.
 * @param client  The database client.
 */
export async function upsertEvent(
  event: GuildScheduledEvent,
  client: PrismaClient
) {
  const record = {
    id: event.id,
    name: event.name,
    startTime: event.scheduledStartAt,
    status: EVENT_STATUS_MAP[event.status],
  };
  await client.event.upsert({
    create: record,
    update: record,
    where: { id: event.id },
  });
}
