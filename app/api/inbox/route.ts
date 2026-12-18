import { NextRequest, NextResponse } from 'next/server';
import { inboxStore, ZOHO_EMAIL } from '@/lib/email/inbox-store';
import { processAndDeliverEmail } from '@/lib/email/mailer';

export async function GET() {
  try {
    const messages = inboxStore.getMessages();
    const unreadCount = inboxStore.getUnreadCount();

    return NextResponse.json({
      success: true,
      destinationEmail: ZOHO_EMAIL,
      unreadCount,
      messages,
      totalCount: messages.length,
      serverTime: new Date().toISOString(),
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || 'Failed to fetch inbox.' },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();

    if (body.markAll) {
      inboxStore.markAllAsRead();
      return NextResponse.json({ success: true, unreadCount: 0 });
    }

    if (body.toggleStarId) {
      const ok = inboxStore.toggleStarred(body.toggleStarId);
      return NextResponse.json({ success: ok });
    }

    if (body.id) {
      const ok = inboxStore.markAsRead(body.id);
      return NextResponse.json({ success: ok, unreadCount: inboxStore.getUnreadCount() });
    }

    return NextResponse.json({ error: 'No valid action provided.' }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || 'Failed to update inbox message.' },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Message ID is required.' }, { status: 400 });
    }

    const deleted = inboxStore.deleteMessage(id);
    return NextResponse.json({
      success: deleted,
      unreadCount: inboxStore.getUnreadCount(),
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || 'Failed to delete message.' },
      { status: 500 }
    );
  }
}

// POST endpoint for quick testing: trigger a test email
export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));

    const sample = await processAndDeliverEmail({
      formType: body.formType || 'quick_inquiry',
      name: body.name || 'Imperial College London Lab',
      email: body.email || 'research@imperial.ac.uk',
      phone: body.phone || '+44 20 7589 5111',
      institution: body.institution || 'Imperial College London',
      subject: body.subject || `Test Transmission to ${ZOHO_EMAIL}`,
      message:
        body.message ||
        `This is a live test transmission validating that form data is routed to ${ZOHO_EMAIL} and received instantly in the app communications center.`,
      compoundInterest: body.compoundInterest || 'Retatrutide 40mg Pen & 50mg Lyophilized Powder',
      metadata: {
        testMode: true,
        clientIp: '127.0.0.1',
        dispatchedAt: new Date().toISOString(),
      },
    });

    return NextResponse.json({
      success: true,
      message: sample,
      destination: ZOHO_EMAIL,
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || 'Failed to generate test message.' },
      { status: 500 }
    );
  }
}
