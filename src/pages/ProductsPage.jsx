import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { 
  Search, X, SlidersHorizontal, Landmark, Layers, 
  Award, Flame, Sparkles, Gem, Paintbrush, Grid3X3, 
  Factory, Images, RotateCcw, ArrowDown 
} from 'lucide-react';
import { CATALOG, ALL_PRODUCTS } from '../data/catalog';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';

export default function ProductsPage() {
  const { categoryId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [selectedCat, setSelectedCat] = useState(categoryId || 'all');
  const [selectedSub, setSelectedSub] = useState('all');
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [visibleCount, setVisibleCount] = useState(48);
  const [modalItem, setModalItem] = useState(null);

  // Sync with URL params
  useEffect(() => {
    if (categoryId) {
      setSelectedCat(categoryId);
      setSelectedSub('all');
    } else {
      setSelectedCat('all');
    }
  }, [categoryId]);

  useEffect(() => {
    const q = searchParams.get('q');
    if (q !== null) {
      setSearchQuery(q);
    }
  }, [searchParams]);

  // Handle Category Change
  const handleCatChange = (catId) => {
    setSelectedCat(catId);
    setSelectedSub('all');
    setVisibleCount(48);
    if (catId === 'all') {
      navigate('/products');
    } else {
      navigate(`/products/${catId}`);
    }
  };

  // Get available subcategories for current category
  const availableSubcategories = useMemo(() => {
    let pool = (selectedCat === 'all')
      ? ALL_PRODUCTS
      : (CATALOG.find(c => c.id === selectedCat)?.items || []);
    const subs = Array.from(new Set(pool.map(item => item.subCategory).filter(Boolean)));
    return subs;
  }, [selectedCat]);

  // Filtered Items
  const filteredItems = useMemo(() => {
    let list = (selectedCat === 'all')
      ? [...ALL_PRODUCTS]
      : [...(CATALOG.find(c => c.id === selectedCat)?.items || [])];

    // Filter by Subcategory
    if (selectedSub !== 'all') {
      list = list.filter(item => item.subCategory.toLowerCase() === selectedSub.toLowerCase());
    }

    // Filter by Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(item => (
        item.categoryName.toLowerCase().includes(q) ||
        (item.subCategory && item.subCategory.toLowerCase().includes(q))
      ));
    }

    return list;
  }, [selectedCat, selectedSub, searchQuery]);

  const displayedItems = filteredItems.slice(0, visibleCount);
  const remaining = filteredItems.length - displayedItems.length;

  const resetAllFilters = () => {
    setSelectedCat('all');
    setSelectedSub('all');
    setSearchQuery('');
    setVisibleCount(48);
    navigate('/products');
  };

  const getCategoryIcon = (id) => {
    switch(id) {
      case 'monuments': return <Landmark size={15} />;
      case 'set_monuments': return <Layers size={15} />;
      case 'plaques_value_added': return <Award size={15} />;
      case 'vases_lanterns': return <Flame size={15} />;
      case 'bronze_glass': return <Sparkles size={15} />;
      case 'sculptures_benches': return <Gem size={15} />;
      case 'lithography_engraving': return <Paintbrush size={15} />;
      case 'slabs_tiles_colors': return <Grid3X3 size={15} />;
      case 'factory_machinery': return <Factory size={15} />;
      default: return <Images size={15} />;
    }
  };

  const currentCategoryData = CATALOG.find(c => c.id === selectedCat);

  return (
    <div>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container page-hero-inner">
          <span className="section-tag tag-dark">
            {currentCategoryData ? currentCategoryData.name.toUpperCase() : 'COMPLETE PRODUCT CATALOG'}
          </span>
          <h1 className="page-hero-title">
            {currentCategoryData ? currentCategoryData.name : 'Master Stone & Memorial Gallery'}
          </h1>
          <p className="page-hero-subtitle">
            {currentCategoryData 
              ? currentCategoryData.description 
              : `Browse our complete catalog of ${ALL_PRODUCTS.length} handcrafted monuments, slabs, vases, plaques, and sculptures.`}
          </p>
        </div>
      </section>

      {/* Main Catalog Workspace */}
      <section style={{ padding: '36px 0 36px', backgroundColor: 'var(--bg-page)' }}>
        <div className="container">
          
          {/* Controls Box */}
          <div style={{
            background: '#FFFFFF',
            borderRadius: '16px',
            border: '1px solid var(--border-light)',
            padding: '24px',
            boxShadow: '0 2px 12px rgba(11, 28, 51, 0.05)',
            marginBottom: '32px'
          }}>
            
            {/* WRAPPED CATEGORY TABS */}
            <div className="cat-tabs-wrap-container">
              <button 
                onClick={() => handleCatChange('all')}
                className={`cat-wrap-pill ${selectedCat === 'all' ? 'active' : ''}`}
              >
                <Images size={15} /> All Products
                <span className="badge-count">{ALL_PRODUCTS.length}</span>
              </button>

              {CATALOG.map(cat => (
                <button 
                  key={cat.id}
                  onClick={() => handleCatChange(cat.id)}
                  className={`cat-wrap-pill ${selectedCat === cat.id ? 'active' : ''}`}
                >
                  {getCategoryIcon(cat.id)}
                  <span>{cat.shortName}</span>
                  <span className="badge-count">{cat.count}</span>
                </button>
              ))}
            </div>

            {/* Sub-Filters & Search Bar */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '14px'
            }}>
              
              {/* Sub-category pills */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#0B1F4B', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <SlidersHorizontal size={13} color="#1F4FA3" /> Sub-types:
                </span>
                
                <button 
                  onClick={() => { setSelectedSub('all'); setVisibleCount(24); }}
                  style={{
                    background: selectedSub === 'all' ? '#1F4FA3' : '#F7F5F0',
                    color: selectedSub === 'all' ? '#FFFFFF' : '#2A2D34',
                    border: '1px solid #D9DCE3',
                    padding: '4px 10px',
                    borderRadius: '6px',
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  All
                </button>

                {availableSubcategories.map(sub => (
                  <button 
                    key={sub}
                    onClick={() => { setSelectedSub(sub); setVisibleCount(24); }}
                    style={{
                      background: selectedSub === sub ? '#1F4FA3' : '#F7F5F0',
                      color: selectedSub === sub ? '#FFFFFF' : '#2A2D34',
                      border: '1px solid #D9DCE3',
                      padding: '4px 10px',
                      borderRadius: '6px',
                      fontSize: '0.78rem',
                      fontWeight: 500,
                      cursor: 'pointer'
                    }}
                  >
                    {sub}
                  </button>
                ))}
              </div>

              {/* Search Control */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  background: '#F7F5F0',
                  border: '1px solid #D9DCE3',
                  borderRadius: '8px',
                  padding: '6px 12px',
                  width: '240px'
                }}>
                  <Search size={15} color="#1F4FA3" style={{ marginRight: '6px' }} />
                  <input 
                    type="text" 
                    placeholder="Filter by category..."
                    value={searchQuery}
                    onChange={(e) => { setSearchQuery(e.target.value); setVisibleCount(24); }}
                    style={{ background: 'transparent', width: '100%', fontSize: '0.86rem', color: '#0B1F4B' }}
                  />
                  {searchQuery && (
                    <button onClick={() => setSearchQuery('')} style={{ background: 'none', cursor: 'pointer', color: '#2A2D34' }}>
                      <X size={13} />
                    </button>
                  )}
                </div>
              </div>

            </div>

            {/* Status Bar */}
            <div style={{
              marginTop: '14px',
              paddingTop: '10px',
              borderTop: '1px dashed var(--border-light)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontSize: '0.82rem',
              color: 'var(--text-muted)'
            }}>
              <span>
                Showing <strong>{displayedItems.length}</strong> of <strong>{filteredItems.length}</strong> designs
              </span>

              {(selectedCat !== 'all' || selectedSub !== 'all' || searchQuery) && (
                <button 
                  onClick={resetAllFilters}
                  style={{
                    background: 'none',
                    color: 'var(--blue-700)',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  <RotateCcw size={12} /> Reset Filters
                </button>
              )}
            </div>

          </div>

          {/* Product Grid */}
          {filteredItems.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '50px 20px',
              background: '#FFFFFF',
              borderRadius: '16px',
              border: '1px dashed var(--border-subtle)'
            }}>
              <Images size={40} color="#94A3B8" style={{ margin: '0 auto 12px' }} />
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--blue-900)', marginBottom: '6px' }}>
                No Designs Found
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', maxWidth: '420px', margin: '0 auto 16px' }}>
                Try clearing your filter or selecting a different category tab.
              </p>
              <button onClick={resetAllFilters} className="btn btn-gold btn-sm">
                Reset All Filters
              </button>
            </div>
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
              gap: '20px'
            }}>
              {displayedItems.map(item => (
                <ProductCard 
                  key={item.path} 
                  item={item} 
                  onInspect={(itm) => setModalItem(itm)} 
                />
              ))}
            </div>
          )}

          {/* Pagination Controls - Compact Horizontal Bar */}
          {remaining > 0 && (
            <div style={{
              marginTop: '26px',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '12px'
            }}>
              <button 
                onClick={() => setVisibleCount(prev => prev + 48)}
                className="btn btn-primary-blue"
              >
                <ArrowDown size={16} /> Load Next {Math.min(48, remaining)} Designs ({remaining} remaining)
              </button>

              <button 
                onClick={() => setVisibleCount(filteredItems.length)}
                className="btn btn-outline-blue"
              >
                Show All {filteredItems.length} Designs
              </button>
            </div>
          )}

        </div>
      </section>

      {/* Lightbox / Modal */}
      <ProductModal 
        item={modalItem} 
        onClose={() => setModalItem(null)} 
      />

    </div>
  );
}
