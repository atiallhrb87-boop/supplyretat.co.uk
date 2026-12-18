import { NextRequest, NextResponse } from 'next/server';
import { processAndDeliverEmail } from '@/lib/email/mailer';
import { FormSubmissionPayload } from '@/lib/email/types';
import { ZOHO_EMAIL } from '@/lib/email/inbox-store';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    if (!body.email || !body.name) {
      return NextResponse.json(
        { error: 'Name and email are required fields.' },
        { status: 400 }
      );
    }

    const payload: FormSubmissionPayload = {
      formType: body.formType || 'contact',
      name: String(body.name).trim(),
      email: String(body.email).trim(),
      phone: body.phone ? String(body.phone).trim() : undefined,
      institution: body.institution ? String(body.institution).trim() : undefined,
      subject: body.subject ? String(body.subject).trim() : undefined,
      message: body.message ? String(body.message).trim() : undefined,
      compoundInterest: body.compoundInterest ? String(body.compoundInterest).trim() : undefined,
      metadata: body.metadata && typeof body.metadata === 'object' ? body.metadata : undefined,
    };

    const deliveredMessage = await processAndDeliverEmail(payload);

    return NextResponse.json({
      success: true,
      message: deliveredMessage,
      destination: ZOHO_EMAIL,
      timestamp: deliveredMessage.createdAt,
      feedback: `Transmitted directly to ${ZOHO_EMAIL} (Zoho Mail).`,
    });
  } catch (error: any) {
    console.error('Error processing form submission:', error);
    return NextResponse.json(
      { error: error?.message || 'Failed to submit form.' },
      { status: 500 }
    );
  }
}
