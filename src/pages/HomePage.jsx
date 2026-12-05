import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ArrowRight, Mail } from 'lucide-react';
import { CATALOG, ALL_PRODUCTS } from '../data/catalog';
import BufferedImage from '../components/BufferedImage';
import ManufacturingVideo from '../components/ManufacturingVideo';

const HERO_WALLPAPERS = [
  {
    src: '/assets/hero-granite-1.jpg',
    label: 'Vizag Blue & Exotic Granite Slabs'
  },
  {
    src: '/assets/hero-granite-2.jpg',
    label: 'Granite Memorials'
  },
  {
    src: '/assets/hero-granite-3.jpg',
    label: 'Natural Polished & Split-Face Granite'
  }
];

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSlide, setActiveSlide] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_WALLPAPERS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleQuickPill = (term) => {
    navigate(`/products?q=${encodeURIComponent(term)}`);
  };

  const activeDivisions = CATALOG.filter(c => c.id !== 'all_works');

  return (
    <div>
      {/* HERO SECTION */}
      <section className="home-hero-section">
        {HERO_WALLPAPERS.map((slide, index) => (
          <div
            key={slide.src}
            className="home-hero-bg"
            style={{
              backgroundImage: `linear-gradient(160deg, rgba(18, 96, 174, 0.54) 0%, rgba(28, 120, 204, 0.50) 50%, rgba(15, 84, 156, 0.56) 100%), url('${slide.src}')`,
              opacity: activeSlide === index ? 1 : 0
            }}
          />
        ))}

        <div className="container home-hero-inner">
          <h1 className="home-hero-title">
            Granite Headstones, Memorial Sets &amp; Slabs from Tiruchengode
          </h1>

          <p className="home-hero-subtitle">
            Cut, polished, and crated in Tamil Nadu for memorial retailers, stone yards, and importers. Order full container loads or custom CAD monuments directly from the factory.
          </p>

          {/* Search Form */}
          <form onSubmit={handleSearch} className="hero-search-form">
            <div className="hero-search-input-wrap">
              <Search size={18} color="#1F4FA3" style={{ flexShrink: 0 }} />
              <input
                type="text"
                placeholder="Search headstones, slabs, lanterns, benches..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search granite catalogue"
              />
            </div>
            <button type="submit" className="hero-search-btn">
              <span>Search Catalogue</span>
              <ArrowRight size={15} />
            </button>
          </form>

          {/* Quick Category Links */}
          <div className="hero-popular-tags" aria-label="Quick category filters">
            <span className="hero-popular-label">Categories:</span>
            {['Monuments', 'Lanterns', 'Bronze & Glass', 'Slabs', 'Benches'].map((tag) => (
              <button
                key={tag}
                type="button"
                className="hero-popular-btn"
                onClick={() => handleQuickPill(tag)}
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Typographic Trust Bar — Numbers and Text Only (No Icons, No Glass Boxes) */}
          <div className="trust-stats-strip">
            <div className="trust-stat-item">
              <strong className="trust-stat-num">{ALL_PRODUCTS.length}</strong>
              <span className="trust-stat-text">Designs in the catalogue</span>
            </div>
            <div className="trust-stat-item">
              <strong className="trust-stat-num">{activeDivisions.length}</strong>
              <span className="trust-stat-text">Product lines</span>
            </div>
            <div className="trust-stat-item">
              <strong className="trust-stat-num">2019</strong>
              <span className="trust-stat-text">Founded in Tiruchengode</span>
            </div>
            <div className="trust-stat-item">
              <strong className="trust-stat-num">3</strong>
              <span className="trust-stat-text">Export ports: Chennai, Tuticorin, Krishnapatnam</span>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="page-section">
        <div className="container">
          <div className="home-about-card">
            <div className="home-about-photo">
              <BufferedImage
                src="/monuments/DSC00038 - Copy (2).JPG"
                alt="Polished granite headstone and carved leaf relief at Blue Sky Stones"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center',
                  display: 'block'
                }}
              />
            </div>

            <div className="home-about-copy">
              <h2 className="section-title">
                Direct Quarry Sourcing &amp; Monument Fabrication in Tamil Nadu
              </h2>

              <p className="body-copy">
                Founded in 2019 by Mr. P.R. Govindarajan in Tiruchengode, Tamil Nadu, Blue Sky Stones manufactures and exports natural granite headstones, multi-piece kerb sets, gang-saw slabs, turned vases, lanterns, and carved memorials.
              </p>

              <p className="body-copy">
                We source raw blocks directly from South Indian quarries, cut to client CAD drawings on CNC bridge saws, dry-fit multi-piece sets on the factory floor, and pack in fumigated ISPM-15 timber crates for sea freight to the UK, Europe, the US, and Australia.
              </p>

              <div className="about-facts-grid">
                <div className="about-fact-item">Direct South Indian quarry blocks</div>
                <div className="about-fact-item">CNC diamond bridge cutting</div>
                <div className="about-fact-item">#50 to #3000 grit diamond polish</div>
                <div className="about-fact-item">ISPM-15 fumigated timber crates</div>
              </div>

              <div className="action-row">
                <Link to="/catalog" className="btn btn-primary-blue">
                  Open Catalogue <ArrowRight size={15} />
                </Link>
                <Link to="/about" className="btn btn-outline-blue">
                  About the Company
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MANUFACTURING FILM SHOWCASE */}
      <section className="page-section section-alt">
        <div className="container">
          <div className="video-section-header">
            <div>
              <h2 className="section-title">Inside Our Tiruchengode Manufacturing Floor</h2>
              <p className="section-desc">
                Watch raw South Indian granite blocks sawn, diamond-polished, and prepared for export container dispatch.
              </p>
            </div>
            <Link to="/factory" className="btn btn-outline-blue">
              Factory &amp; Equipment <ArrowRight size={15} />
            </Link>
          </div>

          <ManufacturingVideo />
        </div>
      </section>

      {/* PRODUCT LINES */}
      <section className="page-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Granite Product Lines</h2>
            <p className="section-desc">
              Select a product line to inspect individual photographs and request export pricing.
            </p>
          </div>

          <div className="cards-grid-3">
            {activeDivisions.map(cat => {
              const previewImg = cat.items[0]?.path || '/assets/logo-emblem.jpg';
              return (
                <div
                  key={cat.id}
                  onClick={() => navigate(`/products/${cat.id}`)}
                  className="product-card-clean"
                >
                  <div className="card-thumb-frame">
                    <BufferedImage
                      src={previewImg}
                      alt={cat.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      className="product-img-zoom"
                    />
                  </div>

                  <div className="card-body">
                    <div className="card-title-row">
                      <h3 className="card-title">{cat.name}</h3>
                      <span className="card-count">{cat.count}</span>
                    </div>
                    <p className="card-desc">{cat.description}</p>
                    <span className="card-link">
                      View {cat.count} designs <ArrowRight size={13} />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="section-footer-action">
            <Link to="/products" className="btn btn-primary-blue btn-lg">
              View All {ALL_PRODUCTS.length} Products <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* STONE WORKMANSHIP & FINISHES */}
      <section className="page-section section-alt">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Stone Finishing &amp; Workmanship</h2>
            <p className="section-desc">
              Four finishing processes carried out before final dry-fit inspection and export crating.
            </p>
          </div>

          <div className="cards-grid-4">
            {[
              {
                title: 'Hand Carving & Relief',
                img: CATALOG.find(c => c.id === 'sculptures_benches')?.items[0]?.path || '/monuments/DSC00045 - Copy (2).JPG',
                desc: 'Deep bas-relief carving for angels, floral borders, statues, and memorial benches.'
              },
              {
                title: 'Diamond Mirror Polishing',
                img: '/monuments/DSC00031 - Copy (2).JPG',
                desc: 'Progressive diamond abrasive heads from #50 to #3000 buff with zero surface wax.'
              },
              {
                title: 'Sandblasting & Lithography',
                img: CATALOG.find(c => c.id === 'lithography_engraving')?.items[0]?.path || '/monuments/DSC00079 - Copy (2).JPG',
                desc: 'Abrasive lettering, diamond-point portrait etching, and 24K gold-leaf inscriptions.'
              },
              {
                title: 'Bronze & Glass Fittings',
                img: CATALOG.find(c => c.id === 'bronze_glass')?.items[0]?.path || '/monuments/DSC00083 - Copy (2).JPG',
                desc: 'Cast bronze crosses, lanterns, and tempered glass panels anchored into granite.'
              }
            ].map((card) => (
              <div
                key={card.title}
                onClick={() => navigate('/craftsmanship')}
                className="product-card-clean"
              >
                <div className="card-thumb-frame">
                  <BufferedImage
                    src={card.img}
                    alt={card.title}
                    className="product-img-zoom"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>

                <div className="card-body">
                  <h3 className="card-title">{card.title}</h3>
                  <p className="card-desc">{card.desc}</p>
                  <span className="card-link">
                    See process details <ArrowRight size={13} />
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Direct Inquiry Banner */}
          <div className="home-inquiry-banner">
            <div className="inquiry-banner-copy">
              <h3 className="inquiry-banner-title">
                Send Drawings or Container Lists for Pricing
              </h3>
              <p className="inquiry-banner-desc">
                Contact Managing Director Mr. P.R. Govindarajan for custom dimensions, granite colour availability, and freight schedules from Chennai, Tuticorin, or Krishnapatnam.
              </p>
            </div>

            <div className="action-row">
              <Link to="/contact" className="btn btn-primary-blue btn-lg">
                <Mail size={17} /> Request an Export Quote
              </Link>
              <Link to="/catalog" className="btn btn-outline-blue btn-lg">
                View Catalogue
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
