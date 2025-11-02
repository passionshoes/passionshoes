import React, { useEffect } from 'react';
import { scrollFadeSlide } from '../utils/scrollAnimation';
import { useNavigate } from 'react-router-dom';

export default function HomePage() {
  const navigate = useNavigate();

  useEffect(() => {
    scrollFadeSlide();
  }, []);

  return (
    <div className="min-h-screen pt-28 px-4 flex flex-col items-center container">
      {/* Brand */}
      <h1 className="text-6xl font-bold mb-4 fade-slide">Passion</h1>
      <h2 className="text-4xl font-bold mb-4 fade-slide">Go For It</h2>
      <p className="max-w-xl text-center mb-12 fade-slide">
        Your tagline description goes here. Inspire customers to act with a bold and engaging message.
      </p>

      {/* Shop Section */}
      <div className="flex flex-col md:flex-row items-center justify-between mb-16 fade-slide">
        <img src="/images/shop.png" alt="Shop" className="w-full md:w-1/2 mb-6 md:mb-0" />
        <div className="md:ml-8 text-center md:text-left">
          <h3 className="text-3xl font-bold mb-2">Shop</h3>
          <p className="mb-4">Explore our premium collection of Men, Women, and Kids apparel.</p>
          <button
            onClick={() => navigate('/shop')}
            className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:shadow-xl transition"
          >
            Visit Shop
          </button>
        </div>
      </div>

      {/* Passion Kingdom Section */}
      <div className="flex flex-col md:flex-row items-center justify-between mb-16 fade-slide">
        <img src="/images/passion-kingdom.png" alt="Passion Kingdom" className="w-full md:w-1/2 mb-6 md:mb-0 md:order-2" />
        <div className="md:mr-8 text-center md:text-left md:order-1">
          <h3 className="text-3xl font-bold mb-2">Passion Kingdom</h3>
          <p className="mb-4">Dive into our exclusive world of themed collections and premium designs.</p>
          <button
            onClick={() => navigate('/passion-kingdom')}
            className="bg-gold text-black px-6 py-3 rounded-lg hover:shadow-xl transition"
          >
            Explore
          </button>
        </div>
      </div>

      {/* About Us Section */}
      <div className="flex flex-col md:flex-row items-center justify-between mb-16 fade-slide">
        <img src="/images/about-us.png" alt="About Us" className="w-full md:w-1/2 mb-6 md:mb-0" />
        <div className="md:ml-8 text-center md:text-left">
          <h3 className="text-3xl font-bold mb-2">About Us</h3>
          <p className="mb-4">Learn more about our brand, mission, and what drives us to deliver exceptional quality.</p>
          <button
            onClick={() => navigate('/about-us')}
            className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:shadow-xl transition"
          >
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
}
