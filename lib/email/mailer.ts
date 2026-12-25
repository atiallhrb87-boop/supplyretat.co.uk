import nodemailer from 'nodemailer';
import { FormSubmissionPayload, InboxMessage } from './types';
import { inboxStore, ZOHO_EMAIL } from './inbox-store';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

interface SmtpCandidate {
  host: string;
  port: number;
  secure: boolean;
}

function getSmtpCandidates(explicitHost?: string, explicitPort?: number): SmtpCandidate[] {
  const candidates: SmtpCandidate[] = [];
  const addUnique = (host: string, port: number) => {
    const secure = port === 465;
    if (!candidates.some((c) => c.host === host && c.port === port)) {
      candidates.push({ host, port, secure });
    }
  };

  if (explicitHost) {
    const port = explicitPort && Number.isFinite(explicitPort) ? explicitPort : 587;
    addUnique(explicitHost, port);
  }

  // supplyretat.co.uk MX records resolve to mx.zoho.com (Zoho US/Global data center).
  // Verified working endpoint is smtp.zoho.com:587 (STARTTLS); fall back to 465 SSL
  // and smtppro.zoho.com so both standard and Zoho Workplace accounts work reliably.
  addUnique('smtp.zoho.com', 587);
  addUnique('smtp.zoho.com', 465);
  addUnique('smtppro.zoho.com', 587);
  addUnique('smtppro.zoho.com', 465);
  return candidates;
}

function buildCustomerOrderConfirmationHtml(params: {
  name: string;
  email: string;
  orderRef?: string;
  subject: string;
  metadata?: Record<string, any>;
  destination: string;
}): string {
  const safeName = escapeHtml(params.name);
  const safeOrderRef = params.orderRef ? escapeHtml(String(params.orderRef)) : 'Pending';
  const items = Array.isArray(params.metadata?.items) ? params.metadata!.items : [];
  const grandTotal = params.metadata?.grandTotalGBP ? escapeHtml(String(params.metadata.grandTotalGBP)) : '';
  const deliveryAddress = params.metadata?.deliveryAddress ? escapeHtml(String(params.metadata.deliveryAddress)) : '';
  const shippingCost = params.metadata?.shippingCost ? escapeHtml(String(params.metadata.shippingCost)) : '';

  const rowsHtml = items
    .map(
      (item: any) => `
        <tr>
          <td style="padding: 8px 0; border-bottom: 1px solid #1e293b; color: #f1f5f9;">${escapeHtml(String(item.product || ''))}${item.batch ? `<br/><span style="font-size: 11px; color: #38bdf8;">Batch: ${escapeHtml(String(item.batch))}</span>` : ''}</td>
          <td style="padding: 8px 0; border-bottom: 1px solid #1e293b; color: #cbd5e1; text-align: center;">${escapeHtml(String(item.quantity ?? ''))}</td>
          <td style="padding: 8px 0; border-bottom: 1px solid #1e293b; color: #34d399; text-align: right; font-family: monospace;">${escapeHtml(String(item.lineTotal || item.unitPrice || ''))}</td>
        </tr>`
    )
    .join('');

  return `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 650px; margin: 0 auto; background: #090d16; color: #e2e8f0; border-radius: 12px; overflow: hidden; border: 1px solid #1e293b;">
      <div style="background: linear-gradient(135deg, #082f49 0%, #0f172a 100%); padding: 24px; border-bottom: 1px solid #1e293b;">
        <h2 style="margin: 0; color: #38bdf8; font-size: 18px; font-weight: 800; letter-spacing: 0.05em;">SUPPLY-RETA · ORDER RECEIVED</h2>
        <p style="margin: 6px 0 0 0; color: #94a3b8; font-size: 12px;">Order Reference: <strong style="color: #ffffff;">${safeOrderRef}</strong></p>
      </div>
      <div style="padding: 24px;">
        <p style="margin-top: 0; font-size: 14px; color: #f1f5f9;">Dear ${safeName},</p>
        <p style="font-size: 13px; color: #cbd5e1; line-height: 1.6;">
          Thank you for submitting your requisition with <strong>SUPPLY-RETA</strong>. Our dispatch team has received your request and will reply shortly with confirmation and cold-chain tracking details.
        </p>
        ${rowsHtml ? `
          <table style="width: 100%; border-collapse: collapse; font-size: 13px; margin: 18px 0;">
            <thead>
              <tr>
                <th style="text-align: left; padding-bottom: 8px; border-bottom: 1px solid #334155; color: #94a3b8; font-size: 11px; text-transform: uppercase;">Item</th>
                <th style="text-align: center; padding-bottom: 8px; border-bottom: 1px solid #334155; color: #94a3b8; font-size: 11px; text-transform: uppercase;">Qty</th>
                <th style="text-align: right; padding-bottom: 8px; border-bottom: 1px solid #334155; color: #94a3b8; font-size: 11px; text-transform: uppercase;">Total</th>
              </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        ` : ''}
        <div style="background: #0f172a; border: 1px solid #1e293b; border-radius: 8px; padding: 14px; font-size: 12px; margin-bottom: 18px;">
          ${deliveryAddress ? `<div style="margin-bottom: 6px;"><span style="color: #94a3b8;">Delivery Address:</span> <span style="color: #f1f5f9;">${deliveryAddress}</span></div>` : ''}
          ${shippingCost ? `<div style="margin-bottom: 6px;"><span style="color: #94a3b8;">Shipping:</span> <span style="color: #f1f5f9;">${shippingCost}</span></div>` : ''}
          ${grandTotal ? `<div><span style="color: #94a3b8;">Grand Total:</span> <strong style="color: #34d399; font-family: monospace;">${grandTotal}</strong></div>` : ''}
        </div>
        <p style="font-size: 12px; color: #94a3b8; line-height: 1.5; border-top: 1px solid #1e293b; padding-top: 14px; margin-bottom: 0;">
          Questions? Reply to this email or contact <a href="mailto:${escapeHtml(params.destination)}" style="color: #38bdf8;">${escapeHtml(params.destination)}</a> · WhatsApp: +44 7480 278486
        </p>
      </div>
    </div>
  `;
}

export async function processAndDeliverEmail(payload: FormSubmissionPayload): Promise<InboxMessage> {
  const { formType, name, email, phone, institution, subject, message, compoundInterest, metadata } = payload;

  const cleanName = sanitizeHeaderValue(name);
  const cleanEmail = sanitizeHeaderValue(email);
  const recipientEmail = (process.env.ZOHO_MAIL_TO || ZOHO_EMAIL).trim();

  // Format a clean subject
  let generatedSubject = subject ? sanitizeHeaderValue(subject) : '';
  if (!generatedSubject) {
    switch (formType) {
      case 'contact':
        generatedSubject = `[Inquiry] ${compoundInterest || 'Peptide Sourcing'} - ${cleanName} (${institution || 'Independent'})`;
        break;
      case 'order':
        generatedSubject = `[Requisition Order] New Purchase by ${cleanName} - ${institution || 'UK Lab'}`;
        break;
      case 'coa_request':
        generatedSubject = `[COA Verification Request] Batch Analytical Report for ${cleanName}`;
        break;
      case 'calculator':
        generatedSubject = `[Lab Protocol] Reconstitution Calculation Record from ${cleanName}`;
        break;
      case 'quick_inquiry':
        generatedSubject = `[Quick Inquiry] Laboratory Question from ${cleanName}`;
        break;
      case 'newsletter':
        generatedSubject = `[Catalog & Batch Alerts] New Subscription: ${cleanEmail}`;
        break;
      default:
        generatedSubject = `[SUPPLY-RETA Form Submission] From ${cleanName}`;
    }
  }
  generatedSubject = sanitizeHeaderValue(generatedSubject);

  // Format Plain Text Body
  let bodyText = `=== SUPPLY-RETA INCOMING TRANSMISSION ===\n`;
  bodyText += `Destination: ${recipientEmail}\n`;
  bodyText += `Timestamp: ${new Date().toUTCString()}\n`;
  bodyText += `Form Type: ${formType.toUpperCase()}\n`;
  bodyText += `----------------------------------------\n\n`;
  bodyText += `SENDER DETAILS:\n`;
  bodyText += `• Name: ${name}\n`;
  bodyText += `• Email: ${email}\n`;
  if (phone) bodyText += `• Phone: ${phone}\n`;
  if (institution) bodyText += `• Institution/Lab: ${institution}\n`;
  if (compoundInterest) bodyText += `• Target Compound: ${compoundInterest}\n`;

  if (metadata && Object.keys(metadata).length > 0) {
    bodyText += `\nADDITIONAL FORM SPECIFICATIONS:\n`;
    for (const [key, val] of Object.entries(metadata)) {
      if (typeof val === 'object') {
        bodyText += `• ${key}: ${JSON.stringify(val, null, 2)}\n`;
      } else {
        bodyText += `• ${key}: ${val}\n`;
      }
    }
  }

  if (message) {
    bodyText += `\nMESSAGE / REQUISITION NOTES:\n${message}\n`;
  }

  bodyText += `\n----------------------------------------\n`;
  bodyText += `Official Retatrutide Supplier UK, EU & Ireland\n`;
  bodyText += `SUPPLY-RETA UK Scientific Distribution Ltd\n`;
  bodyText += `Email: ${recipientEmail} · WhatsApp: +44 7480 278486\n`;

  // Format HTML Body (escaped to prevent HTML injection)
  const safeSubject = escapeHtml(generatedSubject);
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safePhone = phone ? escapeHtml(phone) : '';
  const safeInstitution = institution ? escapeHtml(institution) : '';
  const safeCompound = compoundInterest ? escapeHtml(compoundInterest) : '';
  const safeMessage = message ? escapeHtml(message) : '';
  const safeMetadata = metadata && Object.keys(metadata).length > 0
    ? escapeHtml(JSON.stringify(metadata, null, 2))
    : '';

  const bodyHtml = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 650px; margin: 0 auto; background: #090d16; color: #e2e8f0; border-radius: 12px; overflow: hidden; border: 1px solid #1e293b;">
      <div style="background: linear-gradient(135deg, #082f49 0%, #0f172a 100%); padding: 24px; border-bottom: 1px solid #1e293b;">
        <div style="display: flex; align-items: center; justify-content: space-between;">
          <h2 style="margin: 0; color: #38bdf8; font-size: 18px; font-weight: 800; letter-spacing: 0.05em;">
            SUPPLY-RETA · ZOHO MAIL DISPATCH
          </h2>
          <span style="background: #0284c7; color: #ffffff; padding: 4px 10px; border-radius: 9999px; font-size: 11px; font-weight: 600; text-transform: uppercase;">
            ${escapeHtml(formType.replace('_', ' '))}
          </span>
        </div>
        <p style="margin: 6px 0 0 0; color: #94a3b8; font-size: 12px;">
          Routed to <strong>${escapeHtml(recipientEmail)}</strong>
        </p>
      </div>

      <div style="padding: 24px;">
        <h3 style="margin-top: 0; margin-bottom: 16px; color: #ffffff; font-size: 16px;">
          ${safeSubject}
        </h3>

        <div style="background: #0f172a; border: 1px solid #1e293b; border-radius: 8px; padding: 16px; margin-bottom: 20px;">
          <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
            <tr>
              <td style="padding: 6px 0; color: #94a3b8; width: 140px;">Name:</td>
              <td style="padding: 6px 0; color: #ffffff; font-weight: 600;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; color: #94a3b8;">Email Address:</td>
              <td style="padding: 6px 0; color: #38bdf8;"><a href="mailto:${encodeURIComponent(cleanEmail)}" style="color: #38bdf8; text-decoration: none;">${safeEmail}</a></td>
            </tr>
            ${safeInstitution ? `
            <tr>
              <td style="padding: 6px 0; color: #94a3b8;">Institution / Lab:</td>
              <td style="padding: 6px 0; color: #e2e8f0;">${safeInstitution}</td>
            </tr>` : ''}
            ${safePhone ? `
            <tr>
              <td style="padding: 6px 0; color: #94a3b8;">Telephone:</td>
              <td style="padding: 6px 0; color: #e2e8f0;">${safePhone}</td>
            </tr>` : ''}
            ${safeCompound ? `
            <tr>
              <td style="padding: 6px 0; color: #94a3b8;">Target Compound:</td>
              <td style="padding: 6px 0; color: #34d399; font-weight: 600;">${safeCompound}</td>
            </tr>` : ''}
          </table>
        </div>

        ${safeMetadata ? `
          <div style="background: #0f172a; border: 1px solid #1e293b; border-radius: 8px; padding: 16px; margin-bottom: 20px;">
            <div style="font-size: 12px; font-weight: 700; color: #38bdf8; text-transform: uppercase; margin-bottom: 10px;">
              Form Specifications &amp; Requisition Payload
            </div>
            <pre style="margin: 0; font-family: monospace; font-size: 12px; color: #cbd5e1; white-space: pre-wrap; background: #020617; padding: 12px; border-radius: 6px;">${safeMetadata}</pre>
          </div>
        ` : ''}

        ${safeMessage ? `
          <div style="background: #0f172a; border: 1px solid #1e293b; border-radius: 8px; padding: 16px; margin-bottom: 20px;">
            <div style="font-size: 12px; font-weight: 700; color: #94a3b8; text-transform: uppercase; margin-bottom: 8px;">
              Message Content / Specifications:
            </div>
            <p style="margin: 0; font-size: 13px; line-height: 1.6; color: #f1f5f9; white-space: pre-wrap;">${safeMessage}</p>
          </div>
        ` : ''}

        <div style="border-top: 1px solid #1e293b; padding-top: 16px; font-size: 11px; color: #64748b; line-height: 1.5;">
          Delivered via SUPPLY-RETA Secure Communications Relay.<br />
          Official Retatrutide Supplier UK, EU &amp; Ireland · Email: ${escapeHtml(recipientEmail)} · WhatsApp: +44 7480 278486
        </div>
      </div>
    </div>
  `;

  // Real Zoho SMTP dispatch
  let dispatchedToZoho = false;
  let zohoStatus: 'sent' | 'queued' | 'simulated' | 'error' = 'error';
  let zohoDetails = '';

  const smtpUser = (process.env.ZOHO_MAIL_USER || process.env.SMTP_USER || '').trim();
  const smtpPass = (process.env.ZOHO_MAIL_PASS || process.env.SMTP_PASS || '').trim();
  const explicitHost = (process.env.ZOHO_SMTP_HOST || process.env.SMTP_HOST || '').trim() || undefined;
  const rawPort = process.env.ZOHO_SMTP_PORT || process.env.SMTP_PORT;
  const explicitPort = rawPort ? Number(rawPort) : undefined;

  if (!smtpUser || !smtpPass) {
    zohoStatus = 'error';
    zohoDetails =
      'Zoho SMTP is not configured on the server. Set ZOHO_MAIL_USER and ZOHO_MAIL_PASS (Zoho App Password) in your hosting environment variables and redeploy.';
  } else {
    const candidates = getSmtpCandidates(explicitHost, explicitPort);
    let lastError: unknown = null;

    for (const candidate of candidates) {
      try {
        const transporter = nodemailer.createTransport({
          host: candidate.host,
          port: candidate.port,
          secure: candidate.secure,
          auth: {
            user: smtpUser,
            pass: smtpPass,
          },
          connectionTimeout: 10000,
          greetingTimeout: 10000,
          socketTimeout: 15000,
        });

        await transporter.sendMail({
          from: {
            name: 'SUPPLY-RETA',
            address: smtpUser,
          },
          replyTo: isValidEmail(cleanEmail) ? cleanEmail : undefined,
          to: recipientEmail,
          subject: generatedSubject,
          text: bodyText,
          html: bodyHtml,
        });

        dispatchedToZoho = true;
        zohoStatus = 'sent';
        zohoDetails = `Sent via Zoho SMTP (${candidate.host}:${candidate.port}) to ${recipientEmail}.`;

        // Send confirmation copy to the customer for orders
        if (formType === 'order' && isValidEmail(cleanEmail) && cleanEmail.toLowerCase() !== recipientEmail.toLowerCase()) {
          try {
            const orderRef = metadata?.orderReference ? String(metadata.orderReference) : '';
            const confirmSubject = `Order Requisition Received${orderRef ? ` (${sanitizeHeaderValue(orderRef)})` : ''} - SUPPLY-RETA`;
            await transporter.sendMail({
              from: {
                name: 'SUPPLY-RETA',
                address: smtpUser,
              },
              replyTo: recipientEmail,
              to: cleanEmail,
              subject: confirmSubject,
              text: `Dear ${name},\n\nThank you for your order requisition with SUPPLY-RETA${orderRef ? ` (Ref: ${orderRef})` : ''}. Our team has received your request and will follow up shortly.\n\nSupport: ${recipientEmail}\nWhatsApp: +44 7480 278486`,
              html: buildCustomerOrderConfirmationHtml({
                name,
                email: cleanEmail,
                orderRef: orderRef || undefined,
                subject: confirmSubject,
                metadata,
                destination: recipientEmail,
              }),
            });
            zohoDetails += ` Customer confirmation sent to ${cleanEmail}.`;
          } catch (copyErr: any) {
            console.error('[Zoho Customer Confirmation Error]', copyErr?.message || copyErr);
          }
        }

        break;
      } catch (err: any) {
        lastError = err;
        console.error(`[Zoho SMTP Error] ${candidate.host}:${candidate.port}:`, err?.message || err);
      }
    }

    if (!dispatchedToZoho) {
      const errMsg = lastError instanceof Error ? lastError.message : 'SMTP connection failed';
      zohoStatus = 'error';
      zohoDetails = `Failed to send email via Zoho SMTP (${errMsg}). Verify ZOHO_MAIL_USER, ZOHO_MAIL_PASS (App Password if 2FA is enabled), and ZOHO_SMTP_HOST (smtp.zoho.com or smtppro.zoho.com).`;
    }
  }

  // Record in in-app log store
  const savedMessage = inboxStore.addMessage({
    to: recipientEmail,
    fromName: cleanName,
    fromEmail: cleanEmail,
    phone,
    institution,
    subject: generatedSubject,
    formType,
    bodyText,
    bodyHtml,
    metadata,
    dispatchedToZoho,
    zohoStatus,
    zohoDetails,
  });

  return savedMessage;
}
