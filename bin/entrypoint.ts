import dotenv from "dotenv";
import process from "node:process";
import { BentleyClient } from "../src/bentley-client.ts";

dotenv.config();

const TOKEN = process.env.DISCORD_TOKEN?.trim();
if (typeof TOKEN !== "string" || !TOKEN) {
  console.error("Please provide a valid Discord token.");
  Deno.exit(1);
}

const client = new BentleyClient(TOKEN);
client.login();
