import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Mail, ExternalLink } from 'lucide-react';
import BufferedImage from './BufferedImage';

export default function ProductModal({ item, onClose }) {
  const navigate = useNavigate();

  useEffect(() => {
    if (item) {
      document.body.style.overflow = 'hidden';
    }
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  const displayCategory = item.categoryName || 'Granite Collection';

  const handleEmailQuote = () => {
    onClose();
    navigate(`/contact?cat=${encodeURIComponent(displayCategory)}&ref=${encodeURIComponent(item.productCode || item.filename || displayCategory)}`);
  };

  return (
    <div 
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(11, 31, 75, 0.72)',
        backdropFilter: 'blur(8px)',
        zIndex: 2000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px'
      }}
      onClick={onClose}
    >
      <div 
        style={{
          background: '#FFFFFF',
          borderRadius: '20px',
          maxWidth: '640px',
          width: '100%',
          maxHeight: '90vh',
          overflow: 'hidden',
          position: 'relative',
          boxShadow: '0 24px 60px rgba(11, 31, 75, 0.35)',
          border: '1px solid #D9DCE3',
          display: 'flex',
          flexDirection: 'column'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Clean White Header Bar */}
        <div style={{
          padding: '16px 22px',
          borderBottom: '1px solid #ECEAE3',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          background: '#FFFFFF'
        }}>
          <h3 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.08rem',
            fontWeight: 800,
            color: '#0B1F4B',
            margin: 0
          }}>
            {displayCategory}
          </h3>

          <button 
            onClick={onClose}
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '50%',
              background: '#F7F5F0',
              border: '1px solid #D9DCE3',
              color: '#0B1F4B',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#0B1F4B';
              e.currentTarget.style.color = '#FFFFFF';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#F7F5F0';
              e.currentTarget.style.color = '#0B1F4B';
            }}
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Soft Marble White Image Stage with Loading Buffer */}
        <div style={{
          background: '#F7F5F0',
          padding: '24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '320px',
          maxHeight: '68vh',
          overflow: 'hidden'
        }}>
          <BufferedImage
            src={item.path}
            alt={displayCategory}
            loading="eager"
            containerStyle={{
              width: 'auto',
              height: 'auto',
              maxWidth: '100%',
              maxHeight: '62vh',
              borderRadius: '12px',
              backgroundColor: 'transparent',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            style={{
              maxHeight: '62vh',
              maxWidth: '100%',
              width: 'auto',
              height: 'auto',
              objectFit: 'contain',
              borderRadius: '12px',
              boxShadow: '0 8px 24px rgba(11, 31, 75, 0.14)',
              display: 'block'
            }}
          />
        </div>

        {/* Clean White Footer Bar with Harmonized Buttons */}
        <div style={{
          padding: '15px 22px',
          borderTop: '1px solid #ECEAE3',
          background: '#FFFFFF',
          display: 'flex',
          gap: '12px',
          flexWrap: 'wrap',
          justifyContent: 'flex-end',
          alignItems: 'center'
        }}>
          <a 
            href={item.path} 
            target="_blank" 
            rel="noreferrer"
            style={{
              color: '#0B1F4B',
              fontSize: '0.86rem',
              fontWeight: 700,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: '#F7F5F0',
              border: '1px solid #D9DCE3',
              padding: '9px 16px',
              borderRadius: '8px',
              textDecoration: 'none',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#1F4FA3';
              e.currentTarget.style.color = '#1F4FA3';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#D9DCE3';
              e.currentTarget.style.color = '#0B1F4B';
            }}
          >
            <ExternalLink size={14} /> View Full High-Res
          </a>

          <button 
            onClick={handleEmailQuote}
            className="btn btn-primary-blue"
            style={{ padding: '9px 18px', fontSize: '0.86rem', borderRadius: '8px' }}
          >
            <Mail size={15} /> Request Email Quote
          </button>
        </div>
      </div>
    </div>
  );
}
