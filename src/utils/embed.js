import { EmbedBuilder } from 'discord.js';

const DEFAULT_COLOR = 0x5865f2;

export function createEmbed({ title, description, fields, footer, color }) {
  const embed = new EmbedBuilder()
    .setColor(color || DEFAULT_COLOR)
    .setTimestamp();

  if (title) embed.setTitle(title);
  if (description) embed.setDescription(description);
  if (fields) embed.addFields(fields);
  if (footer) embed.setFooter({ text: footer });

  return embed;
}
