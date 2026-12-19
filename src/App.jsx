import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import AnimatedWaveFooter from '@/components/ui/animated-wave-footer';
import FloatingActions from './components/FloatingActions';
import HeroOneDemo from '@/components/ui/demo';
import { FlooScrollController } from '@/components/ui/floo-landing-scroll';
import SeoManager from './components/SeoManager';

import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import CraftsmanshipPage from './pages/CraftsmanshipPage';
import FactoryPage from './pages/FactoryPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import CatalogPage from './pages/CatalogPage';

export default function App() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <SeoManager />
      <FlooScrollController />
      <Navbar />
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/catalog" element={<CatalogPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/:categoryId" element={<ProductsPage />} />
          <Route path="/craftsmanship" element={<CraftsmanshipPage />} />
          <Route path="/factory" element={<FactoryPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/hero-demo" element={<HeroOneDemo />} />
          {/* Fallback */}
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      <AnimatedWaveFooter />
      <FloatingActions />
    </div>
  );
}
