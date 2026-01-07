import { Client } from "discord.js";
import commands from "../commands";
import { Event } from "../types";

export default <Event<"interactionCreate">>{
  name: "interactionCreate",
  once: false,
  execute(interaction: any) {
    if (!interaction.isCommand()) {
      return;
    }
    const { commandName } = interaction;
    if (commands[commandName as keyof typeof commands]) {
      commands[commandName as keyof typeof commands].execute(interaction);
    }
  },
};
