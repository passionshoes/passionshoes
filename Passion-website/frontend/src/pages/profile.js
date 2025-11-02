import React from 'react';

export default function ProfilePage({ theme, setTheme }) {
  const toggleTheme = () => setTheme(prev => prev === 'default' ? 'light' : 'default');

  return (
    <div className="min-h-screen pt-28 px-4 max-w-2xl mx-auto text-center">
      <h1 className="text-5xl font-bold mb-6">Profile</h1>
      <button
        onClick={toggleTheme}
        className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:shadow-xl transition mb-4"
      >
        Toggle Theme
      </button>
      <div className="mt-6 flex flex-col gap-4">
        <button className="bg-gray-700 text-white px-4 py-2 rounded-lg hover:shadow-md transition">Track Your Order</button>
        <button className="bg-gray-700 text-white px-4 py-2 rounded-lg hover:shadow-md transition">View Previous Orders</button>
        <button className="bg-gray-700 text-white px-4 py-2 rounded-lg hover:shadow-md transition">Change Location</button>
        <button className="bg-gray-700 text-white px-4 py-2 rounded-lg hover:shadow-md transition">Settings</button>
        <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:shadow-md transition">Log Out</button>
      </div>
    </div>
  );
}
