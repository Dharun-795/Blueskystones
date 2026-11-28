import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  Phone, Mail, MapPin, ChevronDown, Menu, X, 
  ArrowRight, Download
} from 'lucide-react';
import { CATALOG, ALL_PRODUCTS } from '../data/catalog';
import { BrandEmblem, BrandBanner } from './BrandLogo';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpenMobile, setProductsOpenMobile] = useState(false);
  const [desktopDropdownOpen, setDesktopDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  // Close menus on route change
  useEffect(() => {
    setMobileOpen(false);
    setProductsOpenMobile(false);
    setDesktopDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  // Lock background page scroll when mobile menu is open so only the menu scrolls
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  // Close desktop dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDesktopDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleProductSelect = (catId) => {
    setMobileOpen(false);
    setDesktopDropdownOpen(false);
    navigate(`/products/${catId}`);
  };

  return (
    <>
      {!mobileOpen && (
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
              <Link to="/contact" className="top-wa-pill">
                <Mail size={13} /> Request Export Quote
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Main Sticky Header (Hidden when mobile full-screen menu is open) */}
      {!mobileOpen && (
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

              <Link 
                to="/catalog" 
                className={`nav-link-btn ${location.pathname === '/catalog' ? 'active' : ''}`}
              >
                Catalogue
              </Link>

              {/* Consolidated Products Dropdown (Works on Click/Tap & Hover) */}
              <div 
                ref={dropdownRef}
                className={`products-dropdown-container ${desktopDropdownOpen ? 'is-open' : ''}`}
                onMouseEnter={() => setDesktopDropdownOpen(true)}
                onMouseLeave={() => setDesktopDropdownOpen(false)}
              >
                <button 
                  type="button"
                  className={`nav-link-btn ${location.pathname.startsWith('/products') ? 'active' : ''}`}
                  onClick={() => setDesktopDropdownOpen((prev) => !prev)}
                  aria-expanded={desktopDropdownOpen}
                >
                  Products <ChevronDown size={15} />
                </button>

                <div className="products-dropdown-menu">
                  <div className="dropdown-col">
                    <div className="dropdown-col-header">Memorials</div>
                    {CATALOG.slice(0, 3).map(cat => (
                      <button 
                        key={cat.id} 
                        type="button"
                        className="dropdown-product-item"
                        onClick={() => handleProductSelect(cat.id)}
                      >
                        <span>{cat.shortName}</span>
                        <span className="dropdown-product-count">{cat.count}</span>
                      </button>
                    ))}
                  </div>

                  <div className="dropdown-col">
                    <div className="dropdown-col-header">Turned Stone & Art</div>
                    {CATALOG.slice(3, 6).map(cat => (
                      <button 
                        key={cat.id} 
                        type="button"
                        className="dropdown-product-item"
                        onClick={() => handleProductSelect(cat.id)}
                      >
                        <span>{cat.shortName}</span>
                        <span className="dropdown-product-count">{cat.count}</span>
                      </button>
                    ))}
                  </div>

                  <div className="dropdown-col">
                    <div className="dropdown-col-header">Slabs & Plant</div>
                    {CATALOG.slice(6).map(cat => (
                      <button 
                        key={cat.id} 
                        type="button"
                        className="dropdown-product-item"
                        onClick={() => handleProductSelect(cat.id)}
                      >
                        <span>{cat.shortName}</span>
                        <span className="dropdown-product-count">{cat.count}</span>
                      </button>
                    ))}
                  </div>

                  <div className="dropdown-footer-link">
                    <span>{ALL_PRODUCTS.length} granite designs across {CATALOG.length} product lines</span>
                    <Link 
                      to="/products" 
                      className="btn btn-sm btn-outline-sky"
                      onClick={() => setDesktopDropdownOpen(false)}
                    >
                      View All Products <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              </div>

              <Link 
                to="/craftsmanship" 
                className={`nav-link-btn ${location.pathname === '/craftsmanship' ? 'active' : ''}`}
              >
                Finishes
              </Link>

              <Link 
                to="/factory" 
                className={`nav-link-btn ${location.pathname === '/factory' ? 'active' : ''}`}
              >
                Factory
              </Link>

              <Link 
                to="/about" 
                className={`nav-link-btn ${location.pathname === '/about' ? 'active' : ''}`}
              >
                About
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
                type="button"
                className="mobile-nav-toggle"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                aria-expanded={mobileOpen}
              >
                <Menu size={24} />
              </button>
            </div>
          </div>
        </header>
      )}

      {/* Full-Screen Mobile Navigation Drawer (No top bar shown, scrolls independently) */}
      {mobileOpen && (
        <div className="mobile-nav-drawer" role="dialog" aria-modal="true" aria-label="Site navigation">
          <div className="mobile-drawer-topbar">
            <span className="mobile-drawer-title">Menu</span>
            <button
              type="button"
              className="mobile-drawer-close"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
            >
              <X size={24} />
            </button>
          </div>

          <div className="mobile-nav-links">
            <Link to="/" className="mobile-nav-link" onClick={() => setMobileOpen(false)}>
              Home
            </Link>

            <Link to="/catalog" className="mobile-nav-link" onClick={() => setMobileOpen(false)}>
              Catalogue
            </Link>

            <div className="mobile-products-group">
              <button 
                type="button"
                className="mobile-products-toggle"
                onClick={() => setProductsOpenMobile(!productsOpenMobile)}
                aria-expanded={productsOpenMobile}
              >
                <span>Products ({ALL_PRODUCTS.length})</span>
                <ChevronDown size={18} style={{ transform: productsOpenMobile ? 'rotate(180deg)' : 'none', transition: '0.2s' }} />
              </button>

              {productsOpenMobile && (
                <div className="mobile-product-list">
                  <Link 
                    to="/products" 
                    className="mobile-product-link"
                    onClick={() => setMobileOpen(false)}
                  >
                    <span>All Products</span>
                    <span className="dropdown-product-count">{ALL_PRODUCTS.length}</span>
                  </Link>
                  {CATALOG.map(cat => (
                    <Link
                      key={cat.id} 
                      to={`/products/${cat.id}`}
                      className="mobile-product-link"
                      onClick={() => setMobileOpen(false)}
                    >
                      <span>{cat.name}</span>
                      <span className="dropdown-product-count">{cat.count}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link to="/craftsmanship" className="mobile-nav-link" onClick={() => setMobileOpen(false)}>
              Finishes & Workmanship
            </Link>

            <Link to="/factory" className="mobile-nav-link" onClick={() => setMobileOpen(false)}>
              Factory & Process
            </Link>

            <Link to="/about" className="mobile-nav-link" onClick={() => setMobileOpen(false)}>
              About Us
            </Link>

            <Link to="/contact" className="mobile-nav-link" onClick={() => setMobileOpen(false)}>
              Contact
            </Link>

            <a 
              href="/Blue Sky Stones Catalogue.pdf" 
              download="Blue Sky Stones Catalogue.pdf"
              className="mobile-catalog-download"
              onClick={() => setMobileOpen(false)}
            >
              <Download size={17} /> Download PDF Catalogue
            </a>

            <Link to="/contact" className="mobile-quote-btn" onClick={() => setMobileOpen(false)}>
              Request an Export Quote
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
