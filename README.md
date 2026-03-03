# Discord Utility Bot

[![CI](https://github.com/ggiooni/discord-utility-bot/actions/workflows/ci.yml/badge.svg)](https://github.com/ggiooni/discord-utility-bot/actions/workflows/ci.yml)

A Discord bot built with discord.js v14 featuring useful utility slash commands.

## Features

- Slash commands with Discord's built-in command system
- Modular command and event handler architecture
- Embedded rich responses
- Easy to extend with new commands

## Commands

| Command | Description | Example |
|---------|-------------|---------|
| `/ping` | Shows bot and API latency | `/ping` |
| `/weather` | Shows weather for a city | `/weather city:London` |
| `/poll` | Creates an interactive poll | `/poll question:Favorite? options:JS, Python, Go` |
| `/remind` | Sets a timed reminder | `/remind time:5m message:Check the oven` |

## Prerequisites

- Node.js 18+
- A Discord bot token ([Discord Developer Portal](https://discord.com/developers/applications))

## Setup

1. Clone the repository:
```bash
git clone https://github.com/ggiooni/discord-utility-bot.git
cd discord-utility-bot
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file from the example:
```bash
cp .env.example .env
```

4. Fill in your bot credentials in `.env`:
```
DISCORD_TOKEN=your_token_here
CLIENT_ID=your_client_id_here
GUILD_ID=your_guild_id_here
```

5. Start the bot:
```bash
npm start
```

For development with auto-restart:
```bash
npm run dev
```

## Project Structure

```
src/
├── index.js              # Bot entry point, loads commands and events
├── commands/
│   ├── ping.js           # Latency check command
│   ├── weather.js        # Weather information command
│   ├── poll.js           # Poll creation command
│   └── remind.js         # Reminder command
├── events/
│   ├── ready.js          # Bot ready event handler
│   └── interactionCreate.js  # Command interaction handler
└── utils/
    ├── logger.js         # Logging utility
    └── embed.js          # Embed builder helper
```

## Adding New Commands

Create a new file in `src/commands/`:

```js
import { SlashCommandBuilder } from 'discord.js';

export const data = new SlashCommandBuilder()
  .setName('hello')
  .setDescription('Says hello');

export async function execute(interaction) {
  await interaction.reply('Hello!');
}
```

The bot automatically loads all `.js` files from the `commands/` directory.

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/new-command`)
3. Commit your changes (`git commit -m 'Add new command'`)
4. Push to the branch (`git push origin feature/new-command`)
5. Open a Pull Request

## License

[MIT](LICENSE)

## Author

**Nicolas Boggioni Troncoso** - [GitHub](https://github.com/ggiooni)
