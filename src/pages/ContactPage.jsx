import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

export default function ContactPage() {
  const [searchParams] = useSearchParams();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState(searchParams.get('cat') || 'Monuments & Headstones');
  const [itemRef, setItemRef] = useState(searchParams.get('ref') || '');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const ref = searchParams.get('ref');
    const cat = searchParams.get('cat');
    if (ref) setItemRef(ref);
    if (cat) setCategory(cat);
  }, [searchParams]);

  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setSubmitted(false);
    setErrorMsg('');

    const payload = {
      name,
      phone,
      email,
      category,
      itemRef: itemRef || 'General Inquiry',
      message: message || 'Please provide pricing, available granite colors, and export shipment timeline.'
    };

    // Automatically detect the matching *.workers.dev subdomain for blueskystones-mail
    const dynamicWorkerUrl =
      typeof window !== 'undefined' && window.location.hostname.endsWith('.workers.dev')
        ? `https://blueskystones-mail.${window.location.hostname.split('.').slice(1).join('.')}`
        : null;

    // Dedicated separate Cloudflare Worker instance URL (plus custom domain route fallback)
    const workerEndpoints = [
      import.meta.env.VITE_EMAIL_WORKER_URL,
      dynamicWorkerUrl,
      'https://blueskystones-mail.dharun795.workers.dev',
      'https://blueskystones-mail.vdharun795.workers.dev',
      '/api/send-email'
    ].filter(Boolean);

    try {
      let delivered = false;
      let lastError = 'Worker endpoint not reachable';

      for (const endpoint of workerEndpoints) {
        try {
          const response = await fetch(endpoint, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
          });

          const data = await response.json().catch(() => ({}));
          if (response.ok && data.success) {
            delivered = true;
            break;
          }
          if (data.error) {
            lastError = data.error;
          }
        } catch (err) {
          lastError = err.message || lastError;
        }
      }

      if (delivered) {
        setSubmitted(true);
        setName('');
        setPhone('');
        setEmail('');
        setItemRef('');
        setMessage('');
      } else {
        throw new Error(lastError);
      }
    } catch {
      const subject = encodeURIComponent(`Blue Sky Stones Inquiry - ${category} - ${name}`);
      const body = encodeURIComponent(
        `Dear Mr. P.R. Govindarajan / Blue Sky Stones Team,\n\n` +
        `I would like to request an estimate for the following project:\n\n` +
        `Client Name: ${name}\n` +
        `Phone: ${phone}\n` +
        `Email: ${email}\n` +
        `Product Category: ${category}\n` +
        `Product Reference: ${payload.itemRef}\n` +
        `Project Specifications / Dimensions: ${payload.message}\n\n` +
        `Best regards,\n${name}`
      );
      window.location.href = `mailto:info@blueskystones.com?subject=${subject}&body=${body}`;
      setSubmitted(true);
    } finally {
      setSending(false);
    }
  };

  return (
    <div>
      {/* Hero */}
      <section className="page-hero">
        <div className="container page-hero-inner">
          <h1 className="page-hero-title">Contact &amp; Export Inquiries</h1>
          <p className="page-hero-subtitle">
            Send drawings, item codes, or container lists to Managing Director Mr. P.R. Govindarajan.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="page-section">
        <div className="container">
          <div className="contact-grid">
            {/* Left Info Column */}
            <div className="contact-info-col">
              <h2 className="section-title">Direct Factory Contact</h2>
              <p className="body-copy">
                We supply monument wholesalers, stone yards, and memorial retailers. Reach us by phone or email for CAD drawings, granite colour samples, and sea freight schedules.
              </p>

              <div className="contact-cards-stack">
                <div className="contact-detail-card">
                  <span className="contact-detail-label">Managing Director</span>
                  <strong className="contact-detail-value">Mr. P.R. Govindarajan</strong>
                  <p className="contact-detail-note">Export orders and pre-shipment inspection</p>
                </div>

                <div className="contact-detail-card">
                  <span className="contact-detail-label">Direct Phone</span>
                  <strong className="contact-detail-value">
                    <a href="tel:+919842783222">+91 98427 83222</a>
                  </strong>
                  <p className="contact-detail-note">Available daily for export inquiries</p>
                </div>

                <div className="contact-detail-card">
                  <span className="contact-detail-label">Email</span>
                  <strong className="contact-detail-value">
                    <a href="mailto:info@blueskystones.com" className="contact-email-link">info@blueskystones.com</a>
                  </strong>
                  <p className="contact-detail-note">Send CAD drawings, dimensions, and quantity lists</p>
                </div>

                <div className="contact-detail-card">
                  <span className="contact-detail-label">Registered Address</span>
                  <strong className="contact-detail-address">
                    72D/11A- Kudi Street, Manakkadu, Kootapalli, Tiruchengode - 637214, Namakkal District, Tamil Nadu, India
                  </strong>
                </div>
              </div>
            </div>

            {/* Right Form Card */}
            <div className="contact-form-card">
              <h3 className="contact-form-title">Request an Export Quote</h3>
              <p className="contact-form-subtitle">
                Your inquiry is delivered directly to <strong>info@blueskystones.com</strong>.
              </p>

              <form onSubmit={handleEmailSubmit} className="quote-form">
                <div className="form-field">
                  <label htmlFor="quote-name">Full Name / Company Name *</label>
                  <input
                    id="quote-name"
                    type="text"
                    required
                    placeholder="Alexander Smith / Memorial Co."
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="form-row-2">
                  <div className="form-field">
                    <label htmlFor="quote-phone">Phone Number *</label>
                    <input
                      id="quote-phone"
                      type="tel"
                      required
                      placeholder="+44 20 7946 0921"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="quote-email">Email Address *</label>
                    <input
                      id="quote-email"
                      type="email"
                      required
                      placeholder="buyer@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="quote-category">Product Line</label>
                  <select
                    id="quote-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    <option value="Monuments & Headstones">Monuments &amp; Headstones</option>
                    <option value="Set Monuments & Ensembles">Set Monuments &amp; Ensembles</option>
                    <option value="Vases, Urns & Lanterns">Vases, Urns &amp; Lanterns</option>
                    <option value="Bronze & Glass Infused Art">Bronze &amp; Glass Infused Art</option>
                    <option value="Sculptures & Memorial Benches">Sculptures &amp; Memorial Benches</option>
                    <option value="Lithography & Sandblasting">Lithography &amp; Sandblasting</option>
                    <option value="Granite Slabs, Tiles & Colors">Granite Slabs, Tiles &amp; Colors</option>
                    <option value="Full Container Load Export">Full Container Load Export</option>
                    <option value="Custom Bespoke Design">Custom CAD Design</option>
                  </select>
                </div>

                <div className="form-field">
                  <label htmlFor="quote-ref">Product Code / Stone Variety (Optional)</label>
                  <input
                    id="quote-ref"
                    type="text"
                    placeholder="BSS-01-005, Paradiso, Vizag Blue..."
                    value={itemRef}
                    onChange={(e) => setItemRef(e.target.value)}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="quote-message">Dimensions, Quantity &amp; Destination Port (Optional)</label>
                  <textarea
                    id="quote-message"
                    rows={4}
                    placeholder="Specify stone colour, dimensions, finish, quantity, and destination port..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>

                <button
                  type="submit"
                  disabled={sending}
                  className="btn btn-primary-blue btn-lg quote-submit-btn"
                >
                  {sending ? (
                    <>
                      <Loader2 size={17} className="animate-spin" /> Sending to info@blueskystones.com...
                    </>
                  ) : (
                    <>
                      <Send size={17} /> Send Quote Request
                    </>
                  )}
                </button>

                {submitted && (
                  <div className="form-status-success">
                    <CheckCircle2 size={18} color="#10B981" style={{ flexShrink: 0 }} />
                    <span>Your inquiry has been sent to <strong>info@blueskystones.com</strong>.</span>
                  </div>
                )}

                {errorMsg && (
                  <div className="form-status-error">
                    <AlertCircle size={18} style={{ flexShrink: 0 }} />
                    <span>{errorMsg}</span>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
