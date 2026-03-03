import { SlashCommandBuilder } from 'discord.js';
import { createEmbed } from '../utils/embed.js';

const MOCK_WEATHER = {
  sunny: { temp: 28, condition: 'Sunny', humidity: 40, wind: 12 },
  cloudy: { temp: 18, condition: 'Cloudy', humidity: 65, wind: 20 },
  rainy: { temp: 14, condition: 'Rainy', humidity: 85, wind: 25 },
};

function getWeather(city) {
  const hash = city.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
  const conditions = Object.keys(MOCK_WEATHER);
  return {
    city,
    ...MOCK_WEATHER[conditions[hash % conditions.length]],
  };
}

export const data = new SlashCommandBuilder()
  .setName('weather')
  .setDescription('Shows weather information for a city')
  .addStringOption((option) =>
    option.setName('city').setDescription('City name').setRequired(true)
  );

export async function execute(interaction) {
  const city = interaction.options.getString('city');
  const weather = getWeather(city);

  const embed = createEmbed({
    title: `Weather in ${weather.city}`,
    fields: [
      { name: 'Condition', value: weather.condition, inline: true },
      { name: 'Temperature', value: `${weather.temp}°C`, inline: true },
      { name: 'Humidity', value: `${weather.humidity}%`, inline: true },
      { name: 'Wind', value: `${weather.wind} km/h`, inline: true },
    ],
  });

  await interaction.reply({ embeds: [embed] });
}
