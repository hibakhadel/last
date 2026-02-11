import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Products from '../components/Products';
import AboutUs from '../components/AboutUs';
import Footer from '../components/Footer';

const e = React.createElement;

export default function Index() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const scrollToHash = () => {
        const id = hash.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          const yOffset = -100; // adjust for navbar height
          const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: y, behavior: 'smooth' });
          return true;
        }
        return false;
      };

      // Try immediately
      if (!scrollToHash()) {
        // If not found, retry a few times (useful when navigating from other pages)
        let attempts = 0;
        const interval = setInterval(() => {
          attempts++;
          if (scrollToHash() || attempts > 10) {
            clearInterval(interval);
          }
        }, 100);
        return () => clearInterval(interval);
      }
    }
  }, [hash]);

  return e('div', { className: 'min-h-screen bg-white selection:bg-accent selection:text-white' },
    e(Navbar),
    e('main', {},
      e(Hero),
      e(Products, { limit: 6 }),
      e(AboutUs)
    ),
    e(Footer)
  );
}
