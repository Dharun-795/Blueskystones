import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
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
      desc: 'Stone carvers shape high-relief floral borders, religious figures, wildlife statues, and custom memorial benches by hand from solid granite blocks.',
      features: [
        'Multi-depth bas-relief contouring',
        '3D angel and floral carvings',
        'Chisel-to-polish surface transitions',
        'Carved granite memorial benches'
      ],
      img: getCatImg('sculptures_benches', 0)
    },
    {
      title: 'Diamond Mirror Polishing',
      desc: 'Multi-head and hand-operated diamond polishing lines run from #50 coarse grit up to #3000 final buff without wax coatings.',
      features: [
        'Beveled, bullnose, and ogee edges',
        'No surface wax or artificial dyes',
        'Frost and UV resistant finish',
        'Flat and contoured edge polishing'
      ],
      img: getCatImg('monuments', 6)
    },
    {
      title: 'Lithography & Abrasive Sandblasting',
      desc: 'Controlled abrasive sandblasting and diamond-point etching for portrait plaques, deep-cut lettering, and 24K gold-leaf inscriptions.',
      features: [
        'Diamond-point portrait etching',
        'Deep-cut sandblasted lettering',
        '24K gold-leaf inscriptions',
        'Outdoor memorial enamel fills'
      ],
      img: getCatImg('lithography_engraving', 0)
    },
    {
      title: 'Bronze & Glass Fittings',
      desc: 'Cast bronze statues, crosses, lanterns, and tempered glass panels fitted into recessed granite frames with weatherproof dowels.',
      features: [
        'Cast bronze crosses and statues',
        'Tempered glass memorial panels',
        'Pinned and sealed dowel anchors',
        'Bronze-window granite lanterns'
      ],
      img: getCatImg('bronze_glass', 0)
    }
  ];

  return (
    <div>
      {/* Hero */}
      <section className="page-hero">
        <div className="container page-hero-inner">
          <h1 className="page-hero-title">Stone Finishing &amp; Workmanship</h1>
          <p className="page-hero-subtitle">
            Carving, diamond polishing, sandblasting, and bronze fitting processes carried out at our Tiruchengode workshops.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="page-section">
        <div className="container">
          <div className="craft-list">
            {craftSamples.map((craft, idx) => (
              <div key={craft.title} className={`craft-row ${idx % 2 === 1 ? 'craft-row-reverse' : ''}`}>
                <div className="craft-copy">
                  <h2 className="craft-title">{craft.title}</h2>
                  <p className="body-copy">{craft.desc}</p>

                  <ul className="craft-features-list">
                    {craft.features.map(f => (
                      <li key={f} className="craft-feature-item">{f}</li>
                    ))}
                  </ul>

                  <Link to="/contact" className="btn btn-primary-blue">
                    Request Custom Work Quote <ArrowRight size={14} />
                  </Link>
                </div>

                <div className="craft-photo-frame">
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
