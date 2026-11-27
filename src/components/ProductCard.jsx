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
      style={{
        cursor: 'pointer',
        borderRadius: '14px',
        overflow: 'hidden'
      }}
    >
      {/* Image Thumbnail with Buffer Animation */}
      <div style={{
        height: '230px',
        position: 'relative',
        overflow: 'hidden'
      }}>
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

        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(11, 31, 75, 0.38)',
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
            fontWeight: 700,
            fontSize: '0.78rem',
            padding: '6px 14px',
            borderRadius: '9999px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px'
          }}>
            <ZoomIn size={14} /> Quick View
          </span>
        </div>
      </div>

      {/* Clean Category Name Footer */}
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
        }} title={displayCategory}>
          {displayCategory}
        </h4>

        <button
          onClick={handleEmailInquiry}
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
  );
}
