import React from 'react';

export default function Header({ navigate }) {
  return (
    <header className="fixed w-full flex justify-between items-center p-4 bg-black text-white z-50 shadow-md">
      <div className="flex gap-6">
        <button onClick={() => navigate('shop')}>Shop</button>
        <button onClick={() => navigate('passion-kingdom')}>Passion Kingdom</button>
      </div>
      <div className="font-bold text-2xl cursor-pointer" onClick={() => navigate('home')}>
        Passion
      </div>
      <div className="flex gap-6">
        <button onClick={() => navigate('about')}>About Us</button>
        <button onClick={() => navigate('cart')}>Cart</button>
        <button onClick={() => navigate('profile')}>Sign In</button>
      </div>
    </header>
  );
}
