import React, { useState, useEffect } from 'react';

let cachedEmblemUrl = null;
let cachedBannerUrl = null;
let emblemPromise = null;
let bannerPromise = null;

function applyTransparentFavicon(pngDataUrl) {
  if (typeof document === 'undefined' || !pngDataUrl) return;
  let link = document.querySelector("link[rel*='icon']");
  if (!link) {
    link = document.createElement('link');
    link.rel = 'icon';
    document.head.appendChild(link);
  }
  link.type = 'image/png';
  link.href = pngDataUrl;
}

function cropCanvasToContent(canvas, ctx, w, h, padding = 2, makeSquare = false) {
  const imgData = ctx.getImageData(0, 0, w, h);
  const data = imgData.data;
  let minX = w, minY = h, maxX = 0, maxY = 0;

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const alpha = data[(y * w + x) * 4 + 3];
      if (alpha > 15) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  if (maxX < minX || maxY < minY) {
    return canvas.toDataURL('image/png');
  }

  minX = Math.max(0, minX - padding);
  minY = Math.max(0, minY - padding);
  maxX = Math.min(w - 1, maxX + padding);
  maxY = Math.min(h - 1, maxY + padding);

  const cropW = maxX - minX + 1;
  const cropH = maxY - minY + 1;
  const outCanvas = document.createElement('canvas');

  if (makeSquare) {
    const size = Math.max(cropW, cropH);
    outCanvas.width = size;
    outCanvas.height = size;
    const outCtx = outCanvas.getContext('2d');
    const offsetX = Math.round((size - cropW) / 2);
    const offsetY = Math.round((size - cropH) / 2);
    outCtx.putImageData(ctx.getImageData(minX, minY, cropW, cropH), offsetX, offsetY);
  } else {
    outCanvas.width = cropW;
    outCanvas.height = cropH;
    const outCtx = outCanvas.getContext('2d');
    outCtx.putImageData(ctx.getImageData(minX, minY, cropW, cropH), 0, 0);
  }

  return outCanvas.toDataURL('image/png');
}

function processEmblemImage(src) {
  if (cachedEmblemUrl) {
    applyTransparentFavicon(cachedEmblemUrl);
    return Promise.resolve(cachedEmblemUrl);
  }
  if (emblemPromise) return emblemPromise;

  emblemPromise = new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const w = img.naturalWidth;
        const h = img.naturalHeight;
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0);

        const imgData = ctx.getImageData(0, 0, w, h);
        const data = imgData.data;
        const total = w * h;
        const visited = new Uint8Array(total);
        const queue = new Int32Array(total);
        let head = 0;
        let tail = 0;

        const isExteriorWhite = (p) => {
          const idx = p * 4;
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];
          const max = r > g ? (r > b ? r : b) : (g > b ? g : b);
          const min = r < g ? (r < b ? r : b) : (g < b ? g : b);
          return min > 195 && (max - min) < 36;
        };

        // Seed BFS from all 4 outer borders
        for (let x = 0; x < w; x++) {
          const top = x;
          const bot = (h - 1) * w + x;
          if (!visited[top] && isExteriorWhite(top)) {
            visited[top] = 1;
            queue[tail++] = top;
          }
          if (!visited[bot] && isExteriorWhite(bot)) {
            visited[bot] = 1;
            queue[tail++] = bot;
          }
        }
        for (let y = 0; y < h; y++) {
          const left = y * w;
          const right = y * w + (w - 1);
          if (!visited[left] && isExteriorWhite(left)) {
            visited[left] = 1;
            queue[tail++] = left;
          }
          if (!visited[right] && isExteriorWhite(right)) {
            visited[right] = 1;
            queue[tail++] = right;
          }
        }

        while (head < tail) {
          const curr = queue[head++];
          const cx = curr % w;
          const cy = (curr - cx) / w;

          if (cx > 0) {
            const n = curr - 1;
            if (!visited[n] && isExteriorWhite(n)) {
              visited[n] = 1;
              queue[tail++] = n;
            }
          }
          if (cx < w - 1) {
            const n = curr + 1;
            if (!visited[n] && isExteriorWhite(n)) {
              visited[n] = 1;
              queue[tail++] = n;
            }
          }
          if (cy > 0) {
            const n = curr - w;
            if (!visited[n] && isExteriorWhite(n)) {
              visited[n] = 1;
              queue[tail++] = n;
            }
          }
          if (cy < h - 1) {
            const n = curr + w;
            if (!visited[n] && isExteriorWhite(n)) {
              visited[n] = 1;
              queue[tail++] = n;
            }
          }
        }

        // Clear exterior white pixels and anti-alias 1px boundary
        for (let p = 0; p < total; p++) {
          if (visited[p]) {
            data[p * 4 + 3] = 0;
          } else {
            const cx = p % w;
            const cy = (p - cx) / w;
            const touchesBg =
              (cx > 0 && visited[p - 1]) ||
              (cx < w - 1 && visited[p + 1]) ||
              (cy > 0 && visited[p - w]) ||
              (cy < h - 1 && visited[p + w]);
            if (touchesBg) {
              const idx = p * 4;
              const lum = (data[idx] + data[idx + 1] + data[idx + 2]) / 3;
              if (lum > 180) {
                data[idx + 3] = Math.max(0, Math.round(255 * (235 - lum) / 55));
              }
            }
          }
        }

        ctx.putImageData(imgData, 0, 0);
        cachedEmblemUrl = cropCanvasToContent(canvas, ctx, w, h, 0, true);
        applyTransparentFavicon(cachedEmblemUrl);
        resolve(cachedEmblemUrl);
      } catch {
        resolve(src);
      }
    };
    img.onerror = () => resolve(src);
    img.src = src;
  });

  return emblemPromise;
}

function processBannerImage(src) {
  if (cachedBannerUrl) return Promise.resolve(cachedBannerUrl);
  if (bannerPromise) return bannerPromise;

  bannerPromise = new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const w = img.naturalWidth;
        const h = img.naturalHeight;
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0);

        const imgData = ctx.getImageData(0, 0, w, h);
        const data = imgData.data;
        const total = w * h;

        for (let p = 0; p < total; p++) {
          const idx = p * 4;
          const a = data[idx + 3];
          if (a === 0) continue;

          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];
          const max = r > g ? (r > b ? r : b) : (g > b ? g : b);
          const min = r < g ? (r < b ? r : b) : (g < b ? g : b);
          const sat = max - min;
          const lum = (r + g + b) / 3;

          if (sat < 38 && lum > 195) {
            if (lum >= 238) {
              data[idx + 3] = 0;
            } else {
              const ratio = (238 - lum) / 43;
              data[idx + 3] = Math.round(a * ratio);
            }
          }
        }

        ctx.putImageData(imgData, 0, 0);
        cachedBannerUrl = cropCanvasToContent(canvas, ctx, w, h, 2, false);
        resolve(cachedBannerUrl);
      } catch {
        resolve(src);
      }
    };
    img.onerror = () => resolve(src);
    img.src = src;
  });

  return bannerPromise;
}

export function BrandEmblem({ style, className, alt = 'Blue Sky Stones Emblem' }) {
  const defaultSrc = '/assets/logo-emblem.png';
  const [src, setSrc] = useState(cachedEmblemUrl || defaultSrc);

  useEffect(() => {
    let active = true;
    processEmblemImage(defaultSrc).then((res) => {
      if (active) setSrc(res);
    });
    return () => { active = false; };
  }, []);

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'contain',
        display: 'block',
        mixBlendMode: 'multiply',
        ...style
      }}
    />
  );
}

export function BrandBanner({ style, className, alt = 'Blue Sky Stones - Premium Granite Solutions' }) {
  const defaultSrc = '/assets/logo-banner.png';
  const [src, setSrc] = useState(cachedBannerUrl || defaultSrc);

  useEffect(() => {
    let active = true;
    processBannerImage(defaultSrc).then((res) => {
      if (active) setSrc(res);
    });
    return () => { active = false; };
  }, []);

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      style={{
        objectFit: 'contain',
        display: 'block',
        mixBlendMode: 'multiply',
        ...style
      }}
    />
  );
}
