import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, MessageCircle, ShieldCheck, Gem } from 'lucide-react';
import { CATALOG } from '../data/catalog';
import { BrandEmblem, BrandBanner } from './BrandLogo';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          
          {/* Brand Col */}
          <div>
            <div className="footer-brand" style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <div style={{
                width: '88px',
                height: '88px',
                flexShrink: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <BrandEmblem />
              </div>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <BrandBanner style={{ height: '36px', width: 'auto' }} />
              </div>
            </div>
            
            <p className="footer-text">
              Premier manufacturer and exporter of intricate natural granite gravestones, monuments, gangsaw slabs, plaques, vases, urns, lanterns, and innovative architectural stone art.
            </p>

            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <span style={{
                background: 'rgba(255, 255, 255, 0.08)',
                color: '#DFB743',
                fontSize: '0.74rem',
                fontWeight: 600,
                padding: '4px 10px',
                borderRadius: '6px',
                border: '1px solid rgba(223, 183, 67, 0.3)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px'
              }}>
                <ShieldCheck size={13} /> Strict Export Quality
              </span>

              <span style={{
                background: 'rgba(255, 255, 255, 0.08)',
                color: '#93C5FD',
                fontSize: '0.74rem',
                fontWeight: 600,
                padding: '4px 10px',
                borderRadius: '6px',
                border: '1px solid rgba(147, 197, 253, 0.3)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px'
              }}>
                <Gem size={13} /> 100% Natural Granite
              </span>
            </div>
          </div>

          {/* Product Categories */}
          <div>
            <h4 className="footer-col-title">Product Catalog</h4>
            <ul className="footer-links-list">
              {CATALOG.slice(0, 6).map(cat => (
                <li key={cat.id}>
                  <Link to={`/products/${cat.id}`}>{cat.shortName}</Link>
                </li>
              ))}
              <li>
                <Link to="/products" style={{ color: '#DFB743', fontWeight: 600 }}>
                  View All Categories →
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Pages */}
          <div>
            <h4 className="footer-col-title">Company & Process</h4>
            <ul className="footer-links-list">
              <li><Link to="/">Home Overview</Link></li>
              <li><Link to="/craftsmanship">Artisan Craftsmanship</Link></li>
              <li><Link to="/factory">Factory & Machinery</Link></li>
              <li><Link to="/about">About Mr. P.R. Govindarajan</Link></li>
              <li><Link to="/contact">Request a Custom Quote</Link></li>
            </ul>
          </div>

          {/* Contact Col */}
          <div>
            <h4 className="footer-col-title">Direct Inquiries</h4>
            <div className="footer-contact-row">
              <Phone size={15} />
              <div>
                <span>Call / WhatsApp:</span>
                <div><a href="tel:+919842783222" style={{ color: '#FFFFFF', fontWeight: 600 }}>+91 98427 83222</a></div>
              </div>
            </div>

            <div className="footer-contact-row">
              <Mail size={15} />
              <div>
                <span>Official Email:</span>
                <div><a href="mailto:info@blueskystones.com" style={{ color: '#E2E8F0' }}>info@blueskystones.com</a></div>
              </div>
            </div>

            <div className="footer-contact-row">
              <MapPin size={15} />
              <div>
                <span>Works & Office:</span>
                <div style={{ color: '#CBD5E1', fontSize: '0.82rem' }}>
                  72D/11A- Kudi Street, Manakkadu, Kootapalli, Tiruchengode - 637214, Tamil Nadu, India
                </div>
              </div>
            </div>

            <div style={{ marginTop: '14px' }}>
              <Link 
                to="/contact"
                className="btn btn-primary-blue btn-sm"
                style={{ width: '100%' }}
              >
                <Mail size={14} /> Request Export Quote
              </Link>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom-bar">
        <div className="container footer-bottom-inner">
          <p>© 2019 - 2026 <strong>Blue Sky Stones</strong>. All rights reserved. Precision Granite Solutions.</p>
          <p>Founded by Mr. P.R. Govindarajan • Tiruchengode, India</p>
        </div>
      </div>
    </footer>
  );
}
