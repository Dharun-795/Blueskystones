import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, Gem, Paintbrush, Layers, CheckCircle2, 
  ArrowRight 
} from 'lucide-react';
import { CATALOG } from '../data/catalog';
import BufferedImage from '../components/BufferedImage';

export default function CraftsmanshipPage() {
  const getCatImg = (catId, fallbackIdx = 0) => {
    const cat = CATALOG.find(c => c.id === catId);
    return cat?.items[fallbackIdx]?.path || cat?.items[0]?.path || '/assets/hero-granite-1.jpg';
  };

  const craftSamples = [
    {
      title: 'Hand Carving & 3D Bas-Relief',
      icon: <Gem size={28} color="#E0A82E" />,
      desc: 'Our master stone carvers spend decades mastering high-relief floral scrolls, religious iconography, life-sized wildlife statues, and custom memorial monuments.',
      features: [
        'Multi-depth bas-relief contouring',
        'Custom 3D angel & floral carvings',
        'Smooth chisel-to-polish transitions',
        'Handcrafted memorial benches'
      ],
      img: getCatImg('sculptures_benches', 0)
    },
    {
      title: 'Diamond Mirror Polishing',
      icon: <Sparkles size={28} color="#1F4FA3" />,
      desc: 'Achieving an extraordinary 90-95+ gloss unit reflection using industrial diamond abrasives with progressive grit stages from #50 to #3000 buff.',
      features: [
        'Beveled, bullnose & ogee edge profiles',
        'Zero chemical waxes for pure stone luster',
        'UV discoloration & frost proofing',
        'High acid-rain resistance'
      ],
      img: getCatImg('monuments', 6)
    },
    {
      title: 'Lithography & Abrasive Sandblasting',
      icon: <Paintbrush size={28} color="#E0A82E" />,
      desc: 'State-of-the-art abrasive grit sandblasting and precision diamond-point lithography for lifelike photo etchings and permanent 24K gold foil lettering.',
      features: [
        'Photorealistic portrait etching',
        'Micro-depth sandblasted lettering',
        '24K pure gold-leaf calligraphy inlays',
        'Weather-enduring enamel fill'
      ],
      img: getCatImg('lithography_engraving', 0)
    },
    {
      title: 'Bronze & Crystal Glass Fusion',
      icon: <Layers size={28} color="#1F4FA3" />,
      desc: 'Innovative metallurgy and stone engineering seamlessly bonding cast bronze statuary, window lamps, and tempered crystal glass to solid granite.',
      features: [
        'Heavy cast bronze statuary & crosses',
        'Tempered stained glass memorial inlays',
        'Sealed waterproof anchor metallurgy',
        'Integrated bronze heritage lanterns'
      ],
      img: getCatImg('bronze_glass', 0)
    }
  ];

  return (
    <div>
      {/* Hero */}
      <section className="page-hero">
        <div className="container page-hero-inner">
          <span className="section-tag tag-dark">UNCOMPROMISING ARTISTRY</span>
          <h1 className="page-hero-title">Master Crafts & Finishing Disciplines</h1>
          <p className="page-hero-subtitle">
            Explore the traditional sculpting techniques and diamond cutting technology that define every Blue Sky Stones creation.
          </p>
        </div>
      </section>

      {/* Main Content - Marble White (#F7F5F0) */}
      <section style={{ padding: '80px 0', backgroundColor: '#F7F5F0' }}>
        <div className="container">
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '60px' }}>
            {craftSamples.map((craft, idx) => (
              <div 
                key={craft.title}
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                  gap: '40px',
                  alignItems: 'center',
                  background: '#FFFFFF',
                  borderRadius: '24px',
                  border: '1.5px solid #D9DCE3',
                  padding: '36px',
                  boxShadow: '0 8px 24px rgba(11, 31, 75, 0.06)'
                }}
              >
                <div style={{ order: idx % 2 === 1 ? 2 : 1 }}>
                  <div style={{ marginBottom: '16px' }}>{craft.icon}</div>
                  <h2 style={{
                    fontFamily: 'Cinzel, Georgia, serif',
                    fontSize: '1.9rem',
                    fontWeight: 800,
                    color: '#0B1F4B',
                    marginBottom: '14px'
                  }}>
                    {craft.title}
                  </h2>
                  <p style={{ fontSize: '1rem', color: '#2A2D34', lineHeight: 1.7, marginBottom: '20px' }}>
                    {craft.desc}
                  </p>

                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '12px',
                    marginBottom: '26px'
                  }}>
                    {craft.features.map(f => (
                      <div key={f} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.86rem', color: '#0B1F4B', fontWeight: 600 }}>
                        <CheckCircle2 size={16} color="#2FB5AC" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>

                  <Link to="/contact" className="btn btn-primary-blue btn-sm">
                    Inquire for Custom Work <ArrowRight size={14} />
                  </Link>
                </div>

                <div style={{
                  order: idx % 2 === 1 ? 1 : 2,
                  height: '340px',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  boxShadow: '0 12px 30px rgba(11, 31, 75, 0.16)',
                  background: '#ECEAE3',
                  border: '1px solid #D9DCE3'
                }}>
                  <BufferedImage 
                    src={craft.img} 
                    alt={craft.title} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
    </div>
  );
}
