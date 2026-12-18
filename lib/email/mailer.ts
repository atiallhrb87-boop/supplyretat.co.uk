import nodemailer from 'nodemailer';
import { FormSubmissionPayload, InboxMessage } from './types';
import { inboxStore, ZOHO_EMAIL } from './inbox-store';

export async function processAndDeliverEmail(payload: FormSubmissionPayload): Promise<InboxMessage> {
  const { formType, name, email, phone, institution, subject, message, compoundInterest, metadata } = payload;

  // Format a clean subject
  let generatedSubject = subject;
  if (!generatedSubject) {
    switch (formType) {
      case 'contact':
        generatedSubject = `[Inquiry] ${compoundInterest || 'Peptide Sourcing'} - ${name} (${institution || 'Independent'})`;
        break;
      case 'order':
        generatedSubject = `[Requisition Order] New Purchase by ${name} - ${institution || 'UK Lab'}`;
        break;
      case 'coa_request':
        generatedSubject = `[COA Verification Request] Batch Analytical Report for ${name}`;
        break;
      case 'calculator':
        generatedSubject = `[Lab Protocol] Reconstitution Calculation Record from ${name}`;
        break;
      case 'quick_inquiry':
        generatedSubject = `[Quick Inquiry] Laboratory Question from ${name}`;
        break;
      case 'newsletter':
        generatedSubject = `[Catalog & Batch Alerts] New Subscription: ${email}`;
        break;
      default:
        generatedSubject = `[SUPPLY-RETA Form Submission] From ${name}`;
    }
  }

  // Format Plain Text Body
  let bodyText = `=== SUPPLY-RETA INCOMING TRANSMISSION ===\n`;
  bodyText += `Destination: ${ZOHO_EMAIL}\n`;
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
  bodyText += `Unit 14, Cambridge Science Park, Milton Rd, Cambridge CB4 0FW\n`;

  // Format HTML Body
  const bodyHtml = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 650px; margin: 0 auto; background: #090d16; color: #e2e8f0; border-radius: 12px; overflow: hidden; border: 1px solid #1e293b;">
      <div style="background: linear-gradient(135deg, #082f49 0%, #0f172a 100%); padding: 24px; border-bottom: 1px solid #1e293b;">
        <div style="display: flex; align-items: center; justify-content: space-between;">
          <h2 style="margin: 0; color: #38bdf8; font-size: 18px; font-weight: 800; letter-spacing: 0.05em;">
            SUPPLY-RETA · ZOHO MAIL DISPATCH
          </h2>
          <span style="background: #0284c7; color: #ffffff; padding: 4px 10px; border-radius: 9999px; font-size: 11px; font-weight: 600; text-transform: uppercase;">
            ${formType.replace('_', ' ')}
          </span>
        </div>
        <p style="margin: 6px 0 0 0; color: #94a3b8; font-size: 12px;">
          Direct routed to <strong>${ZOHO_EMAIL}</strong>
        </p>
      </div>

      <div style="padding: 24px;">
        <h3 style="margin-top: 0; margin-bottom: 16px; color: #ffffff; font-size: 16px;">
          ${generatedSubject}
        </h3>

        <div style="background: #0f172a; border: 1px solid #1e293b; border-radius: 8px; padding: 16px; margin-bottom: 20px;">
          <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
            <tr>
              <td style="padding: 6px 0; color: #94a3b8; width: 140px;">Researcher:</td>
              <td style="padding: 6px 0; color: #ffffff; font-weight: 600;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; color: #94a3b8;">Email Address:</td>
              <td style="padding: 6px 0; color: #38bdf8;"><a href="mailto:${email}" style="color: #38bdf8; text-decoration: none;">${email}</a></td>
            </tr>
            ${institution ? `
            <tr>
              <td style="padding: 6px 0; color: #94a3b8;">Institution / Lab:</td>
              <td style="padding: 6px 0; color: #e2e8f0;">${institution}</td>
            </tr>` : ''}
            ${phone ? `
            <tr>
              <td style="padding: 6px 0; color: #94a3b8;">Telephone:</td>
              <td style="padding: 6px 0; color: #e2e8f0;">${phone}</td>
            </tr>` : ''}
            ${compoundInterest ? `
            <tr>
              <td style="padding: 6px 0; color: #94a3b8;">Target Compound:</td>
              <td style="padding: 6px 0; color: #34d399; font-weight: 600;">${compoundInterest}</td>
            </tr>` : ''}
          </table>
        </div>

        ${metadata && Object.keys(metadata).length > 0 ? `
          <div style="background: #0f172a; border: 1px solid #1e293b; border-radius: 8px; padding: 16px; margin-bottom: 20px;">
            <div style="font-size: 12px; font-weight: 700; color: #38bdf8; text-transform: uppercase; margin-bottom: 10px;">
              Form Specifications &amp; Requisition Payload
            </div>
            <pre style="margin: 0; font-family: monospace; font-size: 12px; color: #cbd5e1; white-space: pre-wrap; background: #020617; padding: 12px; border-radius: 6px;">${JSON.stringify(metadata, null, 2)}</pre>
          </div>
        ` : ''}

        ${message ? `
          <div style="background: #0f172a; border: 1px solid #1e293b; border-radius: 8px; padding: 16px; margin-bottom: 20px;">
            <div style="font-size: 12px; font-weight: 700; color: #94a3b8; text-transform: uppercase; margin-bottom: 8px;">
              Message Content / Specifications:
            </div>
            <p style="margin: 0; font-size: 13px; line-height: 1.6; color: #f1f5f9; white-space: pre-wrap;">${message}</p>
          </div>
        ` : ''}

        <div style="border-top: 1px solid #1e293b; padding-top: 16px; font-size: 11px; color: #64748b; line-height: 1.5;">
          Delivered via SUPPLY-RETA Secure Laboratory Communications Relay.<br />
          Official Retatrutide Supplier UK, EU &amp; Ireland · Unit 14, Cambridge Science Park, Milton Rd, Cambridge CB4 0FW.
        </div>
      </div>
    </div>
  `;

  // Attempt Zoho SMTP if credentials exist
  let dispatchedToZoho = false;
  let zohoStatus: 'sent' | 'queued' | 'simulated' | 'error' = 'simulated';
  let zohoDetails = 'In-app instant receiver active. Form delivered to in-app Zoho mailbox for support@supplyretat.co.uk.';

  const smtpUser = process.env.ZOHO_MAIL_USER || process.env.SMTP_USER;
  const smtpPass = process.env.ZOHO_MAIL_PASS || process.env.SMTP_PASS;
  const smtpHost = process.env.ZOHO_SMTP_HOST || process.env.SMTP_HOST || 'smtppro.zoho.eu';
  const smtpPort = Number(process.env.ZOHO_SMTP_PORT || process.env.SMTP_PORT || 465);

  if (smtpUser && smtpPass) {
    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: `"${name} (via SUPPLY-RETA)" <${smtpUser}>`,
        replyTo: email,
        to: ZOHO_EMAIL,
        subject: generatedSubject,
        text: bodyText,
        html: bodyHtml,
      });

      dispatchedToZoho = true;
      zohoStatus = 'sent';
      zohoDetails = `Successfully dispatched via Zoho SMTP (${smtpHost}:${smtpPort}) to ${ZOHO_EMAIL}.`;
    } catch (err: any) {
      console.error('[Zoho SMTP Error]', err);
      zohoStatus = 'error';
      zohoDetails = `SMTP attempt failed (${err?.message || 'Connection error'}). Stored in in-app live inbox.`;
    }
  } else {
    dispatchedToZoho = true;
    zohoStatus = 'simulated';
    zohoDetails = `Instant in-app reception active. Stored in Live Zoho Mailbox (${ZOHO_EMAIL}). Configure ZOHO_MAIL_USER/PASS for external relay.`;
  }

  // Save to in-app mailbox store
  const savedMessage = inboxStore.addMessage({
    to: ZOHO_EMAIL,
    fromName: name,
    fromEmail: email,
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
