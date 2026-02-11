import React from 'react';
import Navbar from '../components/Navbar';
import Products from '../components/Products';
import Footer from '../components/Footer';

const e = React.createElement;

export default function ProductsPage() {
  // Ensure we scroll to top when navigation occurs
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return e('div', { className: 'min-h-screen bg-white' },
    e(Navbar),
    e('main', { className: 'pt-20' },
      e(Products) 
    ),
    e(Footer)
  );
}
