import { Client, GatewayIntentBits, Collection } from 'discord.js';
import { config } from 'dotenv';
import { readdir } from 'fs/promises';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { logger } from './utils/logger.js';

config();

const __dirname = dirname(fileURLToPath(import.meta.url));

const client = new Client({
  intents: [GatewayIntentBits.Guilds],
});

client.commands = new Collection();

async function loadCommands() {
  const commandsPath = join(__dirname, 'commands');
  const files = await readdir(commandsPath);

  for (const file of files.filter((f) => f.endsWith('.js'))) {
    const command = await import(`./commands/${file}`);
    client.commands.set(command.data.name, command);
    logger.info(`Loaded command: ${command.data.name}`);
  }
}

async function loadEvents() {
  const eventsPath = join(__dirname, 'events');
  const files = await readdir(eventsPath);

  for (const file of files.filter((f) => f.endsWith('.js'))) {
    const event = await import(`./events/${file}`);
    if (event.once) {
      client.once(event.name, (...args) => event.execute(...args));
    } else {
      client.on(event.name, (...args) => event.execute(...args));
    }
    logger.info(`Loaded event: ${event.name}`);
  }
}

async function main() {
  await loadCommands();
  await loadEvents();
  await client.login(process.env.DISCORD_TOKEN);
}

main().catch((error) => {
  logger.error('Failed to start bot:', error);
  process.exit(1);
});
