import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  Phone, Mail, MapPin, ChevronDown, Menu, X, 
  Layers, Award, Flame, Sparkles, Gem, Paintbrush, 
  Grid3X3, Factory, Images, ArrowRight, MessageCircle,
  Download
} from 'lucide-react';
import { CATALOG, ALL_PRODUCTS } from '../data/catalog';
import { BrandEmblem, BrandBanner } from './BrandLogo';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpenMobile, setProductsOpenMobile] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileOpen(false);
    setProductsOpenMobile(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  const handleProductSelect = (catId) => {
    setMobileOpen(false);
    navigate(`/products/${catId}`);
  };

  const getCategoryIcon = (id) => {
    switch(id) {
      case 'monuments': return <Gem size={16} />;
      case 'set_monuments': return <Layers size={16} />;
      case 'plaques_value_added': return <Award size={16} />;
      case 'vases_lanterns': return <Flame size={16} />;
      case 'bronze_glass': return <Sparkles size={16} />;
      case 'sculptures_benches': return <Gem size={16} />;
      case 'lithography_engraving': return <Paintbrush size={16} />;
      case 'slabs_tiles_colors': return <Grid3X3 size={16} />;
      case 'factory_machinery': return <Factory size={16} />;
      default: return <Images size={16} />;
    }
  };

  return (
    <>
      <div className="top-announcement">
        <div className="container top-inner">
          <div className="top-left">
            <a href="tel:+919842783222" className="top-item">
              <Phone size={13} /> +91 98427 83222
            </a>
            <a href="mailto:info@blueskystones.com" className="top-item top-email">
              <Mail size={13} /> info@blueskystones.com
            </a>
            <span className="top-item top-location">
              <MapPin size={13} /> Tiruchengode, Tamil Nadu, India
            </span>
          </div>
          <div className="top-right">
            <Link 
              to="/contact"
              className="top-wa-pill"
            >
              <Mail size={13} /> Request Export Quote
            </Link>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand-container">
            <div className="brand-emblem-wrap">
              <BrandEmblem className="brand-emblem-img" />
            </div>
            <div className="brand-banner-wrap">
              <BrandBanner className="brand-banner-img" />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="desktop-nav">
            <Link 
              to="/" 
              className={`nav-link-btn ${location.pathname === '/' ? 'active' : ''}`}
            >
              Home
            </Link>

            {/* Master Catalog Link */}
            <Link 
              to="/catalog" 
              className={`nav-link-btn ${location.pathname === '/catalog' ? 'active' : ''}`}
            >
              Catalog
            </Link>

            {/* Single Consolidated Products Dropdown */}
            <div className="products-dropdown-container">
              <button 
                className={`nav-link-btn ${location.pathname.startsWith('/products') ? 'active' : ''}`}
                onClick={() => navigate('/products')}
              >
                Products <ChevronDown size={15} />
              </button>

              <div className="products-dropdown-menu">
                {/* Column 1: Memorials & Ensembles */}
                <div className="dropdown-col">
                  <div className="dropdown-col-header">
                    <Gem size={14} /> Memorial Structures
                  </div>
                  {CATALOG.slice(0, 3).map(cat => (
                    <div 
                      key={cat.id} 
                      className="dropdown-product-item"
                      onClick={() => handleProductSelect(cat.id)}
                      style={{ cursor: 'pointer' }}
                    >
                      {getCategoryIcon(cat.id)}
                      <span>{cat.shortName}</span>
                      <span className="dropdown-product-count">{cat.count}</span>
                    </div>
                  ))}
                </div>

                {/* Column 2: Art & Inlays */}
                <div className="dropdown-col">
                  <div className="dropdown-col-header">
                    <Sparkles size={14} /> Art & Fixtures
                  </div>
                  {CATALOG.slice(3, 6).map(cat => (
                    <div 
                      key={cat.id} 
                      className="dropdown-product-item"
                      onClick={() => handleProductSelect(cat.id)}
                      style={{ cursor: 'pointer' }}
                    >
                      {getCategoryIcon(cat.id)}
                      <span>{cat.shortName}</span>
                      <span className="dropdown-product-count">{cat.count}</span>
                    </div>
                  ))}
                </div>

                {/* Column 3: Raw Materials & Machinery */}
                <div className="dropdown-col">
                  <div className="dropdown-col-header">
                    <Factory size={14} /> Raw Materials & Plant
                  </div>
                  {CATALOG.slice(6).map(cat => (
                    <div 
                      key={cat.id} 
                      className="dropdown-product-item"
                      onClick={() => handleProductSelect(cat.id)}
                      style={{ cursor: 'pointer' }}
                    >
                      {getCategoryIcon(cat.id)}
                      <span>{cat.shortName}</span>
                      <span className="dropdown-product-count">{cat.count}</span>
                    </div>
                  ))}
                </div>

                <div className="dropdown-footer-link">
                  <span>Browse complete segregated collection of {ALL_PRODUCTS.length} items</span>
                  <Link to="/products" className="btn btn-sm btn-outline-sky">
                    View All Gallery <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            </div>

            <Link 
              to="/craftsmanship" 
              className={`nav-link-btn ${location.pathname === '/craftsmanship' ? 'active' : ''}`}
            >
              Craftsmanship
            </Link>

            <Link 
              to="/factory" 
              className={`nav-link-btn ${location.pathname === '/factory' ? 'active' : ''}`}
            >
              Factory & Process
            </Link>

            <Link 
              to="/about" 
              className={`nav-link-btn ${location.pathname === '/about' ? 'active' : ''}`}
            >
              About Us
            </Link>

            <Link 
              to="/contact" 
              className={`nav-link-btn ${location.pathname === '/contact' ? 'active' : ''}`}
            >
              Contact
            </Link>
          </nav>

          <div className="header-actions">
            <Link to="/contact" className="header-quote-btn">Request a Quote</Link>
            <button 
              className="mobile-nav-toggle"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="mobile-nav-drawer">
          <div className="mobile-nav-links">
            <Link to="/" className="mobile-nav-link">
              Home
            </Link>

            <Link to="/catalog" className="mobile-nav-link">
              Catalog
            </Link>

            <a 
              href="/Blue Sky Stones Catalogue.pdf" 
              download="Blue Sky Stones Catalogue.pdf"
              className="mobile-catalog-download"
            >
              <Download size={17} /> Download Catalogue PDF
            </a>

            <div className="mobile-products-group">
              <div 
                className="mobile-products-toggle"
                onClick={() => setProductsOpenMobile(!productsOpenMobile)}
                role="button"
                tabIndex={0}
                aria-expanded={productsOpenMobile}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    setProductsOpenMobile(!productsOpenMobile);
                  }
                }}
              >
                <span>Products</span>
                <ChevronDown size={18} style={{ transform: productsOpenMobile ? 'rotate(180deg)' : 'none', transition: '0.2s' }} />
              </div>

              {productsOpenMobile && (
                <div className="mobile-product-list">
                  <Link to="/products" className="mobile-product-link">
                    View All Products
                  </Link>
                  {CATALOG.map(cat => (
                    <Link
                      key={cat.id} 
                      to={`/products/${cat.id}`}
                      className="mobile-product-link"
                      onClick={() => setMobileOpen(false)}
                    >
                      {getCategoryIcon(cat.id)}
                      <span>{cat.name}</span>
                      <span className="dropdown-product-count">{cat.count}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link to="/craftsmanship" className="mobile-nav-link">
              Craftsmanship
            </Link>

            <Link to="/factory" className="mobile-nav-link">
              Factory & Process
            </Link>

            <Link to="/about" className="mobile-nav-link">
              About Us
            </Link>

            <Link to="/contact" className="mobile-nav-link">
              Contact
            </Link>

            <Link to="/contact" className="mobile-quote-btn">Request a Quote</Link>
          </div>
        </div>
      )}
    </>
  );
}
