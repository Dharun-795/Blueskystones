import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Download, Printer, Search, X, Mail, Eye, RotateCcw } from 'lucide-react';
import { CATALOG } from '../data/catalog';
import ProductModal from '../components/ProductModal';
import BufferedImage from '../components/BufferedImage';

const CATEGORY_META = {
  'monuments': { code: 'BSS-01', number: '01', name: 'Monuments & Headstones' },
  'set_monuments': { code: 'BSS-02', number: '02', name: 'Set Monuments & Ensembles' },
  'plaques_value_added': { code: 'BSS-03', number: '03', name: 'Plaques & Memorial Keepsakes' },
  'vases_lanterns': { code: 'BSS-04', number: '04', name: 'Vases, Urns & Lanterns' },
  'bronze_glass': { code: 'BSS-05', number: '05', name: 'Bronze & Glass Art' },
  'sculptures_benches': { code: 'BSS-06', number: '06', name: 'Sculptures & Benches' },
  'lithography_engraving': { code: 'BSS-07', number: '07', name: 'Lithography & Sandblasting' },
  'slabs_tiles_colors': { code: 'BSS-08', number: '08', name: 'Granite Slabs, Tiles & Colors' },
  'factory_machinery': { code: 'BSS-09', number: '09', name: 'Factory & Manufacturing Hub' }
};

export default function CatalogPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [modalItem, setModalItem] = useState(null);
  const navigate = useNavigate();

  const curatedCategories = useMemo(() => {
    return CATALOG.filter(cat => cat.id !== 'all_works').map(cat => {
      const meta = CATEGORY_META[cat.id] || {
        code: 'BSS-00',
        number: '00',
        name: cat.name
      };

      const enrichedItems = cat.items.map((item, idx) => {
        const itemNumber = String(idx + 1).padStart(3, '0');
        const productCode = `${meta.code}-${itemNumber}`;
        return {
          ...item,
          productCode,
          categoryNumber: meta.number,
          categoryMeta: meta
        };
      });

      return {
        ...cat,
        meta,
        enrichedItems
      };
    });
  }, []);

  const allCuratedProducts = useMemo(() => {
    return curatedCategories.flatMap(c => c.enrichedItems);
  }, [curatedCategories]);

  const filteredProducts = useMemo(() => {
    let list = (selectedCategory === 'all')
      ? allCuratedProducts
      : (curatedCategories.find(c => c.id === selectedCategory)?.enrichedItems || []);

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(item => (
        item.categoryName.toLowerCase().includes(q) ||
        (item.subCategory && item.subCategory.toLowerCase().includes(q)) ||
        (item.productCode && item.productCode.toLowerCase().includes(q))
      ));
    }

    return list;
  }, [selectedCategory, searchQuery, allCuratedProducts, curatedCategories]);

  return (
    <div className="catalog-master-page">
      {/* 1. CATALOG HERO */}
      <section className="page-hero">
        <div className="container page-hero-inner">
          <h1 className="page-hero-title">Blue Sky Stones Catalogue</h1>
          <p className="page-hero-subtitle">
            {allCuratedProducts.length} granite monuments, kerb sets, plaques, vases, lanterns, benches, and gang-saw slabs.
          </p>

          <div className="hero-actions-bar">
            <a
              href="/Blue Sky Stones Catalogue.pdf"
              download="Blue Sky Stones Catalogue.pdf"
              className="btn btn-primary-blue"
            >
              <Download size={17} /> Download PDF Catalogue (13.9 MB)
            </a>

            <button
              type="button"
              onClick={() => window.print()}
              className="btn btn-hero-ghost"
            >
              <Printer size={16} /> Print Catalogue
            </button>

            <Link to="/contact" className="btn btn-gold">
              <Mail size={16} /> Request Export Quote
            </Link>
          </div>
        </div>
      </section>

      {/* 2. FILTER & GALLERY WORKSPACE */}
      <section className="page-section">
        <div className="container">
          <div className="filter-card">
            <div className="cat-tabs-wrap-container">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={`cat-wrap-pill ${selectedCategory === 'all' ? 'active' : ''}`}
              >
                <span>All Lines</span>
                <span className="badge-count">{allCuratedProducts.length}</span>
              </button>

              {curatedCategories.map(cat => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`cat-wrap-pill ${selectedCategory === cat.id ? 'active' : ''}`}
                >
                  <span>{cat.meta.name}</span>
                  <span className="badge-count">{cat.items.length}</span>
                </button>
              ))}
            </div>

            <div className="filter-bar-row">
              <div className="filter-status-left">
                <span className="filter-count-label">
                  Showing <strong>{filteredProducts.length}</strong> of <strong>{allCuratedProducts.length}</strong> items
                </span>

                {(selectedCategory !== 'all' || searchQuery) && (
                  <button
                    type="button"
                    onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
                    className="filter-reset-btn"
                  >
                    <RotateCcw size={13} /> Reset Filters
                  </button>
                )}
              </div>

              <div className="filter-search-box">
                <Search size={16} color="#1F4FA3" style={{ flexShrink: 0 }} />
                <input
                  type="text"
                  placeholder="Filter by category or code..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label="Filter catalogue items"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="filter-clear-btn"
                    aria-label="Clear search"
                  >
                    <X size={15} />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* 3. PRODUCTS GALLERY GRID */}
          {filteredProducts.length > 0 ? (
            <div className="gallery-grid">
              {filteredProducts.map(item => (
                <div
                  key={item.productCode}
                  onClick={() => setModalItem(item)}
                  className="product-card-clean"
                >
                  <div className="gallery-thumb-frame">
                    <BufferedImage
                      src={item.path}
                      alt={item.categoryName}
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
                    <h4 className="gallery-card-title" title={item.categoryName}>
                      {item.categoryName}
                    </h4>

                    <button
                      type="button"
                      className="gallery-quote-icon-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/contact?cat=${encodeURIComponent(item.categoryName)}&ref=${encodeURIComponent(item.productCode)}`);
                      }}
                      title="Request Email Quote"
                      aria-label={`Request quote for ${item.productCode}`}
                    >
                      <Mail size={15} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state-box">
              <h3>No items match this filter</h3>
              <p>Clear the current search or switch product lines.</p>
              <button
                type="button"
                onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}
                className="btn btn-primary-blue"
              >
                Reset Filters
              </button>
            </div>
          )}

          {/* 4. BOTTOM CONTAINER INQUIRY */}
          <div className="home-inquiry-banner">
            <div className="inquiry-banner-copy">
              <h2 className="inquiry-banner-title">
                Container Orders &amp; Custom CAD Monuments
              </h2>
              <p className="inquiry-banner-desc">
                We load full container loads (FCL) and consolidated crate shipments of headstones, kerb sets, and slabs to seaports across the UK, Europe, the US, and Australia.
              </p>
            </div>

            <div className="action-row">
              <Link to="/contact" className="btn btn-gold">
                <Mail size={17} /> Request Export Quote
              </Link>
              <a
                href="/Blue Sky Stones Catalogue.pdf"
                download="Blue Sky Stones Catalogue.pdf"
                className="btn btn-primary-blue"
              >
                <Download size={17} /> Download PDF Catalogue
              </a>
            </div>
          </div>
        </div>
      </section>

      {modalItem && (
        <ProductModal
          item={modalItem}
          onClose={() => setModalItem(null)}
        />
      )}
    </div>
  );
}
