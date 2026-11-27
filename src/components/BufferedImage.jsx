import React, { useState, useEffect } from 'react';

export default function BufferedImage({
  src,
  alt = '',
  className = '',
  style = {},
  containerStyle = {},
  loading = 'lazy'
}) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(false);
  }, [src]);

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        backgroundColor: '#ECEAE3',
        ...containerStyle
      }}
    >
      {/* Shimmer & Spinning Buffer Animation while image loads */}
      {!loaded && (
        <div className="image-buffer-loader">
          <div className="image-buffer-spinner" />
        </div>
      )}

      <img
        src={src}
        alt={alt}
        loading={loading}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={className}
        style={{
          ...style,
          opacity: loaded ? 1 : 0,
          transition: 'opacity 0.35s ease, transform 0.35s ease'
        }}
      />
    </div>
  );
}

