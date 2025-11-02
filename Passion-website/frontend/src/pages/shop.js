import React, { useEffect, useState } from 'react';
import AnimatedButton from '../components/AnimatedButton';

export default function ShopPage() {
  const [products, setProducts] = useState([]);
  const [filter, setFilter] = useState({ sortBy: 'Recommended', size: null });

  useEffect(() => {
    fetch('http://localhost:5000/products')
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error(err));
  }, []);

  const handleFilterChange = (key, value) => setFilter(prev => ({ ...prev, [key]: value }));

  const filteredProducts = (category) => products.filter(p => {
    if(category && p.categories && !p.categories.includes(category)) return false;
    if(filter.size && p.variants[0].size !== filter.size) return false;
    return true;
  }).sort((a,b) => {
    if(filter.sortBy === 'Lowest to Highest') return a.variants[0].price - b.variants[0].price;
    if(filter.sortBy === 'Highest to Lowest') return b.variants[0].price - a.variants[0].price;
    return 0;
  });

  const categories = ['Men', 'Women', 'Kids'];

  return (
    <div className="min-h-screen pt-28 px-4">
      <h1 className="text-5xl font-bold mb-8">Shop</h1>
      <div className="flex justify-end gap-4 mb-6">
        <select onChange={e => handleFilterChange('sortBy', e.target.value)} className="p-2 rounded-lg text-black">
          {['Recommended','Lowest to Highest','Highest to Lowest'].map(opt => <option key={opt} value={opt}>{opt}</option>)}
        </select>
        <select onChange={e => handleFilterChange('size', e.target.value)} className="p-2 rounded-lg text-black">
          <option value=''>All Sizes</option>
          {[32,36,37,38,39,40,41,42,43].map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>
      {categories.map(category => (
        <div key={category} className="mb-12">
          <h2 className="text-3xl font-bold mb-6">{category} Apparel</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts(category).map(p => (
              <div key={p.id} className="bg-gray-800 p-4 rounded-2xl hover:shadow-2xl transition cursor-pointer">
                <img src={p.images[0].src} alt={p.title} className="rounded-lg mb-4" />
                <h3 className="text-xl font-bold mb-2">{p.title}</h3>
                <p className="text-gray-400 mb-2">${p.variants[0].price}</p>
                <p className="text-gray-400 mb-2">Size: {p.variants
                <p className="text-gray-400 mb-2">Size: {p.variants[0].size || 'N/A'}</p>
                <AnimatedButton className="bg-purple-600 text-white px-4 py-2 rounded-lg w-full">
                  Add to Cart
                </AnimatedButton>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
