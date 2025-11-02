import React, { useState } from 'react';
import AnimatedButton from '../components/AnimatedButton';

export default function CartPage() {
  const [cart, setCart] = useState([]); // Placeholder for cart items

  const handleCheckout = () => {
    fetch('http://localhost:5000/order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items: cart, customer: { name: 'John Doe', email: 'test@example.com' } })
    })
    .then(res => res.json())
    .then(data => alert('Order submitted!'))
    .catch(err => console.error(err));
  };

  return (
    <div className="min-h-screen pt-28 px-4 max-w-4xl mx-auto">
      <h1 className="text-5xl font-bold mb-8">Cart</h1>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="flex flex-col gap-4">
          {cart.map((item, idx) => (
            <div key={idx} className="flex justify-between bg-gray-800 p-4 rounded-xl">
              <span>{item.name}</span>
              <span>${item.price}</span>
            </div>
          ))}
          <AnimatedButton className="bg-purple-600 text-white px-6 py-3 rounded-lg mt-4" onClick={handleCheckout}>
            Checkout
          </AnimatedButton>
        </div>
      )}
    </div>
  );
}
