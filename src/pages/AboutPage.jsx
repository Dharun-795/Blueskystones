import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BrandEmblem } from '../components/BrandLogo';

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="page-hero">
        <div className="container page-hero-inner">
          <h1 className="page-hero-title">About Blue Sky Stones</h1>
          <p className="page-hero-subtitle">
            Granite monument manufacturer and slab exporter founded in 2019 in Tiruchengode, Tamil Nadu.
          </p>
        </div>
      </section>

      {/* Main Story */}
      <section className="page-section">
        <div className="container">
          <div className="split-grid">
            <div className="founder-card">
              <div className="founder-emblem-box">
                <BrandEmblem />
              </div>

              <blockquote className="founder-quote">
                &ldquo;The urge of becoming an entrepreneur towards this field has effectively engaged us in trading and exporting all kinds of granites with strict quality standards and prompt time delivery.&rdquo;
              </blockquote>

              <strong className="founder-name">P.R. GOVINDARAJAN</strong>
              <span className="founder-role">Founder &amp; Managing Director</span>
            </div>

            <div className="split-copy">
              <h2 className="section-title">Granite Monuments, Kerb Sets &amp; Slabs from South India</h2>

              <p className="body-copy">
                Incorporated in <strong>2019</strong> by <strong>Mr. P.R. Govindarajan</strong>, Blue Sky Stones sources quarry blocks and manufactures gravestones, multi-piece kerb sets, gang-saw slabs, vases, lanterns, and carved memorials.
              </p>

              <p className="body-copy">
                Operating from <strong>Tiruchengode in Tamil Nadu, India</strong>, we work with partner quarries and processing plants across Tamil Nadu and Andhra Pradesh to handle block sawing, diamond polishing, flaming, abrasive sandblasting, hand relief carving, and sea container packing.
              </p>

              <p className="body-copy">
                We supply memorial retailers, cemetery authorities, stone yards, and wholesale distributors across Europe, the UK, North America, Australia, and India.
              </p>

              <div className="action-row">
                <Link to="/contact" className="btn btn-gold">
                  Request an Export Quote <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>

          {/* 4 Pillars Grid (Clean Typography, No Decorative Icons) */}
          <div className="cards-grid-4">
            {[
              {
                title: 'South Indian Granite Varieties',
                desc: 'Absolute Black, Paradiso, Indian Aurora, Vizag Blue, Quartzite, and multi-colour blocks sourced from regional quarries.'
              },
              {
                title: '2D & 3D CAD Shop Drawings',
                desc: 'Shop drawings prepared to client dimensions and cemetery regulations before cutting begins.'
              },
              {
                title: 'Three East & South Coast Ports',
                desc: 'Container loading and customs clearance through Chennai, Tuticorin, and Krishnapatnam ports.'
              },
              {
                title: 'Dry-Fit & Crate Inspection',
                desc: 'Every multi-piece monument set is dry-assembled on the factory floor before packing into ISPM-15 timber crates.'
              }
            ].map((pillar) => (
              <div key={pillar.title} className="info-card">
                <h3 className="card-title">{pillar.title}</h3>
                <p className="card-desc">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
