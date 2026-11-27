import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Download, Printer, Search, X, 
  Mail, Sparkles, Layers, Award, Flame, Gem, Paintbrush, 
  Grid3X3, Factory, Landmark, Eye, RotateCcw
} from 'lucide-react';
import { CATALOG } from '../data/catalog';
import ProductModal from '../components/ProductModal';
import BufferedImage from '../components/BufferedImage';

const CATEGORY_META = {
  'monuments': {
    code: 'BSS-01',
    number: '01',
    name: 'Monuments & Headstones',
    icon: Landmark,
    description: 'Mastercrafted headstones, gravestones, and memorial monuments with exquisite carving and diamond polishing.'
  },
  'set_monuments': {
    code: 'BSS-02',
    number: '02',
    name: 'Set Monuments & Ensembles',
    icon: Layers,
    description: 'Complete multi-piece memorial ensembles, ledger stones, curbing, corner posts, and matching headstones.'
  },
  'plaques_value_added': {
    code: 'BSS-03',
    number: '03',
    name: 'Plaques & Memorial Keepsakes',
    icon: Award,
    description: 'Fine parchment plaques, open-book memorials, desk stones, tribute plates, and customized memorial gifts.'
  },
  'vases_lanterns': {
    code: 'BSS-04',
    number: '04',
    name: 'Vases, Urns & Lanterns',
    icon: Flame,
    description: 'Polished granite vases, heritage round/square lanterns, urns, and bronze window lights.'
  },
  'bronze_glass': {
    code: 'BSS-05',
    number: '05',
    name: 'Bronze & Glass Art',
    icon: Sparkles,
    description: 'Artistic fusion of premium natural granite with cast bronze statuary and crystal glass inlays.'
  },
  'sculptures_benches': {
    code: 'BSS-06',
    number: '06',
    name: 'Sculptures & Benches',
    icon: Gem,
    description: 'Hand-sculpted granite benches, ornamental statues, wildlife motifs, and bespoke artistic features.'
  },
  'lithography_engraving': {
    code: 'BSS-07',
    number: '07',
    name: 'Lithography & Sandblasting',
    icon: Paintbrush,
    description: 'Precision lithographic artwork, sandblasted motifs, portrait etchings, and gold-leaf lettering.'
  },
  'slabs_tiles_colors': {
    code: 'BSS-08',
    number: '08',
    name: 'Granite Slabs, Tiles & Colors',
    icon: Grid3X3,
    description: 'Export-grade raw blocks, gang-saw polished slabs, quartzite, Paradiso, and exotic color varieties.'
  },
  'factory_machinery': {
    code: 'BSS-09',
    number: '09',
    name: 'Factory & Manufacturing Hub',
    icon: Factory,
    description: 'State-of-the-art CNC bridge cutters, polishing lines, quarry blocks, and precision fabrication infrastructure.'
  }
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
        name: cat.name,
        icon: Landmark,
        description: cat.description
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
        (item.subCategory && item.subCategory.toLowerCase().includes(q))
      ));
    }

    return list;
  }, [selectedCategory, searchQuery, allCuratedProducts, curatedCategories]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="catalog-master-page" style={{ background: '#F7F5F0', minHeight: '100vh', paddingBottom: '36px' }}>
      
      {/* 1. CLEAN, CENTERED ARCHITECTURAL CATALOG HERO - DEEP NAVY BLUE */}
      <section style={{
        background: `
          linear-gradient(160deg, rgba(6, 17, 46, 0.86) 0%, rgba(11, 31, 75, 0.80) 50%, rgba(6, 17, 46, 0.88) 100%),
          url('/assets/hero-granite-1.jpg')
        `,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        color: '#F7F5F0',
        padding: '68px 20px 62px',
        textAlign: 'center',
        boxShadow: '0 6px 22px rgba(11, 31, 75, 0.18)'
      }}>
        <div className="container" style={{ maxWidth: '880px', margin: '0 auto' }}>
          <h1 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2.2rem, 4vw, 3.1rem)',
            fontWeight: 900,
            lineHeight: 1.18,
            marginBottom: '14px',
            letterSpacing: '-0.02em',
            color: '#F7F5F0'
          }}>
            Blue Sky Stones <span style={{ color: '#6FA3E0' }}>Official Catalogue</span>
          </h1>

          <p style={{
            fontSize: 'clamp(0.98rem, 1.6vw, 1.1rem)',
            color: '#D9DCE3',
            maxWidth: '720px',
            margin: '0 auto 28px',
            lineHeight: 1.65
          }}>
            Browse our curated collection of {allCuratedProducts.length} export-grade granite monuments, set memorials, plaques, vases, lanterns, sculptures, and gang-saw slabs.
          </p>

          {/* Clean Centered Action Buttons */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center', alignItems: 'center' }}>
            <a 
              href="/Blue Sky Stones Catalogue.pdf" 
              download="Blue Sky Stones Catalogue.pdf"
              className="btn btn-primary-blue"
              style={{
                padding: '12px 24px',
                borderRadius: '8px',
                fontSize: '0.92rem',
                textDecoration: 'none'
              }}
            >
              <Download size={17} /> Download PDF Catalogue (13.9 MB)
            </a>

            <button 
              onClick={handlePrint}
              style={{
                background: 'rgba(255, 255, 255, 0.12)',
                color: '#F7F5F0',
                border: '1px solid rgba(217, 220, 227, 0.35)',
                padding: '12px 20px',
                borderRadius: '8px',
                fontWeight: 600,
                fontSize: '0.9rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                cursor: 'pointer',
                backdropFilter: 'blur(6px)',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.12)';
              }}
            >
              <Printer size={16} /> Print / Save PDF
            </button>

            <Link 
              to="/contact"
              className="btn btn-gold"
              style={{
                padding: '12px 20px',
                borderRadius: '8px',
                fontSize: '0.9rem',
                textDecoration: 'none'
              }}
            >
              <Mail size={16} /> Request Email Quote
            </Link>
          </div>
        </div>
      </section>

      {/* 2. UNIFIED FILTER & DEPARTMENT WORKSPACE */}
      <section style={{ padding: '40px 20px 20px' }}>
        <div className="container" style={{ maxWidth: '1280px', margin: '0 auto' }}>
          
          {/* Clean Unified White Filter Card */}
          <div style={{
            background: '#FFFFFF',
            borderRadius: '16px',
            border: '1px solid #D9DCE3',
            padding: '24px',
            marginBottom: '30px',
            boxShadow: '0 2px 12px rgba(11, 31, 75, 0.05)'
          }}>
            {/* Department Selection Pills */}
            <div className="cat-tabs-wrap-container" style={{ marginBottom: '18px', paddingBottom: '18px' }}>
              <button
                onClick={() => setSelectedCategory('all')}
                className={`cat-wrap-pill ${selectedCategory === 'all' ? 'active' : ''}`}
              >
                All Departments
                <span className="badge-count">{allCuratedProducts.length}</span>
              </button>

              {curatedCategories.map(cat => {
                const IconComponent = cat.meta.icon;
                const isSelected = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`cat-wrap-pill ${isSelected ? 'active' : ''}`}
                  >
                    <IconComponent size={15} />
                    <span>{cat.meta.name}</span>
                    <span className="badge-count">{cat.items.length}</span>
                  </button>
                );
              })}
            </div>

            {/* Bottom Row of Filter Card: Active Category Info / Search Input / Count */}
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '16px',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '0.86rem', color: '#2A2D34' }}>
                  Showing <strong style={{ color: '#0B1F4B' }}>{filteredProducts.length}</strong> of <strong>{allCuratedProducts.length}</strong> designs
                </span>

                {(selectedCategory !== 'all' || searchQuery) && (
                  <button
                    onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
                    style={{
                      background: 'none',
                      color: '#1F4FA3',
                      fontSize: '0.84rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}
                  >
                    <RotateCcw size={13} /> Reset Filters
                  </button>
                )}
              </div>

              {/* Compact Search Input */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                background: '#F7F5F0',
                border: '1px solid #D9DCE3',
                borderRadius: '8px',
                padding: '7px 12px',
                width: '260px'
              }}>
                <Search size={15} color="#1F4FA3" style={{ marginRight: '8px', flexShrink: 0 }} />
                <input 
                  type="text"
                  placeholder="Filter by category..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{
                    width: '100%',
                    background: 'transparent',
                    fontSize: '0.86rem',
                    color: '#0B1F4B'
                  }}
                />
                {searchQuery && (
                  <button 
                    onClick={() => setSearchQuery('')}
                    style={{ background: 'none', cursor: 'pointer', color: '#2A2D34', display: 'flex' }}
                  >
                    <X size={14} />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* 3. PRODUCTS DISPLAY: GALLERY GRID WITH CATEGORY NAME */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '22px'
          }}>
            {filteredProducts.map(item => (
              <div 
                key={item.productCode}
                onClick={() => setModalItem(item)}
                className="product-card-clean"
              >
                <div style={{ position: 'relative', width: '100%', height: '235px', background: '#ECEAE3', overflow: 'hidden' }}>
                  <BufferedImage 
                    src={item.path} 
                    alt={item.categoryName}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block'
                    }}
                    className="product-img-zoom"
                  />

                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'rgba(11, 31, 75, 0.35)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: 0,
                    transition: 'opacity 0.2s ease',
                    zIndex: 3
                  }} className="card-quick-overlay">
                    <span style={{
                      background: '#0B1F4B',
                      color: '#F7F5F0',
                      border: '1px solid rgba(255, 255, 255, 0.25)',
                      fontWeight: 600,
                      fontSize: '0.78rem',
                      padding: '6px 14px',
                      borderRadius: '9999px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px'
                    }}>
                      <Eye size={14} /> Quick View
                    </span>
                  </div>
                </div>

                {/* Category Name Card Footer */}
                <div style={{
                  padding: '13px 16px',
                  background: '#FFFFFF',
                  borderTop: '1px solid #D9DCE3',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '10px'
                }}>
                  <h4 style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '0.94rem',
                    fontWeight: 800,
                    color: '#0B1F4B',
                    margin: 0,
                    lineHeight: 1.3,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap'
                  }} title={item.categoryName}>
                    {item.categoryName}
                  </h4>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/contact?cat=${encodeURIComponent(item.categoryName)}&ref=${encodeURIComponent(item.productCode)}`);
                    }}
                    title="Request Email Quote"
                    style={{
                      background: 'rgba(31, 79, 163, 0.1)',
                      color: '#1F4FA3',
                      border: '1px solid rgba(31, 79, 163, 0.28)',
                      borderRadius: '8px',
                      width: '32px',
                      height: '32px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = '#1F4FA3';
                      e.currentTarget.style.color = '#FFFFFF';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(31, 79, 163, 0.1)';
                      e.currentTarget.style.color = '#1F4FA3';
                    }}
                  >
                    <Mail size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredProducts.length === 0 && (
            <div style={{ textAlign: 'center', padding: '60px 20px', background: '#FFFFFF', borderRadius: '12px', border: '1px solid #D9DCE3' }}>
              <Search size={40} color="#1F4FA3" style={{ marginBottom: '12px' }} />
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#0B1F4B', marginBottom: '6px' }}>No designs match your filter</h3>
              <p style={{ color: '#2A2D34', fontSize: '0.9rem', marginBottom: '18px' }}>Try clearing the current category or search filter.</p>
              <button 
                onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}
                className="btn btn-primary-blue btn-sm"
              >
                Reset All Filters
              </button>
            </div>
          )}

        </div>
      </section>

      {/* 4. BOTTOM WHOLESALE INQUIRY & EXPORT LOGISTICS SECTION */}
      <section style={{ padding: '40px 20px 20px' }}>
        <div className="container" style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{
            background: '#FFFFFF',
            borderRadius: '16px',
            border: '1px solid #D9DCE3',
            color: '#0B1F4B',
            padding: '36px 40px',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '30px',
            justifyContent: 'space-between',
            alignItems: 'center',
            boxShadow: '0 4px 18px rgba(11, 31, 75, 0.05)'
          }}>
            <div style={{ maxWidth: '650px' }}>
              <h2 style={{ fontSize: '1.65rem', fontWeight: 800, marginBottom: '10px', color: '#0B1F4B' }}>
                Need a Custom Container Quotation or Bespoke CAD Carving?
              </h2>
              <p style={{ color: '#2A2D34', fontSize: '0.96rem', lineHeight: 1.65, margin: 0 }}>
                We fulfill full container loads (FCL) and consolidated shipments of memorial headstones, ledger sets, and slabs directly to seaports across the UK, Europe, USA, and Australia.
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              <Link 
                to="/contact"
                className="btn btn-gold"
              >
                <Mail size={17} /> Request Formal Email Quote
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

      {/* Lightbox / Image Modal */}
      {modalItem && (
        <ProductModal 
          item={modalItem} 
          onClose={() => setModalItem(null)} 
        />
      )}

    </div>
  );
}
