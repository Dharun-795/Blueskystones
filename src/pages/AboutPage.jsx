import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Building2, Gem, 
  Clock, Award, ArrowRight 
} from 'lucide-react';
import { BrandEmblem } from '../components/BrandLogo';

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="page-hero">
        <div className="container page-hero-inner">
          <span className="section-tag tag-dark">COMPANY HERITAGE</span>
          <h1 className="page-hero-title">About Blue Sky Stones</h1>
          <p className="page-hero-subtitle">
            Founded with a passion for world-class granite craftsmanship and seamless international export delivery.
          </p>
        </div>
      </section>

      {/* Main Story - Marble White (#F7F5F0) */}
      <section className="page-section-pad" style={{ padding: '75px 0', backgroundColor: '#F7F5F0' }}>
        <div className="container">
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
            gap: '36px',
            alignItems: 'center',
            marginBottom: '56px'
          }}>
            
            {/* Medallion / Founder Box - Midnight Navy & Charcoal Granite with Royal Gold Border */}
            <div className="founder-card" style={{
              background: 'linear-gradient(135deg, #0B1F4B 0%, #2A2D34 100%)',
              borderRadius: '24px',
              padding: '34px 24px',
              color: '#F7F5F0',
              textAlign: 'center',
              boxShadow: '0 20px 40px rgba(11, 31, 75, 0.2)',
              border: '1px solid rgba(111, 163, 224, 0.3)'
            }}>
              <div style={{
                width: '150px',
                height: '150px',
                margin: '0 auto 20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <BrandEmblem />
              </div>

              <blockquote style={{
                fontSize: '0.98rem',
                fontStyle: 'italic',
                color: '#F7F5F0',
                lineHeight: 1.65,
                marginBottom: '18px'
              }}>
                "The urge of becoming an entrepreneur towards this field has effectively engaged us in trading and exporting all kinds of granites with strict quality standards and prompt time delivery."
              </blockquote>

              <strong style={{ display: 'block', fontFamily: 'Cinzel', fontSize: '1.15rem', color: '#E0A82E' }}>
                P.R. GOVINDARAJAN
              </strong>
              <span style={{ fontSize: '0.78rem', color: '#D9DCE3', textTransform: 'uppercase', letterSpacing: '1.5px' }}>
                Founder & Managing Director
              </span>
            </div>

            {/* Story Details */}
            <div>
              <span className="section-tag">WHO WE ARE</span>
              <h2 className="section-title">Your One-Stop Supermarket for All Granite Solutions</h2>
              <div className="title-line line-left"></div>

              <p style={{ fontSize: '1rem', color: '#0B1F4B', lineHeight: 1.68, marginBottom: '14px' }}>
                Incorporated in <strong>2019</strong> by <strong>Mr. P.R. Govindarajan</strong>, Blue Sky Stones was established to source and manufacture the most intricate models of gravestones, monuments, slabs, and architectural products.
              </p>

              <p style={{ fontSize: '0.95rem', color: '#2A2D34', lineHeight: 1.68, marginBottom: '14px' }}>
                Operating from the granite hub of <strong>Tiruchengode in Tamil Nadu, India</strong>, our strategic partnerships with several carefully selected factories ensure exceptional quality control, timely sea container dispatches, and customized stone treatments including flaming, abrasive sandblasting, hand relief carving, and diamond finishing.
              </p>

              <p style={{ fontSize: '0.95rem', color: '#2A2D34', lineHeight: 1.68, marginBottom: '24px' }}>
                We proudly serve memorial retailers, cemetery authorities, landscaping contractors, and stone distributors across Europe, the Americas, Asia-Pacific, and domestic markets.
              </p>

              <Link to="/contact" className="btn btn-gold">
                Connect With Us for Your Projects <ArrowRight size={15} />
              </Link>
            </div>

          </div>

          {/* 4 Pillars Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
            gap: '20px'
          }}>
            {[
              {
                icon: <Gem size={28} />,
                color: '#E0A82E',
                title: 'Pure Natural Granites',
                desc: 'Absolute Black, Paradiso, Indian Aurora, Vizag Blue, Quartzite, and exotic multi-color granites sourced directly.'
              },
              {
                icon: <Building2 size={28} />,
                color: '#1F4FA3',
                title: 'Custom CAD Modeling',
                desc: 'Full custom 2D & 3D architectural drawing support tailored to exact client dimensions prior to cutting.'
              },
              {
                icon: <Clock size={28} />,
                color: '#E0A82E',
                title: 'Punctual Delivery',
                desc: 'Direct container port coordination from Chennai, Tuticorin, and Krishnapatnam for on-time global transit.'
              },
              {
                icon: <Award size={28} />,
                color: '#1F4FA3',
                title: '100% Satisfaction',
                desc: 'Strict quality inspections verifying flawless polish, zero cracks, and perfect edge alignments on every shipment.'
              }
            ].map((pillar) => (
              <div
                key={pillar.title}
                style={{
                  background: '#FFFFFF',
                  borderRadius: '16px',
                  border: '1.5px solid #D9DCE3',
                  padding: '24px',
                  boxShadow: '0 4px 14px rgba(11, 31, 75, 0.05)'
                }}
              >
                <div style={{ color: pillar.color, marginBottom: '12px' }}>{pillar.icon}</div>
                <h4 style={{ fontFamily: 'Cinzel', fontSize: '1.1rem', color: '#0B1F4B', fontWeight: 800, marginBottom: '8px' }}>
                  {pillar.title}
                </h4>
                <p style={{ fontSize: '0.86rem', color: '#2A2D34', lineHeight: 1.6 }}>
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>
    </div>
  );
}
