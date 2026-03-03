import { jest } from '@jest/globals';

jest.unstable_mockModule('discord.js', () => ({
  SlashCommandBuilder: class {
    setName(n) { this.name = n; return this; }
    setDescription() { return this; }
  },
}));

const { execute } = await import('../../src/commands/ping.js');

describe('/ping command', () => {
  it('should reply with latency information', async () => {
    const mockReply = jest.fn().mockResolvedValue({
      createdTimestamp: 1000,
    });
    const mockEditReply = jest.fn();

    const interaction = {
      createdTimestamp: 990,
      reply: mockReply,
      editReply: mockEditReply,
      client: { ws: { ping: 45 } },
    };

    await execute(interaction);

    expect(mockReply).toHaveBeenCalledWith({
      content: 'Pinging...',
      fetchReply: true,
    });
    expect(mockEditReply).toHaveBeenCalledWith(
      expect.stringContaining('Pong!')
    );
  });
});
