import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-black text-white py-8 border-t border-gray-700 text-center">
      <div className="flex flex-col md:flex-row justify-center md:justify-between items-center gap-4 px-4 md:px-20">
        <div className="flex gap-6">
          <a href="#" className="hover:text-purple-400 transition-colors">Shop</a>
          <a href="#" className="hover:text-purple-400 transition-colors">Passion Kingdom</a>
          <a href="#" className="hover:text-purple-400 transition-colors">About Us</a>
        </div>
        <div className="text-sm text-gray-400">© 2025 Passion. All rights reserved.</div>
        <div className="flex gap-4">
          <a href="#" className="hover:text-purple-400 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-purple-400 transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
