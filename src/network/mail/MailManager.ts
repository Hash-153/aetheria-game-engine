/**
 * MailManager.ts
 * In-Game Mailbox, Attached Item Delivery, and Cash-On-Delivery (COD) Postal System.
 */

import { ItemDefinition } from '../../gameplay/inventory/Item';
import { Inventory } from '../../gameplay/inventory/Inventory';

export interface MailMessage {
  id: string;
  senderId: string;
  senderName: string;
  recipientId: string;
  subject: string;
  body: string;
  attachedGold: number;
  attachedItems: ItemDefinition[];
  codAmount: number; // Cash On Delivery
  sentAt: number;
  expiresAt: number;
  isRead: boolean;
}

export class MailManager {
  private mailboxes = new Map<string, MailMessage[]>();

  public sendMail(
    senderId: string,
    senderName: string,
    recipientId: string,
    subject: string,
    body: string,
    attachedGold: number = 0,
    attachedItems: ItemDefinition[] = [],
    codAmount: number = 0
  ): MailMessage {
    const msg: MailMessage = {
      id: 'mail_' + Math.random().toString(36).substr(2, 9),
      senderId,
      senderName,
      recipientId,
      subject,
      body,
      attachedGold,
      attachedItems,
      codAmount,
      sentAt: Date.now(),
      expiresAt: Date.now() + 30 * 24 * 3600 * 1000, // 30 days
      isRead: false
    };

    if (!this.mailboxes.has(recipientId)) {
      this.mailboxes.set(recipientId, []);
    }
    this.mailboxes.get(recipientId)!.push(msg);

    return msg;
  }

  public getInbox(recipientId: string): MailMessage[] {
    return this.mailboxes.get(recipientId) || [];
  }

  public claimAttachments(recipientId: string, mailId: string, recipientInv: Inventory): boolean {
    const inbox = this.getInbox(recipientId);
    const mail = inbox.find(m => m.id === mailId);
    if (!mail) return false;

    // If COD, check if recipient can afford
    if (mail.codAmount > 0) {
      if (recipientInv.gold < mail.codAmount) return false;
      recipientInv.gold -= mail.codAmount;
      mail.codAmount = 0;
    }

    if (mail.attachedGold > 0) {
      recipientInv.gold += mail.attachedGold;
      mail.attachedGold = 0;
    }

    for (const item of mail.attachedItems) {
      recipientInv.addItem(item, 1);
    }
    mail.attachedItems = [];

    return true;
  }
}
