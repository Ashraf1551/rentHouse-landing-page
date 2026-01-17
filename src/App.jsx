import React from 'react';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { FeaturedProperties } from './components/FeaturedProperties';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen w-full bg-zinc-950 text-white">
      <Hero />
      <Features />
      <FeaturedProperties />
      <Testimonials />
      <Footer />
    </div>
  );
}

export default App;
