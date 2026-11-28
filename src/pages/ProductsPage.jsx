import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { Search, X, RotateCcw, ArrowDown } from 'lucide-react';
import { CATALOG, ALL_PRODUCTS } from '../data/catalog';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';

export default function ProductsPage() {
  const { categoryId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [selectedCat, setSelectedCat] = useState(categoryId || 'all');
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [visibleCount, setVisibleCount] = useState(48);
  const [modalItem, setModalItem] = useState(null);

  useEffect(() => {
    if (categoryId) {
      setSelectedCat(categoryId);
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

  const handleCatChange = (catId) => {
    setSelectedCat(catId);
    setVisibleCount(48);
    if (catId === 'all') {
      navigate('/products');
    } else {
      navigate(`/products/${catId}`);
    }
  };

  const filteredItems = useMemo(() => {
    let list = (selectedCat === 'all')
      ? [...ALL_PRODUCTS]
      : [...(CATALOG.find(c => c.id === selectedCat)?.items || [])];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(item => (
        item.categoryName.toLowerCase().includes(q) ||
        (item.subCategory && item.subCategory.toLowerCase().includes(q)) ||
        (item.filename && item.filename.toLowerCase().includes(q))
      ));
    }

    return list;
  }, [selectedCat, searchQuery]);

  const displayedItems = filteredItems.slice(0, visibleCount);
  const remaining = filteredItems.length - displayedItems.length;

  const resetAllFilters = () => {
    setSelectedCat('all');
    setSearchQuery('');
    setVisibleCount(48);
    navigate('/products');
  };

  const currentCategoryData = CATALOG.find(c => c.id === selectedCat);

  return (
    <div>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container page-hero-inner">
          <h1 className="page-hero-title">
            {currentCategoryData ? currentCategoryData.name : 'All Granite Products'}
          </h1>
          <p className="page-hero-subtitle">
            {currentCategoryData
              ? currentCategoryData.description
              : `${ALL_PRODUCTS.length} granite headstones, kerb sets, vases, lanterns, plaques, benches, and slabs.`}
          </p>
        </div>
      </section>

      {/* Main Catalog Workspace */}
      <section className="page-section">
        <div className="container">
          <div className="filter-card">
            <div className="cat-tabs-wrap-container">
              <button
                type="button"
                onClick={() => handleCatChange('all')}
                className={`cat-wrap-pill ${selectedCat === 'all' ? 'active' : ''}`}
              >
                <span>All Products</span>
                <span className="badge-count">{ALL_PRODUCTS.length}</span>
              </button>

              {CATALOG.map(cat => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCatChange(cat.id)}
                  className={`cat-wrap-pill ${selectedCat === cat.id ? 'active' : ''}`}
                >
                  <span>{cat.shortName}</span>
                  <span className="badge-count">{cat.count}</span>
                </button>
              ))}
            </div>

            <div className="filter-bar-row">
              <div className="filter-status-left">
                <span className="filter-count-label">
                  Showing <strong>{displayedItems.length}</strong> of <strong>{filteredItems.length}</strong> items
                </span>

                {(selectedCat !== 'all' || searchQuery) && (
                  <button
                    type="button"
                    onClick={resetAllFilters}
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
                  placeholder="Filter by category..."
                  value={searchQuery}
                  onChange={(e) => { setSearchQuery(e.target.value); setVisibleCount(48); }}
                  aria-label="Filter products"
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

          {/* Product Grid */}
          {filteredItems.length === 0 ? (
            <div className="empty-state-box">
              <h3>No items match this filter</h3>
              <p>Clear your search or select another product line.</p>
              <button type="button" onClick={resetAllFilters} className="btn btn-primary-blue">
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="gallery-grid">
              {displayedItems.map(item => (
                <ProductCard
                  key={item.path}
                  item={item}
                  onInspect={(itm) => setModalItem(itm)}
                />
              ))}
            </div>
          )}

          {/* Pagination Controls */}
          {remaining > 0 && (
            <div className="pagination-bar">
              <button
                type="button"
                onClick={() => setVisibleCount(prev => prev + 48)}
                className="btn btn-primary-blue"
              >
                <ArrowDown size={16} /> Load Next {Math.min(48, remaining)} ({remaining} remaining)
              </button>

              <button
                type="button"
                onClick={() => setVisibleCount(filteredItems.length)}
                className="btn btn-outline-blue"
              >
                Show All {filteredItems.length}
              </button>
            </div>
          )}
        </div>
      </section>

      <ProductModal
        item={modalItem}
        onClose={() => setModalItem(null)}
      />
    </div>
  );
}
