import { Client } from "discord.js";
import { Event } from "../types";

export default <Event<"clientReady">>{
  name: "clientReady",
  once: true,
  execute(client: Client) {
    console.log(`Logged in as ${client.user?.tag}`);
  },
};
