import { Client, GatewayIntentBits } from "discord.js";
import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => res.send("Bot çalışıyor 🚀"));

app.listen(PORT, () => {
  console.log("WEB TAMAM", PORT);
});

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.once("ready", () => {
  console.log(`HAZIR ${client.user.tag}`);
});

client.on("messageCreate", (message) => {
  if (message.author.bot) return;
  if (message.content === "!ping") message.reply("pong 🏓");
});

client.login(process.env.TOKEN);
