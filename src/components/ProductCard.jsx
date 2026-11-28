import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ZoomIn, Mail } from 'lucide-react';
import BufferedImage from './BufferedImage';

export default function ProductCard({ item, onInspect }) {
  const navigate = useNavigate();

  const displayCategory = item.categoryName === 'Master Works Archive (850+ Projects)'
    ? (item.subCategory && item.subCategory !== 'Showcase Works' ? item.subCategory : 'Monuments & Stone Works')
    : (item.categoryName || 'Granite Collection');

  const handleEmailInquiry = (e) => {
    e.stopPropagation();
    navigate(`/contact?cat=${encodeURIComponent(displayCategory)}&ref=${encodeURIComponent(item.filename || displayCategory)}`);
  };

  return (
    <div
      className="product-card-clean"
      onClick={() => onInspect && onInspect(item)}
    >
      <div className="gallery-thumb-frame">
        <BufferedImage
          src={item.path}
          alt={displayCategory}
          className="product-img-zoom"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block'
          }}
        />

        <div className="card-quick-overlay">
          <span className="quick-view-pill">
            <ZoomIn size={14} /> Inspect
          </span>
        </div>
      </div>

      <div className="gallery-card-footer">
        <h4 className="gallery-card-title" title={displayCategory}>
          {displayCategory}
        </h4>

        <button
          type="button"
          className="gallery-quote-icon-btn"
          onClick={handleEmailInquiry}
          title="Request Email Quote"
          aria-label={`Request quote for ${displayCategory}`}
        >
          <Mail size={15} />
        </button>
      </div>
    </div>
  );
}
