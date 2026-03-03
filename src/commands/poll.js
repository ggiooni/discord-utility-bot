import { SlashCommandBuilder } from 'discord.js';
import { createEmbed } from '../utils/embed.js';

const EMOJI_NUMBERS = ['1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣'];

export const data = new SlashCommandBuilder()
  .setName('poll')
  .setDescription('Create a poll')
  .addStringOption((option) =>
    option
      .setName('question')
      .setDescription('The poll question')
      .setRequired(true)
  )
  .addStringOption((option) =>
    option
      .setName('options')
      .setDescription('Poll options separated by commas (max 5)')
      .setRequired(true)
  );

export async function execute(interaction) {
  const question = interaction.options.getString('question');
  const options = interaction.options
    .getString('options')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean)
    .slice(0, 5);

  if (options.length < 2) {
    await interaction.reply({
      content: 'You need at least 2 options for a poll.',
      ephemeral: true,
    });
    return;
  }

  const description = options
    .map((option, i) => `${EMOJI_NUMBERS[i]} ${option}`)
    .join('\n');

  const embed = createEmbed({
    title: `Poll: ${question}`,
    description,
    footer: `Poll by ${interaction.user.displayName}`,
  });

  const message = await interaction.reply({ embeds: [embed], fetchReply: true });

  for (let i = 0; i < options.length; i++) {
    await message.react(EMOJI_NUMBERS[i]);
  }
}
