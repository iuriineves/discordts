import { Client } from "discord.js";
import events from "./events";
import config from "./config";

const client = new Client({
  intents: ["Guilds", "GuildMessages", "DirectMessages"],
});

Object.values(events).forEach((event) => {
  console.log(`Registering event: ${event.name}`);
  if (event.once) {
    client.once(event.name, (...args: any[]) => event.execute(...args));
  } else {
    client.on(event.name, (...args: any[]) => event.execute(...args));
  }
});

client.login(config.DISCORD_TOKEN);
