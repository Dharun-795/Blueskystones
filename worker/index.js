const TO_EMAIL = "info@blueskystones.com";
const ENVELOPE_DOMAIN_EMAIL = "noreply@blueskystones.com";
const SENDER_LABEL = "Blueskystones web form";

// Direct CDN links to your transparent PNG emblem and banner pushed to your GitHub repo
const LOGO_EMBLEM_URL = "https://raw.githubusercontent.com/Dharun-795/Blueskystones/main/assets/logo-emblem.png";
const LOGO_BANNER_URL = "https://raw.githubusercontent.com/Dharun-795/Blueskystones/main/assets/logo-banner.png";

function buildProfessionalEmailHtml({
  name,
  email,
  phone,
  category,
  itemRef,
  message,
  isTest = false
}) {
  const year = new Date().getFullYear();
  const logoEmblemUrl = LOGO_EMBLEM_URL;
  const logoBannerUrl = LOGO_BANNER_URL;
  const submittedDate = new Date().toUTCString();

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Blueskystones Web Form Inquiry</title>
</head>
<body style="margin: 0; padding: 24px 12px; background-color: #EFECE6; font-family: 'Segoe UI', Arial, Helvetica, sans-serif; color: #2A2D34;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width: 640px; margin: 0 auto; background-color: #FFFFFF; border: 1px solid #D9DCE3; border-radius: 12px; overflow: hidden;">
    
    <!-- Top Brand Header with Seamless White Background & Circular Emblem -->
    <tr>
      <td style="background-color: #FFFFFF; padding: 20px 28px; border-bottom: 3px solid #E0A82E;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
          <tr>
            <td width="64" valign="middle" style="padding-right: 14px;">
              <img src="${logoEmblemUrl}" alt="Blue Sky Stones Emblem" width="58" height="58" style="display: block; width: 58px; height: 58px; object-fit: contain; border-radius: 50%; mix-blend-mode: multiply;" />
            </td>
            <td valign="middle">
              <img src="${logoBannerUrl}" alt="Blue Sky Stones" height="32" style="display: block; height: 32px; width: auto; object-fit: contain; mix-blend-mode: multiply;" />
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Navy Title Banner -->
    <tr>
      <td style="background-color: #0B1F4B; color: #F7F5F0; padding: 18px 28px;">
        <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 1.5px; color: #E0A82E; margin-bottom: 4px;">
          Blueskystones Web Form
        </div>
        <h1 style="margin: 0; font-size: 20px; font-weight: 700; color: #F7F5F0; line-height: 1.3;">
          ${isTest ? "Web Form Connection Verified" : `New Export Quotation Inquiry — ${category}`}
        </h1>
      </td>
    </tr>

    <!-- Main Body Content -->
    <tr>
      <td style="padding: 28px;">
        <p style="margin: 0 0 18px; font-size: 14px; color: #4A505C; line-height: 1.6;">
          ${isTest
            ? "Your <strong>Blueskystones web form</strong> Cloudflare Worker is active and delivering quotation requests directly to <strong>info@blueskystones.com</strong>."
            : "A new export quotation request has been submitted through the official Blue Sky Stones website. Full client and project details are listed below:"}
        </p>

        <!-- Client & Product Details Table -->
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border: 1px solid #D9DCE3; border-radius: 8px; overflow: hidden; margin-bottom: 22px;">
          <tr>
            <td width="38%" style="background-color: #F7F5F0; padding: 12px 16px; font-size: 13px; font-weight: 700; color: #0B1F4B; border-bottom: 1px solid #D9DCE3;">
              Client / Company Name
            </td>
            <td style="background-color: #FFFFFF; padding: 12px 16px; font-size: 14px; font-weight: 600; color: #2A2D34; border-bottom: 1px solid #D9DCE3;">
              ${name}
            </td>
          </tr>
          <tr>
            <td style="background-color: #F7F5F0; padding: 12px 16px; font-size: 13px; font-weight: 700; color: #0B1F4B; border-bottom: 1px solid #D9DCE3;">
              Client Email
            </td>
            <td style="background-color: #FFFFFF; padding: 12px 16px; font-size: 14px; color: #1F4FA3; border-bottom: 1px solid #D9DCE3;">
              <a href="mailto:${email}" style="color: #1F4FA3; text-decoration: none; font-weight: 600;">${email}</a>
            </td>
          </tr>
          <tr>
            <td style="background-color: #F7F5F0; padding: 12px 16px; font-size: 13px; font-weight: 700; color: #0B1F4B; border-bottom: 1px solid #D9DCE3;">
              Phone Number
            </td>
            <td style="background-color: #FFFFFF; padding: 12px 16px; font-size: 14px; color: #2A2D34; border-bottom: 1px solid #D9DCE3;">
              <a href="tel:${phone}" style="color: #0B1F4B; text-decoration: none; font-weight: 600;">${phone}</a>
            </td>
          </tr>
          <tr>
            <td style="background-color: #F7F5F0; padding: 12px 16px; font-size: 13px; font-weight: 700; color: #0B1F4B; border-bottom: 1px solid #D9DCE3;">
              Product Line
            </td>
            <td style="background-color: #FFFFFF; padding: 12px 16px; font-size: 14px; color: #2A2D34; border-bottom: 1px solid #D9DCE3;">
              ${category}
            </td>
          </tr>
          <tr>
            <td style="background-color: #F7F5F0; padding: 12px 16px; font-size: 13px; font-weight: 700; color: #0B1F4B;">
              Product Code / Reference
            </td>
            <td style="background-color: #FFFFFF; padding: 12px 16px; font-size: 14px; color: #2A2D34;">
              ${itemRef}
            </td>
          </tr>
        </table>

        <!-- Project Specifications Box -->
        <div style="margin-bottom: 24px;">
          <div style="font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #0B1F4B; margin-bottom: 8px;">
            Project Specifications / Dimensions &amp; Port Details
          </div>
          <div style="background-color: #F7F5F0; border: 1px solid #D9DCE3; border-left: 4px solid #1F4FA3; border-radius: 6px; padding: 16px; font-size: 14px; color: #2A2D34; line-height: 1.65; white-space: pre-wrap;">${message}</div>
        </div>

        <!-- Direct Reply Button -->
        ${email && email !== "N/A" ? `
        <table role="presentation" cellpadding="0" cellspacing="0" style="margin-bottom: 10px;">
          <tr>
            <td style="border-radius: 6px; background-color: #1F4FA3;">
              <a href="mailto:${email}?subject=${encodeURIComponent(`Re: Blue Sky Stones Quotation — ${category}`)}" style="display: inline-block; padding: 11px 22px; font-size: 13px; font-weight: 700; color: #FFFFFF; text-decoration: none;">
                Reply Directly to ${name}
              </a>
            </td>
          </tr>
        </table>
        ` : ""}
      </td>
    </tr>

    <!-- Footer with Contact Info & Copyrights Reserved -->
    <tr>
      <td style="background-color: #0B1F4B; color: #D9DCE3; padding: 20px 28px; font-size: 12px; line-height: 1.6; text-align: center;">
        <div style="font-weight: 700; color: #F7F5F0; font-size: 13px; margin-bottom: 4px;">
          BLUE SKY STONES
        </div>
        <div style="margin-bottom: 6px;">
          72D/11A- Kudi Street, Manakkadu, Kootapalli, Tiruchengode - 637214, Namakkal District, Tamil Nadu, India
        </div>
        <div style="margin-bottom: 12px;">
          Phone: <a href="tel:+919842783222" style="color: #E0A82E; text-decoration: none;">+91 98427 83222</a> &nbsp;|&nbsp;
          Email: <a href="mailto:info@blueskystones.com" style="color: #E0A82E; text-decoration: none;">info@blueskystones.com</a>
        </div>
        <div style="border-top: 1px solid rgba(217, 220, 227, 0.2); padding-top: 10px; font-size: 11px; color: #9AA3B5;">
          Submitted via Blueskystones web form on ${submittedDate}<br />
          &copy; ${year} Blue Sky Stones. All rights reserved.
        </div>
      </td>
    </tr>

  </table>
</body>
</html>`;
}

function buildRawMime({ replyTo, subject, textBody, htmlBody, senderLabel }) {
  const boundary = `bss_boundary_${Date.now()}`;
  const msgId = `<${Date.now()}.${Math.random().toString(36).slice(2)}@blueskystones.com>`;
  const dateStr = new Date().toUTCString();

  return [
    `From: "${senderLabel}" <${ENVELOPE_DOMAIN_EMAIL}>`,
    `To: <${TO_EMAIL}>`,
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

async function deliverEmail(env, { replyTo, subject, textBody, htmlBody, senderLabel }) {
  if (!env.SEND_EMAIL) {
    throw new Error("SEND_EMAIL binding is not attached to this Worker.");
  }

  // 1. Try Email Service binding with "Blueskystones web form" sender label
  try {
    await env.SEND_EMAIL.send({
      from: `"${senderLabel}" <${ENVELOPE_DOMAIN_EMAIL}>`,
      to: TO_EMAIL,
      subject,
      text: textBody,
      html: htmlBody
    });
    return { method: "email-service-labeled" };
  } catch {
    // 2. Fallback to raw MIME via cloudflare:email
    try {
      const { EmailMessage } = await import("cloudflare:email");
      const rawMime = buildRawMime({
        replyTo: replyTo || TO_EMAIL,
        subject,
        textBody,
        htmlBody,
        senderLabel
      });
      const msg = new EmailMessage(ENVELOPE_DOMAIN_EMAIL, TO_EMAIL, rawMime);
      await env.SEND_EMAIL.send(msg);
      return { method: "cloudflare-worker-mime" };
    } catch {
      // 3. Final fallback with plain envelope address
      await env.SEND_EMAIL.send({
        from: ENVELOPE_DOMAIN_EMAIL,
        to: TO_EMAIL,
        subject,
        text: textBody,
        html: htmlBody
      });
      return { method: "email-service-plain" };
    }
  }
}

export default {
  async fetch(request, env) {
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Content-Type": "application/json"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    if (request.method === "GET") {
      const url = new URL(request.url);
      if (url.searchParams.get("test") !== "1") {
        return new Response(
          JSON.stringify({
            status: "active",
            senderLabel: SENDER_LABEL,
            to: TO_EMAIL,
            note: "Ready to receive form submissions. (Add ?test=1 to the URL to send a test email.)"
          }, null, 2),
          { status: 200, headers: corsHeaders }
        );
      }
      try {
        const htmlBody = buildProfessionalEmailHtml({
          name: "P.R. Govindarajan (Test Verification)",
          email: TO_EMAIL,
          phone: "+91 98427 83222",
          category: "Monuments & Headstones",
          itemRef: "BSS-01-001",
          message: "This is a verification email confirming that the Blueskystones web form Worker is active and delivering formatted HTML inquiries with your brand logo and banner.",
          isTest: true
        });

        const result = await deliverEmail(env, {
          replyTo: TO_EMAIL,
          senderLabel: SENDER_LABEL,
          subject: "Blueskystones web form — Connection Verified",
          textBody: "Blueskystones web form is active and delivering to info@blueskystones.com.",
          htmlBody
        });

        return new Response(
          JSON.stringify({
            success: true,
            senderLabel: SENDER_LABEL,
            to: TO_EMAIL,
            method: result.method
          }, null, 2),
          { status: 200, headers: corsHeaders }
        );
      } catch (err) {
        return new Response(
          JSON.stringify({ success: false, error: err.message || String(err) }, null, 2),
          { status: 500, headers: corsHeaders }
        );
      }
    }

    try {
      const body = await request.json();
      const {
        name = "Website Visitor",
        phone = "N/A",
        email = "N/A",
        category = "General Granite Inquiry",
        itemRef = "General Inquiry",
        message = "Please provide pricing, available granite colors, and export shipment timeline."
      } = body;

      const subject = `Blueskystones web form: ${category} Inquiry from ${name}`;

      const textBody = [
        `BLUESKYSTONES WEB FORM — NEW EXPORT QUOTATION INQUIRY`,
        `=====================================================`,
        `Client / Company Name: ${name}`,
        `Client Email: ${email}`,
        `Phone Number: ${phone}`,
        `Product Line: ${category}`,
        `Product Code / Reference: ${itemRef}`,
        ``,
        `Project Specifications / Message:`,
        message,
        ``,
        `-----------------------------------------------------`,
        `© ${new Date().getFullYear()} Blue Sky Stones. All rights reserved.`
      ].join("\n");

      const htmlBody = buildProfessionalEmailHtml({
        name,
        email,
        phone,
        category,
        itemRef,
        message,
        isTest: false
      });

      const result = await deliverEmail(env, {
        replyTo: email !== "N/A" ? email : TO_EMAIL,
        senderLabel: SENDER_LABEL,
        subject,
        textBody,
        htmlBody
      });

      return new Response(
        JSON.stringify({ success: true, senderLabel: SENDER_LABEL, method: result.method }),
        { status: 200, headers: corsHeaders }
      );
    } catch (err) {
      return new Response(
        JSON.stringify({ success: false, error: err.message || "Failed to send email" }),
        { status: 500, headers: corsHeaders }
      );
    }
  }
};
