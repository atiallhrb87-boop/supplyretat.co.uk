export type FormType = 'contact' | 'order' | 'coa_request' | 'calculator' | 'quick_inquiry' | 'newsletter';

export interface InboxMessage {
  id: string;
  to: string; // support@supplyretat.co.uk
  fromName: string;
  fromEmail: string;
  phone?: string;
  institution?: string;
  subject: string;
  formType: FormType;
  bodyText: string;
  bodyHtml?: string;
  metadata?: Record<string, any>;
  createdAt: string;
  read: boolean;
  starred?: boolean;
  dispatchedToZoho: boolean;
  zohoStatus: 'sent' | 'queued' | 'simulated' | 'error';
  zohoDetails?: string;
}

export interface FormSubmissionPayload {
  formType: FormType;
  name: string;
  email: string;
  phone?: string;
  institution?: string;
  subject?: string;
  message?: string;
  compoundInterest?: string;
  metadata?: Record<string, any>;
}
