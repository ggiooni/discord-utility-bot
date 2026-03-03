import { jest } from '@jest/globals';

const mockSetColor = jest.fn().mockReturnThis();
const mockSetTitle = jest.fn().mockReturnThis();
const mockSetDescription = jest.fn().mockReturnThis();
const mockAddFields = jest.fn().mockReturnThis();
const mockSetFooter = jest.fn().mockReturnThis();
const mockSetTimestamp = jest.fn().mockReturnThis();

jest.unstable_mockModule('discord.js', () => ({
  EmbedBuilder: class {
    setColor = mockSetColor;
    setTitle = mockSetTitle;
    setDescription = mockSetDescription;
    addFields = mockAddFields;
    setFooter = mockSetFooter;
    setTimestamp = mockSetTimestamp;
  },
}));

const { createEmbed } = await import('../../src/utils/embed.js');

describe('createEmbed', () => {
  beforeEach(() => jest.clearAllMocks());

  it('should create an embed with title', () => {
    createEmbed({ title: 'Test Title' });
    expect(mockSetTitle).toHaveBeenCalledWith('Test Title');
    expect(mockSetColor).toHaveBeenCalled();
    expect(mockSetTimestamp).toHaveBeenCalled();
  });

  it('should add fields when provided', () => {
    const fields = [{ name: 'Field', value: 'Value' }];
    createEmbed({ fields });
    expect(mockAddFields).toHaveBeenCalledWith(fields);
  });

  it('should set footer when provided', () => {
    createEmbed({ footer: 'Footer text' });
    expect(mockSetFooter).toHaveBeenCalledWith({ text: 'Footer text' });
  });
});
