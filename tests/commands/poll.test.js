import { jest } from '@jest/globals';

jest.unstable_mockModule('discord.js', () => ({
  SlashCommandBuilder: class {
    setName(n) { this.name = n; return this; }
    setDescription() { return this; }
    addStringOption(fn) { fn({ setName() { return this; }, setDescription() { return this; }, setRequired() { return this; } }); return this; }
  },
  EmbedBuilder: class {
    setColor() { return this; }
    setTitle() { return this; }
    setDescription() { return this; }
    addFields() { return this; }
    setFooter() { return this; }
    setTimestamp() { return this; }
  },
}));

const { execute } = await import('../../src/commands/poll.js');

describe('/poll command', () => {
  it('should reject polls with less than 2 options', async () => {
    const mockReply = jest.fn();
    const interaction = {
      options: {
        getString: (name) =>
          name === 'question' ? 'Favorite color?' : 'Blue',
      },
      reply: mockReply,
    };

    await execute(interaction);

    expect(mockReply).toHaveBeenCalledWith(
      expect.objectContaining({
        content: 'You need at least 2 options for a poll.',
        ephemeral: true,
      })
    );
  });

  it('should create a poll with reactions', async () => {
    const mockReact = jest.fn();
    const mockReply = jest.fn().mockResolvedValue({ react: mockReact });

    const interaction = {
      options: {
        getString: (name) =>
          name === 'question' ? 'Favorite color?' : 'Blue, Red, Green',
      },
      reply: mockReply,
      user: { displayName: 'TestUser' },
    };

    await execute(interaction);

    expect(mockReply).toHaveBeenCalledWith(
      expect.objectContaining({ fetchReply: true })
    );
    expect(mockReact).toHaveBeenCalledTimes(3);
  });
});
