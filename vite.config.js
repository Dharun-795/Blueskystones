import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const FALLBACK_ASSET_SOURCES = {
  'assets/hero-granite-1.jpg': 'C:/Users/Vijay/.gemini/antigravity/brain/780658cc-6cdd-49b9-8a7b-7eff697d7732/hero_granite_slabs_1793781388479.jpg',
  'assets/hero-granite-2.jpg': 'C:/Users/Vijay/.gemini/antigravity/brain/780658cc-6cdd-49b9-8a7b-7eff697d7732/hero_granite_monuments_1793781443816.jpg',
  'assets/hero-granite-3.jpg': 'C:/Users/Vijay/.gemini/antigravity/brain/780658cc-6cdd-49b9-8a7b-7eff697d7732/hero_granite_texture_1793781686735.jpg',
  'assets/logo-banner.png': 'C:/Users/Vijay/.gemini/antigravity/brain/780658cc-6cdd-49b9-8a7b-7eff697d7732/.user_uploaded/media_1795708843813_b74abd19.png',
  'assets/logo-emblem.jpg': 'C:/Users/Vijay/.gemini/antigravity/brain/780658cc-6cdd-49b9-8a7b-7eff697d7732/.user_uploaded/media_1795709110127_7969584c.jpg',
};

const CATEGORY_DEFINITIONS = [
  {
    id: 'monuments',
    name: 'Monuments & Headstones',
    shortName: 'Monuments',
    folder: 'monuments',
    icon: 'Monument',
    description: 'Mastercrafted headstones, gravestones, and memorial monuments with exquisite carving and diamond polishing.',
    defaultSubCategory: 'Monuments'
  },
  {
    id: 'set_monuments',
    name: 'Set Monuments & Ensembles',
    shortName: 'Set Monuments',
    folder: 'set monuments',
    icon: 'Layers',
    description: 'Complete multi-piece memorial ensembles, ledger stones, curbing, and matching headstones.',
    defaultSubCategory: 'Set Monuments'
  },
  {
    id: 'plaques_value_added',
    name: 'Plaques & Memorial Keepsakes',
    shortName: 'Plaques & Keepsakes',
    folder: 'plaque and value added products',
    icon: 'Award',
    description: 'Fine parchment plaques, open-book memorials, heart stones, and customized value-added gifts.',
    defaultSubCategory: 'Plaques & Keepsakes'
  },
  {
    id: 'vases_lanterns',
    name: 'Vases, Urns & Lanterns',
    shortName: 'Vases & Lanterns',
    folder: 'vases and lanterns',
    icon: 'Flame',
    description: 'Turned granite vases, heritage round and square lanterns, urns, and bronze window lights.',
    defaultSubCategory: 'Vases & Lanterns'
  },
  {
    id: 'bronze_glass',
    name: 'Bronze & Glass Infused Art',
    shortName: 'Bronze & Glass',
    folder: 'bronze and glass',
    icon: 'Sparkles',
    description: 'Artistic fusion of premium natural granite with cast bronze statuary and crystal glass inlays.',
    defaultSubCategory: 'Bronze & Glass'
  },
  {
    id: 'sculptures_benches',
    name: 'Sculptures & Memorial Benches',
    shortName: 'Sculptures & Benches',
    folder: 'sculptures and benches and inoovative',
    icon: 'Gem',
    description: 'Hand-sculpted granite benches, wildlife motifs, angels, and innovative custom stone creations.',
    defaultSubCategory: 'Sculptures & Benches'
  },
  {
    id: 'lithography_engraving',
    name: 'Lithography & Sandblasting',
    shortName: 'Lithography & Engraving',
    folder: 'lithography',
    icon: 'Paintbrush',
    description: 'Precision lithographic artwork, sandblasted motifs, portrait etchings, and gold-leaf lettering.',
    defaultSubCategory: 'Lithography'
  },
  {
    id: 'slabs_tiles_colors',
    name: 'Granite Slabs, Tiles & Colors',
    shortName: 'Slabs & Colors',
    folder: 'slabs  tiles and colours and rough blocks',
    icon: 'Grid3X3',
    description: 'Export-grade raw blocks, gang-saw polished slabs, quartzite, Paradiso, and exotic color varieties.',
    defaultSubCategory: 'Slabs & Tiles'
  },
  {
    id: 'factory_machinery',
    name: 'Machinery & Manufacturing Hub',
    shortName: 'Factory & Machinery',
    folder: 'machinery and factory',
    icon: 'Factory',
    description: 'State-of-the-art cutting, polishing, and processing infrastructure delivering global export quality.',
    defaultSubCategory: 'Machinery & Factory'
  },
  {
    id: 'all_works',
    name: 'Master Works Archive',
    shortName: 'All Works Archive',
    folder: 'blue sky stones  working and monuments',
    icon: 'Images',
    description: 'Complete visual archive of Blue Sky Stones production works, custom orders, and yard inventory.',
    defaultSubCategory: 'Showcase Works'
  }
];

const IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif']);

function syncCatalogFromDisk() {
  try {
    const catalogPath = path.resolve(__dirname, 'src/data/catalog.js');
    const catalogData = [];

    for (const def of CATEGORY_DEFINITIONS) {
      const folderPath = path.resolve(__dirname, def.folder);
      if (!fs.existsSync(folderPath) || !fs.statSync(folderPath).isDirectory()) {
        continue;
      }

      const files = fs.readdirSync(folderPath)
        .filter((file) => {
          const ext = path.extname(file).toLowerCase();
          if (!IMAGE_EXTENSIONS.has(ext)) return false;
          const full = path.join(folderPath, file);
          return fs.existsSync(full) && fs.statSync(full).isFile();
        })
        .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));

      if (files.length === 0) continue;

      const items = files.map((filename) => ({
        filename,
        path: `/${def.folder}/${filename}`,
        title: def.name,
        category: def.id,
        categoryName: def.name,
        subCategory: def.defaultSubCategory
      }));

      catalogData.push({
        id: def.id,
        name: def.name,
        shortName: def.shortName,
        folder: def.folder,
        icon: def.icon,
        description: def.description,
        count: items.length,
        items
      });
    }

    const fileContent = `export const CATALOG = ${JSON.stringify(catalogData, null, 2)};\n\nexport const ALL_PRODUCTS = CATALOG.flatMap(cat => cat.items);\n`;
    const currentContent = fs.existsSync(catalogPath) ? fs.readFileSync(catalogPath, 'utf8') : '';
    if (currentContent !== fileContent) {
      fs.writeFileSync(catalogPath, fileContent, 'utf8');
    }

    // Keep public/sitemap.xml synced with active category routes
    const publicDir = path.resolve(__dirname, 'public');
    if (!fs.existsSync(publicDir)) {
      fs.mkdirSync(publicDir, { recursive: true });
    }
    const sitemapPath = path.join(publicDir, 'sitemap.xml');
    const siteUrl = 'https://blueskystones.com';
    const staticRoutes = [
      { path: '/', changefreq: 'weekly', priority: '1.0' },
      { path: '/catalog', changefreq: 'weekly', priority: '0.9' },
      { path: '/products', changefreq: 'weekly', priority: '0.9' },
      { path: '/craftsmanship', changefreq: 'monthly', priority: '0.8' },
      { path: '/factory', changefreq: 'monthly', priority: '0.8' },
      { path: '/about', changefreq: 'monthly', priority: '0.8' },
      { path: '/contact', changefreq: 'monthly', priority: '0.8' },
    ];
    const categoryRoutes = catalogData.map((cat) => ({
      path: `/products/${cat.id}`,
      changefreq: cat.id === 'factory_machinery' ? 'monthly' : 'weekly',
      priority: cat.id === 'factory_machinery' ? '0.7' : '0.8',
    }));
    const allRoutes = [...staticRoutes, ...categoryRoutes];
    const existingSitemap = fs.existsSync(sitemapPath) ? fs.readFileSync(sitemapPath, 'utf8') : '';
    const existingLocs = [...existingSitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
    const targetLocs = allRoutes.map((r) => `${siteUrl}${r.path}`);
    if (existingLocs.join('|') !== targetLocs.join('|')) {
      const today = new Date().toISOString().slice(0, 10);
      const urlsXml = allRoutes
        .map(
          (r) =>
            `  <url>\n    <loc>${siteUrl}${r.path}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${r.changefreq}</changefreq>\n    <priority>${r.priority}</priority>\n  </url>`
        )
        .join('\n');
      const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlsXml}\n</urlset>\n`;
      fs.writeFileSync(sitemapPath, sitemapXml, 'utf8');
    }
  } catch {
    // Ignore sync errors
  }
}

function ensureInitialAssets() {
  try {
    const assetsDir = path.resolve(__dirname, 'assets');
    if (!fs.existsSync(assetsDir)) {
      fs.mkdirSync(assetsDir, { recursive: true });
    }
    for (const [relDest, absSrc] of Object.entries(FALLBACK_ASSET_SOURCES)) {
      const destPath = path.resolve(__dirname, relDest);
      if (!fs.existsSync(destPath) && fs.existsSync(absSrc)) {
        fs.copyFileSync(absSrc, destPath);
      }
    }
  } catch {
    // Ignore copy errors
  }
}

function copyDirectorySync(srcDir, destDir) {
  if (!fs.existsSync(srcDir) || !fs.statSync(srcDir).isDirectory()) return;
  fs.mkdirSync(destDir, { recursive: true });
  for (const entry of fs.readdirSync(srcDir)) {
    const srcPath = path.join(srcDir, entry);
    const destPath = path.join(destDir, entry);
    const stat = fs.statSync(srcPath);
    if (stat.isDirectory()) {
      copyDirectorySync(srcPath, destPath);
    } else if (stat.isFile()) {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function serveLocalMedia() {
  ensureInitialAssets();
  syncCatalogFromDisk();
  return {
    name: 'serve-local-media',
    closeBundle() {
      try {
        const distDir = path.resolve(__dirname, 'dist');
        if (!fs.existsSync(distDir)) return;

        // Copy assets folder
        copyDirectorySync(path.resolve(__dirname, 'assets'), path.join(distDir, 'assets'));

        // Copy all active product image folders
        for (const def of CATEGORY_DEFINITIONS) {
          const srcFolder = path.resolve(__dirname, def.folder);
          if (fs.existsSync(srcFolder) && fs.statSync(srcFolder).isDirectory()) {
            copyDirectorySync(srcFolder, path.join(distDir, def.folder));
          }
        }

        // Copy PDF catalogue if present
        const pdfName = 'Blue Sky Stones Catalogue.pdf';
        const pdfSrc = path.resolve(__dirname, pdfName);
        if (fs.existsSync(pdfSrc)) {
          fs.copyFileSync(pdfSrc, path.join(distDir, pdfName));
        }

        // Ensure no _redirects file exists in dist/ (SPA routing is handled by wrangler.toml & worker/index.js)
        const redirectsPath = path.join(distDir, '_redirects');
        if (fs.existsSync(redirectsPath)) {
          fs.unlinkSync(redirectsPath);
        }

        // Remove any .zip files in dist/ so Cloudflare Pages 25 MiB per-file limit is never exceeded
        for (const entry of fs.readdirSync(distDir)) {
          if (entry.toLowerCase().endsWith('.zip')) {
            fs.unlinkSync(path.join(distDir, entry));
          }
        }
      } catch {
        // Ignore post-build copy errors
      }
    },
    configureServer(server) {
      server.watcher.on('add', (file) => {
        if (IMAGE_EXTENSIONS.has(path.extname(file).toLowerCase())) {
          syncCatalogFromDisk();
        }
      });
      server.watcher.on('unlink', (file) => {
        if (IMAGE_EXTENSIONS.has(path.extname(file).toLowerCase())) {
          syncCatalogFromDisk();
        }
      });
      server.middlewares.use((req, res, next) => {
        const decodedUrl = decodeURIComponent(req.url.split('?')[0]);
        const relativePath = (decodedUrl.startsWith('/') ? decodedUrl.slice(1) : decodedUrl).replace(/\\/g, '/');
        let filePath = path.resolve(process.cwd(), relativePath);

        if (!fs.existsSync(filePath) && FALLBACK_ASSET_SOURCES[relativePath]) {
          const fallback = FALLBACK_ASSET_SOURCES[relativePath];
          if (fs.existsSync(fallback)) {
            filePath = fallback;
          }
        }

        if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
          const ext = path.extname(filePath).toLowerCase();
          const mimeTypes = {
            '.jpg': 'image/jpeg',
            '.jpeg': 'image/jpeg',
            '.png': 'image/png',
            '.webp': 'image/webp',
            '.gif': 'image/gif',
            '.svg': 'image/svg+xml',
            '.mp4': 'video/mp4',
            '.webm': 'video/webm',
            '.json': 'application/json',
            '.pdf': 'application/pdf',
            '.zip': 'application/zip',
            '.csv': 'text/csv',
          };
          if (mimeTypes[ext]) {
            const stat = fs.statSync(filePath);
            const fileSize = stat.size;
            const range = req.headers.range;

            if (range && (ext === '.mp4' || ext === '.webm')) {
              const parts = range.replace(/bytes=/, '').split('-');
              const start = parseInt(parts[0], 10);
              const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;
              const chunkSize = (end - start) + 1;
              res.writeHead(206, {
                'Content-Range': `bytes ${start}-${end}/${fileSize}`,
                'Accept-Ranges': 'bytes',
                'Content-Length': chunkSize,
                'Content-Type': mimeTypes[ext],
                'Cache-Control': 'no-store, no-cache, must-revalidate'
              });
              return fs.createReadStream(filePath, { start, end }).pipe(res);
            }

            res.setHeader('Content-Type', mimeTypes[ext]);
            res.setHeader('Content-Length', fileSize);
            if (ext === '.mp4' || ext === '.webm') {
              res.setHeader('Accept-Ranges', 'bytes');
            }
            res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
            return fs.createReadStream(filePath).pipe(res);
          }
        }
        next();
      });
    }
  };
}

export default defineConfig({
  plugins: [react(), serveLocalMedia()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 3000,
    open: false,
    fs: {
      allow: ['.']
    }
  }
});
