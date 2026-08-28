/**
 * ChatSystem.ts
 * Real-time Multiplayer Chat System with Global, Party, Guild, and Whisper Channels.
 */

export enum ChatChannel {
  GLOBAL = 'Global',
  PARTY = 'Party',
  GUILD = 'Guild',
  WHISPER = 'Whisper',
  SYSTEM = 'System'
}

export interface ChatMessage {
  id: string;
  sender: string;
  channel: ChatChannel;
  text: string;
  timestamp: number;
  recipient?: string;
}

export class ChatSystem {
  public messages: ChatMessage[] = [];
  public mutedUsers = new Set<string>();

  public sendMessage(sender: string, channel: ChatChannel, text: string, recipient?: string): ChatMessage | null {
    if (this.mutedUsers.has(sender)) return null;

    const msg: ChatMessage = {
      id: 'msg_' + Math.random().toString(36).substr(2, 9),
      sender,
      channel,
      text,
      timestamp: Date.now(),
      recipient
    };

    this.messages.push(msg);
    return msg;
  }

  public getChannelMessages(channel: ChatChannel): ChatMessage[] {
    return this.messages.filter(m => m.channel === channel || m.channel === ChatChannel.SYSTEM);
  }
}
