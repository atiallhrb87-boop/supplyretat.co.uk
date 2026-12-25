import { NextRequest, NextResponse } from 'next/server';
import { processAndDeliverEmail } from '@/lib/email/mailer';
import { FormSubmissionPayload, FormType } from '@/lib/email/types';
import { ZOHO_EMAIL } from '@/lib/email/inbox-store';

const ALLOWED_FORM_TYPES: FormType[] = [
  'contact',
  'order',
  'coa_request',
  'calculator',
  'quick_inquiry',
  'newsletter',
];

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const name = typeof body?.name === 'string' ? body.name.trim() : '';
    const email = typeof body?.email === 'string' ? body.email.trim() : '';

    if (!name || !email) {
      return NextResponse.json(
        { success: false, emailSent: false, error: 'Name and email are required fields.' },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { success: false, emailSent: false, error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    const rawFormType = typeof body?.formType === 'string' ? body.formType : 'contact';
    const formType: FormType = ALLOWED_FORM_TYPES.includes(rawFormType as FormType)
      ? (rawFormType as FormType)
      : 'contact';

    const payload: FormSubmissionPayload = {
      formType,
      name,
      email,
      phone: body.phone ? String(body.phone).trim() : undefined,
      institution: body.institution ? String(body.institution).trim() : undefined,
      subject: body.subject ? String(body.subject).trim() : undefined,
      message: body.message ? String(body.message).trim() : undefined,
      compoundInterest: body.compoundInterest ? String(body.compoundInterest).trim() : undefined,
      metadata: body.metadata && typeof body.metadata === 'object' ? body.metadata : undefined,
    };

    const deliveredMessage = await processAndDeliverEmail(payload);
    const emailSent = deliveredMessage.dispatchedToZoho && deliveredMessage.zohoStatus === 'sent';
    const destination = process.env.ZOHO_MAIL_TO || ZOHO_EMAIL;

    if (!emailSent) {
      return NextResponse.json(
        {
          success: false,
          emailSent: false,
          zohoStatus: deliveredMessage.zohoStatus,
          error: deliveredMessage.zohoDetails || 'Zoho Mail delivery failed.',
          message: deliveredMessage,
          destination,
          timestamp: deliveredMessage.createdAt,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      emailSent: true,
      zohoStatus: deliveredMessage.zohoStatus,
      message: deliveredMessage,
      destination,
      timestamp: deliveredMessage.createdAt,
      feedback: `Sent to ${destination} via Zoho Mail.`,
    });
  } catch (error: any) {
    console.error('Error processing form submission:', error);
    return NextResponse.json(
      {
        success: false,
        emailSent: false,
        error: error?.message || 'Failed to submit form.',
      },
      { status: 500 }
    );
  }
}
