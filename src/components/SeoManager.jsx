import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { CATALOG, ALL_PRODUCTS } from '../data/catalog';

const SITE_URL = 'https://blueskystones.com';
const DEFAULT_OG_IMAGE = `${SITE_URL}/assets/hero-granite-1.jpg`;
const DYNAMIC_SCHEMA_ID = 'bss-route-schema';

function setMetaTag(selector, attrs) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([key, val]) => {
    el.setAttribute(key, val);
  });
}

function setCanonical(url) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function setJsonLd(data) {
  let script = document.getElementById(DYNAMIC_SCHEMA_ID);
  if (!data) {
    if (script) script.remove();
    return;
  }
  if (!script) {
    script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = DYNAMIC_SCHEMA_ID;
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

function getRouteMeta(pathname) {
  const cleanPath = pathname.length > 1 && pathname.endsWith('/')
    ? pathname.slice(0, -1)
    : pathname;

  if (cleanPath === '/hero-demo') {
    return {
      title: 'Demo | Blue Sky Stones',
      description: 'Internal preview page.',
      canonical: `${SITE_URL}/hero-demo`,
      robots: 'noindex, nofollow',
      image: DEFAULT_OG_IMAGE,
      schema: null
    };
  }

  if (cleanPath.startsWith('/products/')) {
    const categoryId = cleanPath.replace('/products/', '').split('/')[0];
    const cat = CATALOG.find((c) => c.id === categoryId);
    if (cat) {
      const url = `${SITE_URL}/products/${cat.id}`;
      const imagePath = cat.items[0]?.path
        ? `${SITE_URL}${encodeURI(cat.items[0].path)}`
        : DEFAULT_OG_IMAGE;

      return {
        title: `${cat.name} | Blue Sky Stones Granite Exporter`,
        description: `${cat.description} Browse ${cat.count} ${cat.name.toLowerCase()} designs manufactured in Tiruchengode, Tamil Nadu, India for export.`,
        canonical: url,
        robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
        image: imagePath,
        schema: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'CollectionPage',
              name: cat.name,
              description: cat.description,
              url,
              isPartOf: { '@id': `${SITE_URL}/#website` }
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
                { '@type': 'ListItem', position: 2, name: 'Products', item: `${SITE_URL}/products` },
                { '@type': 'ListItem', position: 3, name: cat.name, item: url }
              ]
            }
          ]
        }
      };
    }
  }

  const videoSchema = {
    '@type': 'VideoObject',
    name: 'Blue Sky Stones Granite Manufacturing Process',
    description: 'Inside the Tiruchengode granite manufacturing floor: block sawing, CNC diamond bridge cutting, mirror polishing, and export crate preparation.',
    thumbnailUrl: [`${SITE_URL}${encodeURI('/machinery and factory/IMG-20240603-WA0029.jpg')}`],
    contentUrl: `${SITE_URL}/assets/factory-manufacturing.mp4`,
    uploadDate: '2026-12-05',
    duration: 'PT41S',
    publisher: { '@id': `${SITE_URL}/#organization` }
  };

  switch (cleanPath) {
    case '/catalog':
      return {
        title: 'Official Granite Catalogue & PDF | Blue Sky Stones',
        description: `Browse and download the Blue Sky Stones granite catalogue featuring ${ALL_PRODUCTS.length} headstones, set monuments, slabs, vases, lanterns, bronze & glass art, and benches.`,
        canonical: `${SITE_URL}/catalog`,
        image: DEFAULT_OG_IMAGE,
        schema: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'CollectionPage',
              name: 'Blue Sky Stones Official Catalogue',
              url: `${SITE_URL}/catalog`,
              isPartOf: { '@id': `${SITE_URL}/#website` }
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
                { '@type': 'ListItem', position: 2, name: 'Catalogue', item: `${SITE_URL}/catalog` }
              ]
            }
          ]
        }
      };

    case '/products':
      return {
        title: 'All Granite Products & Memorials Gallery | Blue Sky Stones',
        description: `Explore ${ALL_PRODUCTS.length} export-grade granite designs across ${CATALOG.length} categories including monuments, kerb sets, vases, lanterns, sculptures, and gang-saw slabs.`,
        canonical: `${SITE_URL}/products`,
        image: DEFAULT_OG_IMAGE,
        schema: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'CollectionPage',
              name: 'All Granite Products',
              url: `${SITE_URL}/products`,
              isPartOf: { '@id': `${SITE_URL}/#website` }
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
                { '@type': 'ListItem', position: 2, name: 'Products', item: `${SITE_URL}/products` }
              ]
            }
          ]
        }
      };

    case '/craftsmanship':
      return {
        title: 'Stone Finishing, Carving & Diamond Polishing | Blue Sky Stones',
        description: 'Hand carving, 3D bas-relief, #50 to #3000 diamond mirror polishing, abrasive sandblasting, lithography, 24K gold-leaf lettering, and bronze & glass granite fittings.',
        canonical: `${SITE_URL}/craftsmanship`,
        image: DEFAULT_OG_IMAGE,
        schema: {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Finishes & Workmanship', item: `${SITE_URL}/craftsmanship` }
          ]
        }
      };

    case '/factory':
      return {
        title: 'Factory, Machinery & Manufacturing Video | Blue Sky Stones',
        description: 'Tour the Blue Sky Stones granite factory in Tamil Nadu: CNC diamond bridge saws, gang saws, pre-shipment dry-fit assembly, and ISPM-15 export crating.',
        canonical: `${SITE_URL}/factory`,
        image: `${SITE_URL}${encodeURI('/machinery and factory/IMG-20240603-WA0029.jpg')}`,
        schema: {
          '@context': 'https://schema.org',
          '@graph': [
            videoSchema,
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
                { '@type': 'ListItem', position: 2, name: 'Factory & Equipment', item: `${SITE_URL}/factory` }
              ]
            }
          ]
        }
      };

    case '/about':
      return {
        title: 'About Blue Sky Stones | Founded 2019 in Tiruchengode, India',
        description: 'Learn about Blue Sky Stones, founded in 2019 by Mr. P.R. Govindarajan in Tiruchengode, Tamil Nadu. Direct quarry sourcing and global granite monument exports.',
        canonical: `${SITE_URL}/about`,
        image: DEFAULT_OG_IMAGE,
        schema: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'AboutPage',
              name: 'About Blue Sky Stones',
              url: `${SITE_URL}/about`,
              isPartOf: { '@id': `${SITE_URL}/#website` }
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
                { '@type': 'ListItem', position: 2, name: 'About Us', item: `${SITE_URL}/about` }
              ]
            }
          ]
        }
      };

    case '/contact':
      return {
        title: 'Contact & Request Export Quote | Blue Sky Stones',
        description: 'Request pricing, custom CAD monument quotes, granite colour availability, and container schedules from Blue Sky Stones. Phone: +91 98427 83222 | info@blueskystones.com.',
        canonical: `${SITE_URL}/contact`,
        image: DEFAULT_OG_IMAGE,
        schema: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'ContactPage',
              name: 'Contact Blue Sky Stones',
              url: `${SITE_URL}/contact`,
              isPartOf: { '@id': `${SITE_URL}/#website` }
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
                { '@type': 'ListItem', position: 2, name: 'Contact', item: `${SITE_URL}/contact` }
              ]
            }
          ]
        }
      };

    case '/':
    default:
      return {
        title: 'Blue Sky Stones | Granite Monuments, Headstones & Slabs Exporter India',
        description: 'Blue Sky Stones manufactures and exports natural granite monuments, headstones, kerb sets, gang-saw slabs, vases, lanterns, bronze & glass art, and memorial benches from Tiruchengode, Tamil Nadu, India to the UK, Europe, USA, and Australia.',
        canonical: `${SITE_URL}/`,
        image: DEFAULT_OG_IMAGE,
        schema: {
          '@context': 'https://schema.org',
          '@graph': [videoSchema]
        }
      };
  }
}

export default function SeoManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = getRouteMeta(pathname);
    const robots = meta.robots || 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

    document.title = meta.title;
    setCanonical(meta.canonical);
    setMetaTag('meta[name="title"]', { name: 'title', content: meta.title });
    setMetaTag('meta[name="description"]', { name: 'description', content: meta.description });
    setMetaTag('meta[name="robots"]', { name: 'robots', content: robots });

    setMetaTag('meta[property="og:title"]', { property: 'og:title', content: meta.title });
    setMetaTag('meta[property="og:description"]', { property: 'og:description', content: meta.description });
    setMetaTag('meta[property="og:url"]', { property: 'og:url', content: meta.canonical });
    setMetaTag('meta[property="og:image"]', { property: 'og:image', content: meta.image });

    setMetaTag('meta[name="twitter:title"]', { name: 'twitter:title', content: meta.title });
    setMetaTag('meta[name="twitter:description"]', { name: 'twitter:description', content: meta.description });
    setMetaTag('meta[name="twitter:url"]', { name: 'twitter:url', content: meta.canonical });
    setMetaTag('meta[name="twitter:image"]', { name: 'twitter:image', content: meta.image });

    setJsonLd(meta.schema);
  }, [pathname]);

  return null;
}
