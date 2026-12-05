import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Eye } from 'lucide-react';
import { CATALOG } from '../data/catalog';
import ProductModal from '../components/ProductModal';
import BufferedImage from '../components/BufferedImage';
import ManufacturingVideo from '../components/ManufacturingVideo';

export default function FactoryPage() {
  const factoryData = CATALOG.find(c => c.id === 'factory_machinery');
  const [modalItem, setModalItem] = useState(null);

  return (
    <div>
      {/* Hero */}
      <section className="page-hero">
        <div className="container page-hero-inner">
          <h1 className="page-hero-title">Factory &amp; Processing Equipment</h1>
          <p className="page-hero-subtitle">
            Block yards, gang saws, bridge cutters, and export crating facilities in Tamil Nadu.
          </p>
        </div>
      </section>

      {/* Main Info Section */}
      <section className="page-section">
        <div className="container">
          {/* Lead Manufacturing Operations Video */}
          <div className="factory-video-block">
            <div className="section-header">
              <h2 className="section-title">Manufacturing Process in Action</h2>
              <p className="section-desc">
                Block sawing, diamond polishing, and stone finishing inside our Tamil Nadu processing facility.
              </p>
            </div>
            <ManufacturingVideo />
          </div>

          <div className="split-grid">
            <div className="split-copy">
              <h2 className="section-title">Machinery, Dry-Fit Inspection &amp; Export Crating</h2>

              <p className="body-copy">
                Blue Sky Stones works with quarries and processing units across Tamil Nadu and Andhra Pradesh to saw raw blocks, polish gang-saw slabs, and fabricate custom memorial orders.
              </p>

              <div className="factory-spec-list">
                <div className="factory-spec-item">
                  <h3 className="factory-spec-title">CNC Diamond Bridge Saws</h3>
                  <p className="factory-spec-desc">
                    Programmed diamond blade cutting for headstones, base blocks, kerbs, and architectural slabs.
                  </p>
                </div>

                <div className="factory-spec-item">
                  <h3 className="factory-spec-title">Pre-Shipment Dry-Fit Assembly</h3>
                  <p className="factory-spec-desc">
                    Multi-piece monument sets and kerb ensembles are dry-assembled on the shop floor before packing to verify joints and alignment.
                  </p>
                </div>

                <div className="factory-spec-item">
                  <h3 className="factory-spec-title">ISPM-15 Fumigated Timber Crates</h3>
                  <p className="factory-spec-desc">
                    Seaworthy hardwood crates lined with foam and shrink wrap for container dispatch through Chennai, Tuticorin, and Krishnapatnam.
                  </p>
                </div>
              </div>

              <div className="action-row">
                <Link to="/contact" className="btn btn-primary-blue">
                  Request Container Quotation <ArrowRight size={15} />
                </Link>
              </div>
            </div>

            <div className="split-photo-frame">
              <BufferedImage
                src={factoryData?.items[2]?.path || factoryData?.items[0]?.path || '/assets/hero-granite-1.jpg'}
                alt="Granite cutting and polishing machinery at Blue Sky Stones"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          </div>

          {/* Factory Photo Gallery */}
          <div className="factory-gallery-block">
            <div className="section-header">
              <h2 className="section-title">Factory &amp; Yard Photographs</h2>
              <p className="section-desc">
                Gang saws, bridge cutters, polishing lines, and raw block yards.
              </p>
            </div>

            <div className="gallery-grid">
              {factoryData?.items.map(item => (
                <div
                  key={item.path}
                  onClick={() => setModalItem(item)}
                  className="product-card-clean"
                >
                  <div className="gallery-thumb-frame">
                    <BufferedImage
                      src={item.path}
                      alt="Machinery and factory floor at Blue Sky Stones"
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                      className="product-img-zoom"
                    />
                    <div className="card-quick-overlay">
                      <span className="quick-view-pill">
                        <Eye size={14} /> Inspect
                      </span>
                    </div>
                  </div>
                  <div className="gallery-card-footer">
                    <h4 className="gallery-card-title">
                      {item.categoryName || 'Machinery & Manufacturing Hub'}
                    </h4>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ProductModal item={modalItem} onClose={() => setModalItem(null)} />
    </div>
  );
}
