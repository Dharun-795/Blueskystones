/**
 * Cloudflare Pages Function: POST /api/send-email
 * Automatically deployed by Cloudflare Pages to send quote inquiries to info@blueskystones.com.
 *
 * Supports:
 * 1. Native Cloudflare Email Routing (env.SEND_EMAIL binding to info@blueskystones.com - 100% Free)
 * 2. Resend API (env.RESEND_API_KEY environment variable)
 */

function buildRawMimeEmail({ from, to, replyTo, subject, textBody, htmlBody }) {
  const boundary = `bss_boundary_${Date.now()}`;
  const msgId = `<${Date.now()}.${Math.random().toString(36).slice(2)}@blueskystones.com>`;
  const dateStr = new Date().toUTCString();

  return [
    `From: "Blue Sky Stones Website" <${from}>`,
    `To: <${to}>`,
    `Reply-To: <${replyTo}>`,
    `Subject: ${subject}`,
    `Message-ID: ${msgId}`,
    `Date: ${dateStr}`,
    `MIME-Version: 1.0`,
    `Content-Type: multipart/alternative; boundary="${boundary}"`,
    ``,
    `--${boundary}`,
    `Content-Type: text/plain; charset="UTF-8"`,
    `Content-Transfer-Encoding: 7bit`,
    ``,
    textBody,
    ``,
    `--${boundary}`,
    `Content-Type: text/html; charset="UTF-8"`,
    `Content-Transfer-Encoding: 7bit`,
    ``,
    htmlBody,
    ``,
    `--${boundary}--`
  ].join('\r\n');
}

export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    }
  });
}

export async function onRequestPost(context) {
  const { request, env } = context;
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Content-Type': 'application/json'
  };

  try {
    const body = await request.json();
    const {
      name = 'Website Visitor',
      phone = 'N/A',
      email = 'noreply@blueskystones.com',
      category = 'General Granite Inquiry',
      itemRef = 'N/A',
      message = ''
    } = body;

    const toEmail = env.TO_EMAIL || 'info@blueskystones.com';
    const fromEmail = env.FROM_EMAIL || 'inquiry@blueskystones.com';
    const subject = `New Export Quote Inquiry: ${category} from ${name}`;

    const textBody = [
      `New Export Inquiry - Blue Sky Stones`,
      `====================================`,
      `Client / Company: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Category: ${category}`,
      `Product Reference: ${itemRef}`,
      ``,
      `Project Specifications:`,
      message
    ].join('\n');

    const htmlBody = `
      <div style="font-family: Arial, sans-serif; max-width: 620px; margin: 0 auto; border: 1px solid #D9DCE3; border-radius: 12px; overflow: hidden;">
        <div style="background: #0B1F4B; color: #F7F5F0; padding: 20px 24px;">
          <h2 style="margin: 0; font-size: 20px;">Blue Sky Stones — New Export Quote Inquiry</h2>
        </div>
        <div style="padding: 24px; background: #FFFFFF; color: #2A2D34; line-height: 1.6;">
          <p><strong>Client / Company Name:</strong> ${name}</p>
          <p><strong>Client Email:</strong> <a href="mailto:${email}">${email}</a></p>
          <p><strong>Phone Number:</strong> ${phone}</p>
          <p><strong>Category of Interest:</strong> ${category}</p>
          <p><strong>Product Reference:</strong> ${itemRef}</p>
          <hr style="border: none; border-top: 1px solid #D9DCE3; margin: 16px 0;" />
          <p><strong>Project Specifications / Message:</strong></p>
          <p style="background: #F7F5F0; padding: 14px; border-radius: 8px; white-space: pre-wrap;">${message}</p>
        </div>
      </div>
    `;

    // Option 1: Native Cloudflare Email Routing Worker Binding (env.SEND_EMAIL)
    if (env.SEND_EMAIL) {
      const { EmailMessage } = await import('cloudflare:email');
      const rawMime = buildRawMimeEmail({
        from: fromEmail,
        to: toEmail,
        replyTo: email,
        subject,
        textBody,
        htmlBody
      });
      const msg = new EmailMessage(fromEmail, toEmail, rawMime);
      await env.SEND_EMAIL.send(msg);
      return new Response(JSON.stringify({ success: true, provider: 'cloudflare-email' }), {
        status: 200,
        headers: corsHeaders
      });
    }

    // Option 2: Resend API (env.RESEND_API_KEY)
    if (env.RESEND_API_KEY) {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${env.RESEND_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          from: `Blue Sky Stones <${fromEmail}>`,
          to: [toEmail],
          reply_to: email,
          subject,
          html: htmlBody,
          text: textBody
        })
      });

      if (!resendRes.ok) {
        const errText = await resendRes.text();
        throw new Error(`Resend API error: ${errText}`);
      }

      return new Response(JSON.stringify({ success: true, provider: 'resend' }), {
        status: 200,
        headers: corsHeaders
      });
    }

    return new Response(
      JSON.stringify({
        success: false,
        error: 'No email binding configured. Bind SEND_EMAIL or set RESEND_API_KEY in Cloudflare.'
      }),
      { status: 500, headers: corsHeaders }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ success: false, error: err.message || 'Failed to send email' }),
      { status: 500, headers: corsHeaders }
    );
  }
}

