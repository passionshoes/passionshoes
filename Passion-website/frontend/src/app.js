import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import PassionKingdomPage from './pages/PassionKingdomPage';
import AboutUsPage from './pages/AboutUsPage';
import CartPage from './pages/CartPage';
import ProfilePage from './pages/ProfilePage';

export default function App() {
  const [page, setPage] = useState('home');
  const [theme, setTheme] = useState('default');
  const navigate = (p) => setPage(p);

  const colors = theme === 'default'
    ? { bg: 'bg-black', text: 'text-white', accent: 'text-purple-500' }
    : { bg: 'bg-white', text: 'text-black', accent: 'text-blue-400' };

  let Content;
  switch(page){
    case 'shop': Content = <ShopPage />; break;
    case 'passion-kingdom': Content = <PassionKingdomPage />; break;
    case 'about': Content = <AboutUsPage />; break;
    case 'cart': Content = <CartPage />; break;
    case 'profile': Content = <ProfilePage theme={theme} setTheme={setTheme} />; break;
    default: Content = <HomePage />; 
  }

  return (
    <div className={`${colors.bg} ${colors.text} min-h-screen`}>
      <Header navigate={navigate} />
      {Content}
      <Footer />
    </div>
  );
}
