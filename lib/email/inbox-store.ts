import fs from 'fs';
import path from 'path';
import { InboxMessage } from './types';

const ZOHO_EMAIL = 'support@supplyretat.co.uk';
const BACKUP_FILE = path.join('/tmp', 'supplyretat-inbox.json');

// Initial seed messages so the mailbox starts ready with context
const SEED_MESSAGES: InboxMessage[] = [
  {
    id: 'msg-seed-01',
    to: ZOHO_EMAIL,
    fromName: 'Zoho Mail Service',
    fromEmail: 'mailer-daemon@zoho.eu',
    institution: 'Zoho Corporation',
    subject: 'Zoho Mail Connected: support@supplyretat.co.uk routing active',
    formType: 'quick_inquiry',
    bodyText: `Your Zoho Mail forwarding and in-app instant receiver are fully operational.\n\nDestination: ${ZOHO_EMAIL}\nDomain: supplyretat.co.uk\nIn-App Status: Online & Listening\n\nAll form submissions from SUPPLY-RETA (Contact, Requisition Orders, HPLC Batch Requests) will be delivered here instantly.`,
    createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    read: false,
    starred: true,
    dispatchedToZoho: true,
    zohoStatus: 'sent',
    zohoDetails: 'Zoho MX & In-App instant sync verified.',
  },
  {
    id: 'msg-seed-02',
    to: ZOHO_EMAIL,
    fromName: 'Dr. Marcus Vance',
    fromEmail: 'm.vance@cambridge-research.ac.uk',
    phone: '+44 7911 123456',
    institution: 'Cambridge Biomedical Research Hub',
    subject: 'Requisition Inquiry: Alluvi Retatrutide 40mg Pen (Batch ALV-40-2026A)',
    formType: 'contact',
    bodyText: `Dear SUPPLY-RETA Scientific Team,\n\nWe require expedited delivery of 4x Alluvi Retatrutide 40mg multi-dose injection pens for our in-vitro receptor binding study.\n\nPlease confirm same-day dispatch via Royal Mail Special Delivery Guaranteed by 1:00 PM in cold-chain insulated thermal packaging, along with the HPLC-MS chromatogram certificate.\n\nBest regards,\nDr. Marcus Vance\nLead Research Fellow`,
    metadata: {
      compoundInterest: 'Retatrutide 40mg Multi-Dose Pens',
      deliveryUrgency: 'Same-day 1PM',
      batchRequested: 'ALV-40-2026A',
    },
    createdAt: new Date(Date.now() - 1000 * 60 * 12).toISOString(),
    read: false,
    starred: false,
    dispatchedToZoho: true,
    zohoStatus: 'sent',
    zohoDetails: 'Dispatched to support@supplyretat.co.uk and saved to in-app inbox',
  },
];

class InboxStore {
  private messages: InboxMessage[] = [];

  constructor() {
    this.loadFromDisk();
  }

  private loadFromDisk() {
    try {
      if (fs.existsSync(BACKUP_FILE)) {
        const raw = fs.readFileSync(BACKUP_FILE, 'utf-8');
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          this.messages = parsed;
          return;
        }
      }
    } catch {
      // Fallback to seed
    }
    this.messages = [...SEED_MESSAGES];
    this.persistToDisk();
  }

  private persistToDisk() {
    try {
      fs.writeFileSync(BACKUP_FILE, JSON.stringify(this.messages, null, 2), 'utf-8');
    } catch {
      // Ignore write errors in ephemeral environments
    }
  }

  public getMessages(): InboxMessage[] {
    return [...this.messages].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  public getMessageById(id: string): InboxMessage | undefined {
    return this.messages.find((m) => m.id === id);
  }

  public addMessage(
    payload: Omit<InboxMessage, 'id' | 'createdAt' | 'read' | 'to'> & { to?: string }
  ): InboxMessage {
    const newMessage: InboxMessage = {
      ...payload,
      id: `msg-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      to: ZOHO_EMAIL,
      createdAt: new Date().toISOString(),
      read: false,
      starred: false,
    };

    this.messages.unshift(newMessage);
    this.persistToDisk();
    return newMessage;
  }

  public markAsRead(id: string): boolean {
    const msg = this.messages.find((m) => m.id === id);
    if (msg) {
      msg.read = true;
      this.persistToDisk();
      return true;
    }
    return false;
  }

  public toggleStarred(id: string): boolean {
    const msg = this.messages.find((m) => m.id === id);
    if (msg) {
      msg.starred = !msg.starred;
      this.persistToDisk();
      return true;
    }
    return false;
  }

  public markAllAsRead(): void {
    this.messages.forEach((m) => {
      m.read = true;
    });
    this.persistToDisk();
  }

  public deleteMessage(id: string): boolean {
    const initLen = this.messages.length;
    this.messages = this.messages.filter((m) => m.id !== id);
    if (this.messages.length !== initLen) {
      this.persistToDisk();
      return true;
    }
    return false;
  }

  public getUnreadCount(): number {
    return this.messages.filter((m) => !m.read).length;
  }
}

// Global singleton across Next.js API route invocations
const globalForInbox = globalThis as unknown as { supplyretatInboxStore?: InboxStore };
export const inboxStore = globalForInbox.supplyretatInboxStore ?? new InboxStore();
if (process.env.NODE_ENV !== 'production') {
  globalForInbox.supplyretatInboxStore = inboxStore;
}

export { ZOHO_EMAIL };
