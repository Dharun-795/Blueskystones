import * as React from "react";
import { Briefcase, MessageCircle, MapPin, Phone, Mail, Download, ShieldCheck } from "lucide-react";
// @ts-ignore
import { BrandEmblem, BrandBanner } from "../BrandLogo";

export default function AnimatedWaveFooter() {
  // Periodic cubic-bezier wave path: starts at (0,250) with control slope (+200,-100) and ends at (1800,250) with matching slope
  const wavePath1 = "M0 250 C300 120 600 380 900 250 C1200 120 1500 380 1800 250 V500 H0 V250 Z";
  const wavePath2 = "M0 280 C300 390 600 170 900 280 C1200 390 1500 170 1800 280 V500 H0 V280 Z";

  return (
    <footer style={{
      position: 'relative',
      background: 'linear-gradient(180deg, #F7F5F0 0%, #EFECE4 50%, #D9DCE3 100%)',
      color: '#2A2D34',
      paddingTop: '48px',
      overflow: 'hidden',
      borderTop: '1px solid #D9DCE3'
    }}>
      {/* Seamless Infinite Animated Wave Background (Two tiled 50% SVGs inside a 200% width flex track) */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        <div
          className="animate-wave"
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            height: '460px',
            width: '200%',
            minWidth: '3200px',
            display: 'flex'
          }}
        >
          {[0, 1].map((tileIdx) => (
            <svg
              key={tileIdx}
              viewBox="0 0 1800 500"
              preserveAspectRatio="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ height: '100%', width: '50%', flexShrink: 0, display: 'block' }}
            >
              <path d={wavePath1} fill="rgba(111, 163, 224, 0.16)" />
              <path d={wavePath2} fill="rgba(31, 79, 163, 0.11)" />
            </svg>
          ))}
        </div>
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '32px' }}>

          {/* Brand & Catalogue Download */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '20px' }}>
              <div style={{
                width: '90px',
                height: '90px',
                flexShrink: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <BrandEmblem />
              </div>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <BrandBanner style={{ height: '38px', width: 'auto' }} />
              </div>
            </div>

            <p style={{ fontSize: '0.9rem', color: '#2A2D34', marginBottom: '16px', lineHeight: 1.65, marginTop: '4px' }}>
              Direct South Indian quarry sourcing and diamond-cut granite memorials, slabs, vases, and bespoke stone sculptures.
            </p>
            
            {/* Prominent Catalogue Download Button */}
            <a 
              href="/Blue Sky Stones Catalogue.pdf" 
              download="Blue Sky Stones Catalogue.pdf"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: '#1F4FA3',
                color: '#FFFFFF',
                fontWeight: 700,
                padding: '12px 20px',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '0.92rem',
                textDecoration: 'none',
                boxShadow: '0 4px 14px rgba(31, 79, 163, 0.3)',
                transition: 'all 0.2s ease',
                width: '100%',
                justifyContent: 'center'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#0B1F4B';
                e.currentTarget.style.transform = 'translateY(-1px)';
                e.currentTarget.style.boxShadow = '0 6px 18px rgba(11, 31, 75, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#1F4FA3';
                e.currentTarget.style.transform = 'none';
                e.currentTarget.style.boxShadow = '0 4px 14px rgba(31, 79, 163, 0.3)';
              }}
            >
              <Download size={17} /> Download Catalogue (13.9 MB PDF)
            </a>
          </div>

          {/* Quick Navigation Links */}
          <div>
            <h3 style={{ marginBottom: '14px', fontSize: '0.84rem', fontWeight: 900, color: '#0B1F4B', textTransform: 'uppercase', letterSpacing: '1.5px' }}>
              Quick Navigation
            </h3>
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
              {[
                { href: '/', label: 'Home Overview' },
                { href: '/catalog', label: 'Master Catalog Page' },
                { href: '/products', label: 'All Product Categories' },
                { href: '/craftsmanship', label: 'Artisan Craftsmanship' },
                { href: '/factory', label: 'Factory & Machinery Hub' },
                { href: '/about', label: 'About Mr. P.R. Govindarajan' },
                { href: '/contact', label: 'Request an Export Quote' },
              ].map(link => (
                <a 
                  key={link.href} 
                  href={link.href} 
                  style={{ fontSize: '0.9rem', color: '#0B1F4B', fontWeight: 600, transition: 'all 0.2s', textDecoration: 'none' }}
                  onMouseOver={e => {
                    e.currentTarget.style.color = '#1F4FA3';
                    e.currentTarget.style.transform = 'translateX(3px)';
                  }}
                  onMouseOut={e => {
                    e.currentTarget.style.color = '#0B1F4B';
                    e.currentTarget.style.transform = 'none';
                  }}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact Details */}
          <div>
            <h3 style={{ marginBottom: '14px', fontSize: '0.84rem', fontWeight: 900, color: '#0B1F4B', textTransform: 'uppercase', letterSpacing: '1.5px' }}>
              Headquarters
            </h3>
            <address style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontStyle: 'normal', fontSize: '0.88rem', color: '#2A2D34' }}>
              <p style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', lineHeight: 1.5 }}>
                <MapPin size={17} style={{ color: '#1F4FA3', flexShrink: 0, marginTop: '2px' }} />
                <span>72D/11A- Kudi Street, Manakkadu, Kootapalli, Tiruchengode - 637214, Tamil Nadu, India</span>
              </p>
              <p style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Phone size={17} style={{ color: '#1F4FA3', flexShrink: 0 }} />
                <a href="tel:+919842783222" style={{ color: '#0B1F4B', fontWeight: 700, textDecoration: 'none' }}
                   onMouseOver={e => (e.currentTarget.style.color = '#1F4FA3')}
                   onMouseOut={e => (e.currentTarget.style.color = '#0B1F4B')}>
                  +91 98427 83222
                </a>
              </p>
              <p style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Mail size={17} style={{ color: '#1F4FA3', flexShrink: 0 }} />
                <a href="mailto:info@blueskystones.com" style={{ color: '#0B1F4B', fontWeight: 700, textDecoration: 'none' }}
                   onMouseOver={e => (e.currentTarget.style.color = '#1F4FA3')}
                   onMouseOut={e => (e.currentTarget.style.color = '#0B1F4B')}>
                  info@blueskystones.com
                </a>
              </p>
            </address>
          </div>

          {/* Inquiries & Export Certifications */}
          <div>
            <h3 style={{ marginBottom: '14px', fontSize: '0.84rem', fontWeight: 900, color: '#0B1F4B', textTransform: 'uppercase', letterSpacing: '1.5px' }}>
              Direct Inquiries
            </h3>
            <p style={{ fontSize: '0.88rem', color: '#2A2D34', marginBottom: '14px', lineHeight: 1.6 }}>
              Direct consultation with Managing Director Mr. P.R. Govindarajan for custom monument drawings and sea container loads.
            </p>
            <div style={{ display: 'flex', gap: '10px', marginBottom: '18px' }}>
              {[
                { href: 'mailto:info@blueskystones.com', icon: <Mail size={17} />, bg: '#1F4FA3', label: 'Email' },
                { href: 'tel:+919842783222', icon: <Phone size={17} />, bg: '#0B1F4B', label: 'Call' },
                { href: '/contact', icon: <Briefcase size={17} />, bg: '#E0A82E', label: 'Quote' },
              ].map(btn => (
                <a 
                  key={btn.label} 
                  href={btn.href} 
                  target={btn.href.startsWith('http') ? '_blank' : undefined} 
                  rel="noreferrer"
                  title={btn.label}
                  style={{
                    width: '40px', 
                    height: '40px', 
                    borderRadius: '50%',
                    background: '#FFFFFF',
                    border: '1.5px solid #D9DCE3',
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    color: '#0B1F4B', 
                    transition: 'all 0.2s ease', 
                    cursor: 'pointer',
                    boxShadow: '0 2px 6px rgba(11, 31, 75, 0.08)'
                  }}
                  onMouseOver={e => { 
                    e.currentTarget.style.background = btn.bg; 
                    e.currentTarget.style.color = btn.bg === '#E0A82E' ? '#0B1F4B' : '#FFFFFF';
                    e.currentTarget.style.borderColor = btn.bg;
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseOut={e => { 
                    e.currentTarget.style.background = '#FFFFFF'; 
                    e.currentTarget.style.color = '#0B1F4B';
                    e.currentTarget.style.borderColor = '#D9DCE3';
                    e.currentTarget.style.transform = 'none';
                  }}
                >
                  {btn.icon}
                </a>
              ))}
            </div>
            <div>
              <span style={{
                display: 'inline-flex', 
                alignItems: 'center',
                gap: '6px',
                padding: '6px 14px',
                borderRadius: '9999px',
                background: 'rgba(47, 181, 172, 0.15)',
                border: '1.5px solid #2FB5AC',
                color: '#0B1F4B',
                fontSize: '0.8rem',
                fontWeight: 800,
                boxShadow: '0 2px 6px rgba(11, 31, 75, 0.06)'
              }}>
                <ShieldCheck size={14} color="#2FB5AC" /> 100% Export Quality Certified
              </span>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div style={{
          marginTop: '48px',
          borderTop: '1px solid #D9DCE3',
          paddingTop: '24px',
          paddingBottom: '32px',
          textAlign: 'center',
          fontSize: '0.86rem',
          color: '#2A2D34'
        }}>
          <p>
            © 2019 - 2026 <strong style={{ color: '#0B1F4B' }}>Blue Sky Stones</strong>. All rights reserved. Precision Granite Solutions & Memorial Art • Tiruchengode, Tamil Nadu, India.
          </p>
        </div>
      </div>
    </footer>
  );
}
