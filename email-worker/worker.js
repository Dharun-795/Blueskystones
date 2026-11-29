/**
 * Dedicated Standalone Cloudflare Email Worker (`blueskystones-mail`)
 * Receives quotation form submissions from the Blue Sky Stones website
 * and delivers them directly to info@blueskystones.com.
 */

import { EmailMessage } from "cloudflare:email";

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
  ].join("\r\n");
}

export default {
  async fetch(request, env) {
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Content-Type": "application/json"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    if (request.method !== "POST") {
      return new Response(
        JSON.stringify({
          status: "active",
          worker: "blueskystones-mail",
          destination: env.TO_EMAIL || "info@blueskystones.com"
        }),
        { status: 200, headers: corsHeaders }
      );
    }

    try {
      const body = await request.json();
      const {
        name = "Website Visitor",
        phone = "N/A",
        email = "noreply@blueskystones.com",
        category = "General Granite Inquiry",
        itemRef = "General Inquiry",
        message = ""
      } = body;

      const toEmail = env.TO_EMAIL || "info@blueskystones.com";
      const fromEmail = env.FROM_EMAIL || "inquiry@blueskystones.com";
      const subject = `New Export Quote Inquiry: ${category} from ${name}`;

      const textBody = [
        `New Export Inquiry - Blue Sky Stones`,
        `====================================`,
        `Client / Company: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        `Product Line: ${category}`,
        `Product Reference: ${itemRef}`,
        ``,
        `Project Specifications:`,
        message
      ].join("\n");

      const htmlBody = `
        <div style="font-family: Arial, sans-serif; max-width: 620px; margin: 0 auto; border: 1px solid #D9DCE3; border-radius: 12px; overflow: hidden;">
          <div style="background: #0B1F4B; color: #F7F5F0; padding: 20px 24px;">
            <h2 style="margin: 0; font-size: 20px;">Blue Sky Stones — New Export Quote Inquiry</h2>
          </div>
          <div style="padding: 24px; background: #FFFFFF; color: #2A2D34; line-height: 1.6;">
            <p><strong>Client / Company Name:</strong> ${name}</p>
            <p><strong>Client Email:</strong> <a href="mailto:${email}">${email}</a></p>
            <p><strong>Phone Number:</strong> ${phone}</p>
            <p><strong>Product Line:</strong> ${category}</p>
            <p><strong>Product Reference:</strong> ${itemRef}</p>
            <hr style="border: none; border-top: 1px solid #D9DCE3; margin: 16px 0;" />
            <p><strong>Project Specifications / Message:</strong></p>
            <p style="background: #F7F5F0; padding: 14px; border-radius: 8px; white-space: pre-wrap;">${message}</p>
          </div>
        </div>
      `;

      if (env.SEND_EMAIL) {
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

        return new Response(JSON.stringify({ success: true, provider: "cloudflare-email" }), {
          status: 200,
          headers: corsHeaders
        });
      }

      return new Response(
        JSON.stringify({
          success: false,
          error: "SEND_EMAIL binding is not attached to this Worker yet."
        }),
        { status: 500, headers: corsHeaders }
      );
    } catch (err) {
      return new Response(
        JSON.stringify({ success: false, error: err.message || "Failed to send email" }),
        { status: 500, headers: corsHeaders }
      );
    }
  }
};
