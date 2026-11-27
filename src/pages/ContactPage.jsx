import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { 
  Phone, Mail, MapPin, Send, 
  UserCheck, CheckCircle2, AlertCircle, Loader2 
} from 'lucide-react';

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

    const workerUrl = import.meta.env.VITE_EMAIL_WORKER_URL || '/api/send-email';

    try {
      const response = await fetch(workerUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok && data.success) {
        setSubmitted(true);
        setName('');
        setPhone('');
        setEmail('');
        setItemRef('');
        setMessage('');
      } else {
        throw new Error(data.error || 'Worker endpoint not reachable');
      }
    } catch {
      // Graceful fallback to direct email client if tested locally before Worker deployment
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
          <span className="section-tag tag-dark">GLOBAL EXPORT INQUIRIES</span>
          <h1 className="page-hero-title">Contact & Request a Quote</h1>
          <p className="page-hero-subtitle">
            Connect directly with Managing Director Mr. P.R. Govindarajan for bespoke monuments, gangsaw slabs, and full container export pricing.
          </p>
        </div>
      </section>

      {/* Main Content - Marble White (#F7F5F0) */}
      <section style={{ padding: '70px 0', backgroundColor: '#F7F5F0' }}>
        <div className="container">
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '40px',
            alignItems: 'start'
          }}>
            
            {/* Left Info Column */}
            <div>
              <span className="section-tag">DIRECT HEADQUARTERS</span>
              <h2 className="section-title">Let’s Discuss Your Granite Requirements</h2>

              <p style={{ color: '#2A2D34', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '32px' }}>
                We work closely with international monument distributors, stone yards, and direct clients. Get in touch for custom CAD drawings, stone samples, and maritime freight estimates.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '36px' }}>
                
                <div style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '16px',
                  background: '#FFFFFF',
                  padding: '20px',
                  borderRadius: '16px',
                  border: '1.5px solid #D9DCE3',
                  boxShadow: '0 4px 12px rgba(11, 31, 75, 0.05)'
                }}>
                  <div style={{ width: '44px', height: '44px', borderRadius: '10px', background: 'rgba(224, 168, 46, 0.18)', color: '#0B1F4B', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, border: '1px solid #E0A82E' }}>
                    <UserCheck size={22} />
                  </div>
                  <div>
                    <span style={{ fontSize: '0.8rem', color: '#2A2D34', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 700 }}>
                      Managing Director
                    </span>
                    <h4 style={{ fontFamily: 'Cinzel', fontSize: '1.2rem', color: '#0B1F4B', marginTop: '2px', fontWeight: 800 }}>
                      Mr. P.R. Govindarajan
                    </h4>
                    <p style={{ fontSize: '0.88rem', color: '#2A2D34' }}>Direct oversight on all export orders and quality checks</p>
                  </div>
                </div>

                <div style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '16px',
                  background: '#FFFFFF',
                  padding: '20px',
                  borderRadius: '16px',
                  border: '1.5px solid #D9DCE3',
                  boxShadow: '0 4px 12px rgba(11, 31, 75, 0.05)'
                }}>
                  <div style={{ width: '44px', height: '44px', borderRadius: '10px', background: 'rgba(47, 181, 172, 0.16)', color: '#0B1F4B', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, border: '1px solid #2FB5AC' }}>
                    <Phone size={22} />
                  </div>
                  <div>
                    <span style={{ fontSize: '0.8rem', color: '#2A2D34', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 700 }}>
                      Direct Phone
                    </span>
                    <h4 style={{ fontSize: '1.18rem', color: '#0B1F4B', marginTop: '2px' }}>
                      <a href="tel:+919842783222" style={{ color: '#0B1F4B', fontWeight: 800 }}>+91 98427 83222</a>
                    </h4>
                    <p style={{ fontSize: '0.88rem', color: '#2A2D34' }}>Available 7 days a week for export consultations</p>
                  </div>
                </div>

                <div style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '16px',
                  background: '#FFFFFF',
                  padding: '20px',
                  borderRadius: '16px',
                  border: '1.5px solid #D9DCE3',
                  boxShadow: '0 4px 12px rgba(11, 31, 75, 0.05)'
                }}>
                  <div style={{ width: '44px', height: '44px', borderRadius: '10px', background: 'rgba(31, 79, 163, 0.12)', color: '#1F4FA3', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, border: '1px solid #6FA3E0' }}>
                    <Mail size={22} />
                  </div>
                  <div>
                    <span style={{ fontSize: '0.8rem', color: '#2A2D34', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 700 }}>
                      Official Email
                    </span>
                    <h4 style={{ fontSize: '1.1rem', color: '#0B1F4B', marginTop: '2px' }}>
                      <a href="mailto:info@blueskystones.com" style={{ color: '#1F4FA3', fontWeight: 700 }}>info@blueskystones.com</a>
                    </h4>
                    <p style={{ fontSize: '0.88rem', color: '#2A2D34' }}>Send blueprints, CAD models, and specifications</p>
                  </div>
                </div>

                <div style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '16px',
                  background: '#FFFFFF',
                  padding: '20px',
                  borderRadius: '16px',
                  border: '1.5px solid #D9DCE3',
                  boxShadow: '0 4px 12px rgba(11, 31, 75, 0.05)'
                }}>
                  <div style={{ width: '44px', height: '44px', borderRadius: '10px', background: '#F7F5F0', color: '#0B1F4B', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, border: '1px solid #D9DCE3' }}>
                    <MapPin size={22} />
                  </div>
                  <div>
                    <span style={{ fontSize: '0.8rem', color: '#2A2D34', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 700 }}>
                      Factory & Registered Address
                    </span>
                    <p style={{ fontSize: '0.94rem', color: '#0B1F4B', fontWeight: 700, marginTop: '2px', lineHeight: 1.5 }}>
                      72D/11A- Kudi Street, Manakkadu, Kootapalli, Tiruchengode - 637214, Namakkal District, Tamil Nadu, India
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Right Form Card */}
            <div style={{
              background: '#FFFFFF',
              borderRadius: '24px',
              border: '1.5px solid #D9DCE3',
              padding: '36px 30px',
              boxShadow: '0 10px 30px rgba(11, 31, 75, 0.08)'
            }}>
              <h3 style={{
                fontFamily: 'Cinzel, Georgia, serif',
                fontSize: '1.55rem',
                color: '#0B1F4B',
                fontWeight: 800,
                marginBottom: '8px'
              }}>
                Request an Export Estimate
              </h3>
              <p style={{ fontSize: '0.92rem', color: '#2A2D34', marginBottom: '24px' }}>
                Submit your requirements below and our inquiry system will deliver your request directly to <strong>info@blueskystones.com</strong>.
              </p>

              <form onSubmit={handleEmailSubmit}>
                
                <div style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', fontSize: '0.86rem', fontWeight: 700, color: '#0B1F4B', marginBottom: '6px' }}>
                    Your Full Name / Company Name *
                  </label>
                  <input 
                    type="text" 
                    required 
                    placeholder="e.g. Alexander Smith / Memorial Co."
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    style={{
                      width: '100%',
                      background: '#F7F5F0',
                      border: '1px solid #D9DCE3',
                      borderRadius: '8px',
                      padding: '11px 14px',
                      fontSize: '0.92rem',
                      color: '#0B1F4B'
                    }}
                  />
                </div>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                  gap: '14px',
                  marginBottom: '16px'
                }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, color: '#2A2D34', marginBottom: '6px' }}>
                      Phone Number *
                    </label>
                    <input 
                      type="tel" 
                      required 
                      placeholder="e.g. +1 555 123 4567"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      style={{
                        width: '100%',
                        background: '#F7F5F0',
                        border: '1px solid #D9DCE3',
                        borderRadius: '8px',
                        padding: '11px 14px',
                        fontSize: '0.92rem',
                        color: '#0B1F4B'
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, color: '#2A2D34', marginBottom: '6px' }}>
                      Email Address *
                    </label>
                    <input 
                      type="email" 
                      required 
                      placeholder="e.g. client@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      style={{
                        width: '100%',
                        background: '#F7F5F0',
                        border: '1px solid #D9DCE3',
                        borderRadius: '8px',
                        padding: '11px 14px',
                        fontSize: '0.92rem',
                        color: '#0B1F4B'
                      }}
                    />
                  </div>
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, color: '#2A2D34', marginBottom: '6px' }}>
                    Category of Interest
                  </label>
                  <select 
                    value={category} 
                    onChange={(e) => setCategory(e.target.value)}
                    style={{
                      width: '100%',
                      background: '#F7F5F0',
                      border: '1px solid #D9DCE3',
                      borderRadius: '8px',
                      padding: '11px 14px',
                      fontSize: '0.92rem',
                      color: '#0B1F4B',
                      cursor: 'pointer'
                    }}
                  >
                    <option value="Monuments & Headstones">Monuments & Headstones</option>
                    <option value="Set Monuments & Ensembles">Set Monuments & Ensembles</option>
                    <option value="Vases, Urns & Lanterns">Vases, Urns & Lanterns</option>
                    <option value="Bronze & Glass Infused Art">Bronze & Glass Infused Art</option>
                    <option value="Sculptures & Memorial Benches">Sculptures & Memorial Benches</option>
                    <option value="Lithography & Sandblasting">Lithography & Sandblasting</option>
                    <option value="Granite Slabs, Tiles & Colors">Granite Slabs, Tiles & Colors</option>
                    <option value="Full Container Load Export">Full Container Load Export</option>
                    <option value="Custom Bespoke Design">Custom Bespoke Design</option>
                  </select>
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, color: '#2A2D34', marginBottom: '6px' }}>
                    Selected Product / Item Reference (Optional)
                  </label>
                  <input 
                    type="text" 
                    placeholder="e.g. BSS-01-005, Paradiso, Lantern Heritage..."
                    value={itemRef}
                    onChange={(e) => setItemRef(e.target.value)}
                    style={{
                      width: '100%',
                      background: '#F7F5F0',
                      border: '1px solid #D9DCE3',
                      borderRadius: '8px',
                      padding: '11px 14px',
                      fontSize: '0.92rem',
                      color: '#0B1F4B'
                    }}
                  />
                </div>

                <div style={{ marginBottom: '22px' }}>
                  <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, color: '#2A2D34', marginBottom: '6px' }}>
                    Project Specifications / Dimensions (Optional)
                  </label>
                  <textarea 
                    rows={3} 
                    placeholder="Specify stone variety, dimensions, finish type, port of delivery, or special carving details..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    style={{
                      width: '100%',
                      background: '#F7F5F0',
                      border: '1px solid #D9DCE3',
                      borderRadius: '8px',
                      padding: '11px 14px',
                      fontSize: '0.92rem',
                      color: '#0B1F4B'
                    }}
                  />
                </div>

                <button 
                  type="submit" 
                  disabled={sending}
                  className="btn btn-primary-blue btn-lg" 
                  style={{ width: '100%', opacity: sending ? 0.75 : 1 }}
                >
                  {sending ? (
                    <>
                      <Loader2 size={17} className="animate-spin" /> Sending Inquiry to info@blueskystones.com...
                    </>
                  ) : (
                    <>
                      <Send size={17} /> Send Formal Inquiry by Email
                    </>
                  )}
                </button>

                {submitted && (
                  <div style={{
                    marginTop: '16px',
                    background: 'rgba(16, 185, 129, 0.1)',
                    border: '1px solid rgba(16, 185, 129, 0.35)',
                    borderRadius: '10px',
                    padding: '12px 14px',
                    color: '#065F46',
                    fontSize: '0.86rem',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}>
                    <CheckCircle2 size={18} color="#10B981" style={{ flexShrink: 0 }} />
                    <span>Thank you! Your inquiry has been sent to <strong>info@blueskystones.com</strong>.</span>
                  </div>
                )}

                {errorMsg && (
                  <div style={{
                    marginTop: '16px',
                    background: 'rgba(239, 68, 68, 0.08)',
                    border: '1px solid rgba(239, 68, 68, 0.3)',
                    borderRadius: '10px',
                    padding: '12px 14px',
                    color: '#991B1B',
                    fontSize: '0.86rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}>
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
