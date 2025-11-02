import React, { useEffect } from 'react';
import { scrollFadeSlide } from '../utils/scrollAnimation';

export default function PassionKingdomPage() {
  useEffect(() => {
    scrollFadeSlide();
  }, []);

  return (
    <div className="min-h-screen pt-28 px-4 flex flex-col items-center container">
      <h1 className="text-6xl font-bold mb-4 fade-slide">Passion Kingdom</h1>
      <h2 className="text-4xl font-bold mb-4 fade-slide">Experience the Ultimate Theme</h2>
      <p className="text-center max-w-xl mb-12 fade-slide">
        Passion Kingdom is where your favorite collections come to life. Explore exclusive items designed for ultimate engagement.
      </p>

      {/* Featured Sections */}
      <div className="flex flex-col md:flex-row items-center justify-between mb-16 fade-slide">
        <img src="/images/pk-collection1.png" alt="Collection 1" className="w-full md:w-1/2 mb-6 md:mb-0" />
        <div className="md:ml-8 text-center md:text-left">
          <h3 className="text-3xl font-bold mb-2">Exclusive Collection 1</h3>
          <p className="mb-4">Unique designs curated for Passion Kingdom lovers.</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between mb-16 fade-slide">
        <img src="/images/pk-collection2.png" alt="Collection 2" className="w-full md:w-1/2 mb-6 md:mb-0 md:order-2" />
        <div className="md:mr-8 text-center md:text-left md:order-1">
          <h3 className="text-3xl font-bold mb-2">Exclusive Collection 2</h3>
          <p className="mb-4">Explore premium items and themed apparel only available here.</p>
        </div>
      </div>
    </div>
  );
}
