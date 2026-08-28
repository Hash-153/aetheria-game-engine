/**
 * ChatChannelsAndModeration.test.ts
 * Tests for Multi-channel chat routing, Anti-spam flood rate limits, and Word censorship.
 */

import { ChannelModerationSystem } from '../src/network/chat_channels/ChannelModerationSystem';
import { Assert } from '../src/core/diagnostics/Assert';

export function runChatChannelTests(): void {
  console.log('--- Running Chat Channels & Moderation Tests ---');

  // 1. Normal Chat Message Test
  const chat = new ChannelModerationSystem();
  const m1 = chat.postMessage('p1', 'Arthur', '/world', 'Hello adventurers!');
  Assert.isTrue(m1.success && m1.cleanedMessage?.content === 'Hello adventurers!', 'Normal chat message posting failed');

  // 2. Censorship Word Filter Test
  const m2 = chat.postMessage('p1', 'Arthur', '/trade', 'Selling items, not a scam, no freegold here!');
  Assert.isTrue(m2.success, 'Censored message failed to post');
  Assert.isTrue(m2.cleanedMessage?.content.includes('****'), 'Toxic/banned words were not replaced with asterisks');

  // 3. Spam Flood Rate Limiting Test (4 messages in rapid succession)
  chat.postMessage('p2', 'Spammer', '/world', 'Msg 1');
  chat.postMessage('p2', 'Spammer', '/world', 'Msg 2');
  chat.postMessage('p2', 'Spammer', '/world', 'Msg 3');
  const mSpam = chat.postMessage('p2', 'Spammer', '/world', 'Msg 4');
  Assert.isTrue(!mSpam.success && mSpam.errorReason === 'SPAM_RATE_LIMIT', 'Chat spam rate limiter failed to block rapid flooding');

  console.log('✓ All Chat Channels & Moderation tests passed successfully.');
}
