import { SlashCommandBuilder } from 'discord.js';
import { createEmbed } from '../utils/embed.js';

function parseTime(input) {
  const match = input.match(/^(\d+)(s|m|h)$/);
  if (!match) return null;

  const value = parseInt(match[1]);
  const unit = match[2];

  const multipliers = { s: 1000, m: 60000, h: 3600000 };
  return value * multipliers[unit];
}

export const data = new SlashCommandBuilder()
  .setName('remind')
  .setDescription('Set a reminder')
  .addStringOption((option) =>
    option
      .setName('time')
      .setDescription('Time until reminder (e.g., 10s, 5m, 1h)')
      .setRequired(true)
  )
  .addStringOption((option) =>
    option
      .setName('message')
      .setDescription('Reminder message')
      .setRequired(true)
  );

export async function execute(interaction) {
  const timeInput = interaction.options.getString('time');
  const message = interaction.options.getString('message');
  const ms = parseTime(timeInput);

  if (!ms) {
    await interaction.reply({
      content: 'Invalid time format. Use: `10s`, `5m`, or `1h`',
      ephemeral: true,
    });
    return;
  }

  if (ms > 86400000) {
    await interaction.reply({
      content: 'Maximum reminder time is 24 hours.',
      ephemeral: true,
    });
    return;
  }

  await interaction.reply({
    content: `Reminder set for **${timeInput}** from now.`,
    ephemeral: true,
  });

  setTimeout(async () => {
    const embed = createEmbed({
      title: 'Reminder',
      description: message,
      footer: `Requested ${timeInput} ago`,
    });

    await interaction.followUp({
      content: `<@${interaction.user.id}>`,
      embeds: [embed],
    });
  }, ms);
}
