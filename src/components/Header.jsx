import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'UI/UX', href: '#uiux' },
  { name: 'Branding', href: '#branding' },
  { name: 'Illustrations', href: '#illustrations' },
  { name: 'Posters', href: '#posters' },
  { name: 'Contact', href: '#contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-cream/90 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#home" className="text-2xl font-bold text-black">
          madpix.
        </a>
        <ul className="hidden md:flex gap-8">
          {navItems.map((item) => (
            <li key={item.name}>
              <a
                href={item.href}
                className="text-black/80 hover:text-brown transition-colors text-sm font-medium"
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="hidden md:block px-5 py-2 bg-black text-cream text-sm font-medium rounded-full hover:bg-brown transition-colors"
        >
          Let's Talk
        </a>
      </nav>
    </motion.header>
  );
}