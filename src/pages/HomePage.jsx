import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Search, ArrowRight, Landmark, Layers, Award, 
  Flame, Sparkles, Gem, Paintbrush, Grid3X3, 
  Factory, Images, ShieldCheck, CheckCircle2,
  Truck, MessageCircle, Mail 
} from 'lucide-react';
import { CATALOG, ALL_PRODUCTS } from '../data/catalog';
import BufferedImage from '../components/BufferedImage';

const HERO_WALLPAPERS = [
  {
    src: '/assets/hero-granite-1.jpg',
    label: 'Vizag Blue & Exotic Granite Slabs'
  },
  {
    src: '/assets/hero-granite-2.jpg',
    label: 'Mastercrafted Granite Memorials'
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
    }, 5500);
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

  const getCategoryIcon = (id) => {
    switch(id) {
      case 'monuments': return <Landmark size={20} />;
      case 'set_monuments': return <Layers size={20} />;
      case 'plaques_value_added': return <Award size={20} />;
      case 'vases_lanterns': return <Flame size={20} />;
      case 'bronze_glass': return <Sparkles size={20} />;
      case 'sculptures_benches': return <Gem size={20} />;
      case 'lithography_engraving': return <Paintbrush size={20} />;
      case 'slabs_tiles_colors': return <Grid3X3 size={20} />;
      case 'factory_machinery': return <Factory size={20} />;
      default: return <Images size={20} />;
    }
  };

  return (
    <div>
      
      {/* SIGNATURE HERO GRADIENT (#0B1F4B -> #1F4FA3 60% -> #6FA3E0) OVER 3 GRANITE WALLPAPERS */}
      <section
        data-floo-hero="true"
        className="home-hero-section"
        style={{
          backgroundColor: '#0B1F4B',
          color: '#F7F5F0',
          padding: '85px 0 55px',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: '0 8px 28px rgba(11, 31, 75, 0.25)'
        }}
      >
        {/* Crossfading 3-Image Granite Wallpaper Layers with Deep Navy Blue Overlay */}
        {HERO_WALLPAPERS.map((slide, index) => (
          <div
            key={slide.src}
            data-floo-hero-bg="true"
            data-active={activeSlide === index ? 'true' : 'false'}
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: `
                linear-gradient(160deg, rgba(6, 17, 46, 0.84) 0%, rgba(11, 31, 75, 0.76) 50%, rgba(6, 17, 46, 0.88) 100%),
                url('${slide.src}')
              `,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              opacity: activeSlide === index ? 1 : 0,
              transform: activeSlide === index ? 'scale(1.02)' : 'scale(1)',
              transition: 'opacity 1.2s ease-in-out',
              pointerEvents: 'none',
              zIndex: 1
            }}
          />
        ))}

        <div
          data-floo-hero-content="true"
          className="container"
          style={{ textAlign: 'center', maxWidth: '980px', position: 'relative', zIndex: 2 }}
        >

          <h1
            className="floo-hero-item home-hero-title"
            style={{
              '--floo-delay': '60ms',
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.75rem, 4.5vw, 3.5rem)',
              fontWeight: 900,
              letterSpacing: '-0.025em',
              lineHeight: 1.18,
              marginBottom: '16px',
              color: '#F7F5F0'
            }}
          >
            Timeless <span style={{ color: '#6FA3E0' }}>Granite Memorials</span> & Mastercrafted Stone Art
          </h1>

          <p
            className="floo-hero-item home-hero-subtitle"
            style={{
              '--floo-delay': '160ms',
              fontSize: 'clamp(0.92rem, 1.8vw, 1.15rem)',
              color: '#F7F5F0',
              maxWidth: '820px',
              margin: '0 auto 28px',
              lineHeight: 1.65,
              fontWeight: 400
            }}
          >
            Your trusted single-source supplier for premium Gravestones, Monuments, Gangsaw Slabs, Plaques, Vases, Lanterns, and Architectural Sculptures. Serving global clients with strict export quality standards.
          </p>

          {/* Quick Search Bar */}
          <form
            onSubmit={handleSearch}
            className="floo-hero-item hero-search-form"
            style={{
              '--floo-delay': '260ms',
              maxWidth: '680px',
              margin: '0 auto 18px',
              display: 'flex',
              background: '#F7F5F0',
              borderRadius: '10px',
              padding: '6px 6px 6px 16px',
              boxShadow: '0 8px 25px rgba(11, 31, 75, 0.45)',
              alignItems: 'center',
              border: '1px solid #D9DCE3'
            }}
          >
            <div className="hero-search-input-wrap" style={{ display: 'flex', alignItems: 'center', flex: 1, width: '100%' }}>
              <Search size={18} color="#1F4FA3" style={{ marginRight: '10px', flexShrink: 0 }} />
              <input 
                type="text" 
                placeholder="Search Monuments, Slabs, Lanterns..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  flex: 1,
                  width: '100%',
                  background: 'transparent',
                  fontSize: '0.94rem',
                  color: '#0B1F4B',
                  fontWeight: 500
                }}
              />
            </div>
            <button 
              type="submit" 
              className="hero-search-btn"
              style={{
                borderRadius: '7px',
                padding: '11px 22px',
                background: '#1F4FA3',
                color: '#FFFFFF',
                fontWeight: 700,
                fontSize: '0.9rem',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                transition: 'all 0.2s ease',
                boxShadow: '0 2px 10px rgba(31, 79, 163, 0.35)',
                flexShrink: 0
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = '#0B1F4B'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = '#1F4FA3'; }}
            >
              <span>Search Catalog</span> <ArrowRight size={15} />
            </button>
          </form>

          {/* Popular Searches */}
          <div className="hero-popular-tags" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '34px', fontSize: '0.82rem' }}>
            <span style={{ fontWeight: 700, color: '#D9DCE3' }}>Popular:</span>
            {['Monuments', 'Lanterns', 'Bronze & Glass', 'Quartzite Slabs', 'Memorial Benches', 'Plaques'].map((tag, idx) => (
              <React.Fragment key={tag}>
                {idx > 0 && <span style={{ color: '#6FA3E0' }}>•</span>}
                <button 
                  onClick={() => handleQuickPill(tag)}
                  style={{
                    background: 'transparent',
                    color: '#F7F5F0',
                    padding: '2px 4px',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'color 0.15s ease'
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = '#6FA3E0'; e.currentTarget.style.textDecoration = 'underline'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = '#F7F5F0'; e.currentTarget.style.textDecoration = 'none'; }}
                >
                  {tag}
                </button>
              </React.Fragment>
            ))}
          </div>

          {/* Metric Stats Banner - Midnight Navy & Sky Granite Glass Cards */}
          <div
            className="hero-stats-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))',
              gap: '14px',
              textAlign: 'left'
            }}
          >
            {[
              { icon: <Landmark size={20} />, value: `${ALL_PRODUCTS.length}+`, label: 'Crafted Designs' },
              { icon: <Layers size={20} />, value: `${CATALOG.length} Divisions`, label: 'Segregated Categories' },
              { icon: <ShieldCheck size={20} />, value: '100% Export', label: 'Quality Standards' },
              { icon: <Truck size={20} />, value: 'On-Time', label: 'Global Delivery' }
            ].map((stat) => (
              <div
                key={stat.label}
                className="hero-stat-card"
                style={{
                  background: 'rgba(11, 31, 75, 0.78)',
                  border: '1px solid rgba(111, 163, 224, 0.4)',
                  borderRadius: '10px',
                  padding: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  backdropFilter: 'blur(8px)',
                  boxShadow: '0 4px 16px rgba(11, 31, 75, 0.35)'
                }}
              >
                <div className="hero-stat-icon" style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '8px',
                  background: 'rgba(31, 79, 163, 0.35)',
                  color: '#6FA3E0',
                  border: '1px solid rgba(111, 163, 224, 0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  {stat.icon}
                </div>
                <div style={{ minWidth: 0 }}>
                  <strong className="hero-stat-val" style={{ display: 'block', fontSize: '1.18rem', fontWeight: 800, color: '#F7F5F0', lineHeight: 1.2 }}>{stat.value}</strong>
                  <span className="hero-stat-lbl" style={{ fontSize: '0.76rem', color: '#D9DCE3', display: 'block' }}>{stat.label}</span>
                </div>
              </div>
            ))}
          </div>

          {/* 3-Wallpaper Selector Indicators */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '10px',
            marginTop: '26px'
          }}>
            {HERO_WALLPAPERS.map((slide, idx) => (
              <button
                key={slide.src}
                type="button"
                onClick={() => setActiveSlide(idx)}
                aria-label={slide.label}
                title={slide.label}
                style={{
                  width: activeSlide === idx ? '32px' : '10px',
                  height: '8px',
                  borderRadius: '9999px',
                  background: activeSlide === idx ? '#6FA3E0' : 'rgba(217, 220, 227, 0.35)',
                  border: '1px solid rgba(111, 163, 224, 0.5)',
                  cursor: 'pointer',
                  padding: 0,
                  transition: 'all 0.3s ease'
                }}
              />
            ))}
          </div>

          {/* Animated Scroll Wheel Hint Indicator (Fades out smoothly on scroll) */}
          <div data-floo-hero-hint="true" className="floo-scroll-hint" title="Scroll down">
            <i />
          </div>

        </div>
      </section>

      {/* ABOUT BLUE SKY STONES SECTION (REAL IMAGE ON LEFT, CONTENT ON RIGHT) */}
      <section className="home-section-pad" style={{ padding: '60px 0 25px', backgroundColor: '#F7F5F0' }}>
        <div className="container">
          <div
            data-floo-reveal="true"
            className="home-about-card"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
              gap: '28px',
              alignItems: 'stretch',
              background: '#FFFFFF',
              borderRadius: '20px',
              border: '1.5px solid #D9DCE3',
              padding: '24px',
              boxShadow: '0 10px 30px rgba(11, 31, 75, 0.06)'
            }}
          >
            
            {/* Left Column: Full-Height Real Monument Photograph (No Corner Inset, No Blank Space) */}
            <div className="home-about-photo" style={{
              borderRadius: '14px',
              overflow: 'hidden',
              minHeight: '340px',
              height: '100%',
              boxShadow: '0 8px 24px rgba(11, 31, 75, 0.12)',
              border: '1px solid #D9DCE3',
              background: '#0B1F4B',
              position: 'relative',
              display: 'flex'
            }}>
              <BufferedImage
                src="/monuments/DSC00038 - Copy (2).JPG"
                alt="Blue Sky Stones Handcrafted Granite Monument & Memorial Bench"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center',
                  display: 'block'
                }}
              />
              {/* Subtle bottom gradient caption */}
              <div style={{
                position: 'absolute',
                inset: 'auto 0 0 0',
                background: 'linear-gradient(0deg, rgba(11, 31, 75, 0.9) 0%, rgba(11, 31, 75, 0) 100%)',
                padding: '26px 16px 14px',
                color: '#F7F5F0'
              }}>
                <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#E0A82E', textTransform: 'uppercase', letterSpacing: '1.1px' }}>
                  Authentic Factory Craftsmanship
                </div>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#F7F5F0', lineHeight: 1.3 }}>
                  Two-Tone Polished Granite & Hand-Carved Leaf Relief
                </div>
              </div>
            </div>

            {/* Right Column: About Content */}
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '4px 2px' }}>
              <div style={{
                fontSize: '0.75rem',
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: '1.6px',
                color: '#1F4FA3',
                marginBottom: '8px'
              }}>
                About Blue Sky Stones • Est. 2019
              </div>

              <h2 style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(1.4rem, 3vw, 2.2rem)',
                fontWeight: 800,
                color: '#0B1F4B',
                lineHeight: 1.25,
                marginBottom: '14px',
                letterSpacing: '-0.02em'
              }}>
                Crafting Timeless Granite Memorials & Architectural Stone from South India
              </h2>

              <p style={{
                fontSize: '0.94rem',
                color: '#2A2D34',
                lineHeight: 1.65,
                marginBottom: '12px'
              }}>
                Founded in <strong>2019</strong> by <strong>Mr. P.R. Govindarajan</strong> in the granite hub of <strong>Tiruchengode, Tamil Nadu, India</strong>, Blue Sky Stones is a premier manufacturer and global exporter of natural granite monuments, multi-piece memorial ensembles, gang-saw slabs, turned vases, lanterns, and bespoke sculptures.
              </p>

              <p style={{
                fontSize: '0.92rem',
                color: '#2A2D34',
                lineHeight: 1.65,
                marginBottom: '20px'
              }}>
                By combining direct South Indian quarry sourcing with precision CNC diamond bridge cutting and decades of traditional hand-carving artistry, we deliver weather-enduring monuments tailored to strict European, UK, US, and international standards.
              </p>

              {/* Key Highlights 2x2 Grid */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))',
                gap: '10px',
                marginBottom: '22px'
              }}>
                {[
                  'Direct South Indian Quarry Sourcing',
                  '3D Master Artisan Hand Carving',
                  '95+ Gloss Mirror Diamond Polish',
                  'ISPM-15 Seaworthy Export Crating'
                ].map((point) => (
                  <div
                    key={point}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      fontSize: '0.84rem',
                      fontWeight: 700,
                      color: '#0B1F4B',
                      background: '#F7F5F0',
                      padding: '10px 12px',
                      borderRadius: '8px',
                      border: '1px solid #D9DCE3'
                    }}
                  >
                    <CheckCircle2 size={16} color="#2FB5AC" style={{ flexShrink: 0 }} />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="mobile-stack-btns" style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
                <Link to="/about" className="btn btn-primary-blue">
                  Read Our Full Story <ArrowRight size={15} />
                </Link>
                <Link to="/catalog" className="btn btn-outline-blue">
                  View Official Catalogue
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SEGREGATED PRODUCT DIVISIONS - MARBLE WHITE (#F7F5F0) BACKGROUND */}
      <section className="home-section-pad" style={{ padding: '65px 0', backgroundColor: '#F7F5F0' }}>
        <div className="container">
          
          <div className="section-header text-center">
            <span className="section-tag">SEGREGATED PRODUCT DIVISIONS</span>
            <h2 className="section-title">Explore Our Specialized Stone Disciplines</h2>
            <p className="section-desc">
              Browse through our segregated departments engineered with precision diamond cuts, multi-stage polishing, artistic sandblasting, and premium alloy integrations.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 275px), 1fr))',
            gap: '18px'
          }}>
            {CATALOG.filter(c => c.id !== 'all_works').map(cat => {
              const previewImg = cat.items[0]?.path || '/assets/logo-emblem.jpg';
              return (
                <div 
                  key={cat.id}
                  onClick={() => navigate(`/products/${cat.id}`)}
                  className="product-card-clean"
                >
                  <div style={{ height: '185px', position: 'relative', overflow: 'hidden', background: '#0B1F4B' }}>
                    <BufferedImage 
                      src={previewImg} 
                      alt={cat.name} 
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      className="product-img-zoom"
                    />
                    {/* Glacier Teal (#2FB5AC) Badge */}
                    <span style={{
                      position: 'absolute',
                      top: '10px',
                      right: '10px',
                      zIndex: 3,
                      background: '#0B1F4B',
                      color: '#F7F5F0',
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      padding: '3px 10px',
                      borderRadius: '6px',
                      border: '1px solid #2FB5AC'
                    }}>
                      {cat.count} Designs
                    </span>
                  </div>

                  <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                    <div style={{ color: '#1F4FA3', marginBottom: '6px' }}>
                      {getCategoryIcon(cat.id)}
                    </div>
                    <h3 style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '1.1rem',
                      fontWeight: 800,
                      color: '#0B1F4B',
                      marginBottom: '6px'
                    }}>
                      {cat.name}
                    </h3>
                    <p style={{ fontSize: '0.85rem', color: '#2A2D34', lineHeight: 1.55, marginBottom: '12px', flex: 1 }}>
                      {cat.description}
                    </p>
                    <span style={{
                      fontSize: '0.84rem',
                      fontWeight: 700,
                      color: '#1F4FA3',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px'
                    }}>
                      Explore Collection <ArrowRight size={13} />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ textAlign: 'center', marginTop: '30px' }}>
            <Link to="/products" className="btn btn-primary-blue btn-lg">
              Browse Complete {ALL_PRODUCTS.length} Product Collection <ArrowRight size={15} />
            </Link>
          </div>

        </div>
      </section>

      {/* SPECIALIZED GRANITE FINISHES & WORKMANSHIP - IN SYNC WITH MARBLE WHITE THEME */}
      <section className="home-section-pad" style={{
        backgroundColor: '#F7F5F0',
        padding: '15px 0 45px'
      }}>
        <div className="container">
          
          <div className="section-header text-center">
            <span className="section-tag">ARTISAN FINISHING DISCIPLINES</span>
            <h2 className="section-title">Specialized Granite Finishes & Workmanship</h2>
            <p className="section-desc">
              Every stone piece undergoes strict finishing disciplines from hand-sculpted relief to mirror diamond polishing.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
            gap: '18px'
          }}>
            {[
              {
                icon: <Gem size={18} />,
                color: '#E0A82E',
                badge: '3D Bas-Relief',
                title: 'Intricate Hand Carving',
                img: CATALOG.find(c => c.id === 'sculptures_benches')?.items[0]?.path || '/monuments/DSC00045 - Copy (2).JPG',
                desc: 'Master sculptors carve deep bas-reliefs, angels, floral motifs, and custom 3D sculptures with flawless depth transitions.'
              },
              {
                icon: <Sparkles size={18} />,
                color: '#6FA3E0',
                badge: '95+ Gloss Rating',
                title: 'Mirror Diamond Polishing',
                img: '/monuments/DSC00031 - Copy (2).JPG',
                desc: 'Achieving up to 95+ gloss level reflection with extreme resistance to acidic rain, UV discoloration, and frost cycles.'
              },
              {
                icon: <Paintbrush size={18} />,
                color: '#E0A82E',
                badge: '24K Gold Foil & Etch',
                title: 'Sandblasting & Lithography',
                img: CATALOG.find(c => c.id === 'lithography_engraving')?.items[0]?.path || '/monuments/DSC00079 - Copy (2).JPG',
                desc: 'Micro-precision abrasive carving, photorealistic portrait etching, and 24K pure gold-leaf calligraphy inlays.'
              },
              {
                icon: <Layers size={18} />,
                color: '#6FA3E0',
                badge: 'Alloy & Crystal',
                title: 'Bronze & Crystal Inlays',
                img: CATALOG.find(c => c.id === 'bronze_glass')?.items[0]?.path || '/monuments/DSC00083 - Copy (2).JPG',
                desc: 'Seamless integration of cast bronze statuary, window lamps, and tempered stained glass into natural granite bodies.'
              }
            ].map((card) => (
              <div
                key={card.title}
                onClick={() => navigate('/craftsmanship')}
                className="product-card-clean"
              >
                <div style={{ height: '175px', position: 'relative', overflow: 'hidden', background: '#0B1F4B' }}>
                  <BufferedImage
                    src={card.img}
                    alt={card.title}
                    className="product-img-zoom"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <span style={{
                    position: 'absolute',
                    top: '10px',
                    left: '10px',
                    zIndex: 3,
                    background: 'rgba(11, 31, 75, 0.9)',
                    color: '#F7F5F0',
                    fontSize: '0.73rem',
                    fontWeight: 700,
                    padding: '4px 10px',
                    borderRadius: '6px',
                    border: '1px solid rgba(111, 163, 224, 0.4)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}>
                    <span style={{ color: card.color, display: 'flex' }}>{card.icon}</span>
                    {card.badge}
                  </span>
                </div>

                <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <h3 style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.1rem',
                    fontWeight: 800,
                    marginBottom: '8px',
                    color: '#0B1F4B'
                  }}>
                    {card.title}
                  </h3>
                  <p style={{ fontSize: '0.85rem', color: '#2A2D34', lineHeight: 1.6, marginBottom: '12px', flex: 1 }}>
                    {card.desc}
                  </p>
                  <span style={{
                    color: '#1F4FA3',
                    fontSize: '0.84rem',
                    fontWeight: 700,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px'
                  }}>
                    Explore Discipline <ArrowRight size={13} />
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Harmonized Project Inquiry Card */}
          <div className="home-inquiry-banner" style={{
            marginTop: '30px',
            background: '#FFFFFF',
            border: '1.5px solid #D9DCE3',
            borderRadius: '18px',
            padding: '28px 32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '20px',
            boxShadow: '0 8px 24px rgba(11, 31, 75, 0.06)'
          }}>
            <div>
              <h3 style={{ fontSize: 'clamp(1.25rem, 2.5vw, 1.6rem)', fontWeight: 800, marginBottom: '6px', color: '#0B1F4B', lineHeight: 1.3 }}>
                Have a Specific Memorial or Granite Project?
              </h3>
              <p style={{ color: '#2A2D34', fontSize: '0.92rem', maxWidth: '580px', margin: 0 }}>
                Contact Mr. P.R. Govindarajan directly for custom drawings, container load estimates, and worldwide dispatch schedules.
              </p>
            </div>

            <div className="mobile-stack-btns" style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <Link to="/catalog" className="btn btn-outline-blue btn-lg">
                View Official Catalogue
              </Link>

              <Link to="/contact" className="btn btn-primary-blue btn-lg">
                <Mail size={17} /> Request Formal Quote
              </Link>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
