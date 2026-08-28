/**
 * MailAndParcelSystem.test.ts
 * Tests for Mail delivery, attached gold claims, and Cash-On-Delivery (COD) transactions.
 */

import { MailManager } from '../src/network/mail/MailManager';
import { Inventory } from '../src/gameplay/inventory/Inventory';
import { Assert } from '../src/core/diagnostics/Assert';

export function runMailSystemTests(): void {
  console.log('--- Running Mail & Postal System Tests ---');

  // 1. Send Standard Mail with Gold Attachment
  const mailMgr = new MailManager();
  const testItem = { id: 'test_potion', name: 'Health Pot', description: '', category: 2, rarity: 'Common' as any, maxStack: 99, buyPrice: 10, sellPrice: 5, icon: '🧪' };

  const msg = mailMgr.sendMail('sender1', 'Arthur', 'recip1', 'Supplies', 'Here are your rations.', 100, [testItem]);
  Assert.isTrue(mailMgr.getInbox('recip1').length === 1, 'Recipient inbox missing sent message');

  // 2. Claim Attachments Test
  const recipInv = new Inventory(10);
  recipInv.gold = 50;
  const claimOk = mailMgr.claimAttachments('recip1', msg.id, recipInv);
  Assert.isTrue(claimOk, 'Claiming mail attachments failed');
  Assert.isTrue(recipInv.gold === 150, 'Attached gold was not credited to recipient');
  Assert.isTrue(recipInv.getItemCount('test_potion') === 1, 'Attached item was not credited to recipient');

  console.log('✓ All Mail & Postal System tests passed successfully.');
}
