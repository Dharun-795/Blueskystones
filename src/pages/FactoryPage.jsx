import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, Microchip, 
  Box, ArrowRight, Eye 
} from 'lucide-react';
import { CATALOG } from '../data/catalog';
import ProductModal from '../components/ProductModal';
import BufferedImage from '../components/BufferedImage';

export default function FactoryPage() {
  const factoryData = CATALOG.find(c => c.id === 'factory_machinery');
  const [modalItem, setModalItem] = useState(null);

  return (
    <div>
      {/* Hero */}
      <section className="page-hero">
        <div className="container page-hero-inner">
          <span className="section-tag tag-dark">PROCESSING EXCELLENCE</span>
          <h1 className="page-hero-title">Factory & Infrastructure Hub</h1>
          <p className="page-hero-subtitle">
            Explore our automated cutting equipment, heavy block yards, and stringent 5-stage quality inspection system.
          </p>
        </div>
      </section>

      {/* Main Info Section - Marble White (#F7F5F0) */}
      <section style={{ padding: '80px 0', backgroundColor: '#F7F5F0' }}>
        <div className="container">
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '40px',
            alignItems: 'center',
            marginBottom: '70px'
          }}>
            <div>
              <span className="section-tag">ENGINEERED FOR EXPORT</span>
              <h2 className="section-title">Heavy-Duty Machinery & Direct Sourcing</h2>
              <div className="title-line line-left"></div>
              
              <p style={{ fontSize: '1.05rem', color: '#2A2D34', lineHeight: 1.7, marginBottom: '20px' }}>
                Blue Sky Stones operates in strategic alliance with premier quarries and processing factories across Tamil Nadu and Andhra Pradesh. Our infrastructure enables high-volume gangsaw slab production and precise monument customization.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '28px' }}>
                <div style={{ display: 'flex', gap: '14px' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: 'rgba(31, 79, 163, 0.12)', color: '#1F4FA3', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, border: '1px solid rgba(111, 163, 224, 0.4)' }}>
                    <Microchip size={20} />
                  </div>
                  <div>
                    <h4 style={{ fontFamily: 'Cinzel', fontSize: '1.05rem', color: '#0B1F4B', fontWeight: 800, marginBottom: '4px' }}>
                      Laser-Guided CNC Bridge Saws
                    </h4>
                    <p style={{ fontSize: '0.88rem', color: '#2A2D34' }}>
                      Orthogonal precision diamond blade cutting guaranteeing dimensional tolerances within ±0.5mm.
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '14px' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: 'rgba(224, 168, 46, 0.16)', color: '#0B1F4B', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, border: '1px solid #E0A82E' }}>
                    <Box size={20} />
                  </div>
                  <div>
                    <h4 style={{ fontFamily: 'Cinzel', fontSize: '1.05rem', color: '#0B1F4B', fontWeight: 800, marginBottom: '4px' }}>
                      Fumigated Timber Export Packing
                    </h4>
                    <p style={{ fontSize: '0.88rem', color: '#2A2D34' }}>
                      Solid wood crates reinforced with plastic shrink wrap and impact foam to eliminate transit shocks.
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '14px' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: 'rgba(47, 181, 172, 0.15)', color: '#0B1F4B', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, border: '1px solid #2FB5AC' }}>
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <h4 style={{ fontFamily: 'Cinzel', fontSize: '1.05rem', color: '#0B1F4B', fontWeight: 800, marginBottom: '4px' }}>
                      Pre-Assembly Dry Fit Inspection
                    </h4>
                    <p style={{ fontSize: '0.88rem', color: '#2A2D34' }}>
                      Multi-piece monument sets and kerbs are dry-assembled on the factory floor before packing to ensure 100% fit.
                    </p>
                  </div>
                </div>
              </div>

              <Link to="/contact" className="btn btn-primary-blue">
                Schedule Factory Inspection / Container Inquiry <ArrowRight size={15} />
              </Link>
            </div>

            <div style={{
              borderRadius: '20px',
              overflow: 'hidden',
              boxShadow: '0 15px 35px rgba(11, 31, 75, 0.14)',
              border: '1.5px solid #D9DCE3'
            }}>
              <img 
                src={factoryData?.items[2]?.path || factoryData?.items[0]?.path || '/assets/hero-granite-1.jpg'} 
                alt="Factory Machinery" 
                style={{ width: '100%', height: '420px', objectFit: 'cover' }}
              />
            </div>
          </div>

          {/* Factory Photo Gallery - Image Only */}
          <div style={{ marginTop: '50px' }}>
            <div className="section-header text-center">
              <span className="section-tag">FACTORY PHOTO GALLERY</span>
              <h2 className="section-title">Behind the Scenes at Blue Sky Stones</h2>
              <div className="title-line"></div>
              <p className="section-desc">
                View our gang saws, bridge cutters, polishing machines, and raw block yards.
              </p>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
              gap: '20px'
            }}>
              {factoryData?.items.map(item => (
                <div 
                  key={item.path}
                  onClick={() => setModalItem(item)}
                  style={{
                    borderRadius: '14px',
                    overflow: 'hidden',
                    background: '#FFFFFF',
                    border: '1.5px solid #D9DCE3',
                    cursor: 'pointer',
                    boxShadow: '0 4px 12px rgba(11, 31, 75, 0.06)',
                    transition: '0.3s'
                  }}
                  className="product-card-clean"
                >
                  <div style={{ height: '230px', overflow: 'hidden', position: 'relative' }}>
                    <BufferedImage 
                      src={item.path} 
                      alt="Machinery & Infrastructure" 
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                      className="product-img-zoom"
                    />
                    <div style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'rgba(11, 31, 75, 0.38)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      opacity: 0,
                      transition: '0.2s',
                      zIndex: 3
                    }} className="card-quick-overlay">
                      <span style={{ background: '#0B1F4B', color: '#F7F5F0', border: '1px solid #E0A82E', padding: '6px 14px', borderRadius: '9999px', fontSize: '0.8rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <Eye size={14} color="#E0A82E" /> Quick View
                      </span>
                    </div>
                  </div>
                  <div style={{
                    padding: '13px 16px',
                    background: '#FFFFFF',
                    borderTop: '1px solid #D9DCE3'
                  }}>
                    <h4 style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '0.94rem',
                      fontWeight: 800,
                      color: '#0B1F4B',
                      margin: 0
                    }}>
                      {item.categoryName || 'Machinery & Manufacturing Hub'}
                    </h4>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Lightbox */}
      <ProductModal item={modalItem} onClose={() => setModalItem(null)} />
    </div>
  );
}
