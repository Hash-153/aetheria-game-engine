/**
 * ChannelModerationSystem.ts
 * Multi-Channel Chat System, Anti-Spam Rate Limiters, and Word Censorship Filtering.
 */

export type ChannelName = '/world' | '/trade' | '/guild' | '/party' | '/yell';

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  channel: ChannelName;
  content: string;
  timestamp: number;
}

export class ChannelModerationSystem {
  private messageHistory = new Map<string, number[]>(); // senderId -> timestamps
  private bannedWords = ['scam', 'freegold', 'cheatbot', 'ganknoob'];

  public postMessage(
    senderId: string,
    senderName: string,
    channel: ChannelName,
    text: string
  ): { success: boolean; errorReason?: string; cleanedMessage?: ChatMessage } {
    const now = Date.now();

    // 1. Anti-Spam Flood Check (Max 3 messages per 5 seconds)
    if (!this.messageHistory.has(senderId)) {
      this.messageHistory.set(senderId, []);
    }

    const timestamps = this.messageHistory.get(senderId)!;
    const recent = timestamps.filter(t => now - t < 5000);

    if (recent.length >= 3) {
      return { success: false, errorReason: 'SPAM_RATE_LIMIT' };
    }

    recent.push(now);
    this.messageHistory.set(senderId, recent);

    // 2. Toxic Word Censorship Filter
    let cleaned = text;
    for (const bad of this.bannedWords) {
      const regex = new RegExp(bad, 'gi');
      cleaned = cleaned.replace(regex, '****');
    }

    const msg: ChatMessage = {
      id: 'chat_' + Math.random().toString(36).substr(2, 9),
      senderId,
      senderName,
      channel,
      content: cleaned,
      timestamp: now
    };

    return { success: true, cleanedMessage: msg };
  }
}
