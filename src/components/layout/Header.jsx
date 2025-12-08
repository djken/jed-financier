// components/layout/GlobalHeader.jsx - Header that works on all pages

'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Calendar } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from '../ui/Logo';

const navItems = [
  { href: '/', label: 'Accueil' },
  { href: '/services', label: 'Nos Services' },
  { href: '/contact', label: 'Contact' }
];

export default function GlobalHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  const isActive = (href) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled 
          ? 'bg-white/95 backdrop-blur-xl shadow-sm border-b border-gray-200' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex justify-between items-center">
        <Link href="/">
          <Logo variant={scrolled ? 'dark' : 'light'} />
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`px-3 py-2 rounded-lg font-medium transition-all duration-300 text-sm ${
                isActive(item.href)
                  ? 'text-orange-600 bg-orange-50 border border-orange-100' 
                  : scrolled
                    ? 'text-blue-800 hover:text-orange-600 hover:bg-gray-50'
                    : 'text-white hover:text-orange-400 hover:bg-white/10'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center space-x-3">
          <a 
            href="tel:5147466986" 
            className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all text-sm font-medium ${
              scrolled
                ? 'text-blue-800 hover:text-orange-600 hover:bg-gray-50'
                : 'text-white hover:text-orange-300 hover:bg-white/10'
            }`}
          >
            <Phone size={16} />
            <span>(514) 746-6986</span>
          </a>
          
          <Link href="/contact" passHref>
            <motion.div
              whileHover={{ scale: 1.02 }} 
              whileTap={{ scale: 0.98 }}
              className={`px-4 py-2.5 rounded-lg font-medium shadow-sm hover:shadow-md flex items-center space-x-2 transition-all border ${
                scrolled
                  ? 'bg-gradient-to-r from-blue-600 to-orange-500 text-white border-transparent'
                  : 'bg-white/20 backdrop-blur-md text-white border-white/30 hover:bg-white/30'
              }`}
            >
              <Calendar size={16} />
              <span>Consultation gratuite</span>
            </motion.div>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)} 
          className={`lg:hidden z-50 p-2 rounded-lg transition-colors ${
            scrolled 
              ? 'hover:bg-gray-100 text-gray-800' 
              : 'hover:bg-white/20 text-white'
          }`}
        >
          {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="lg:hidden bg-white/95 backdrop-blur-xl border-t border-gray-200 overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
              {/* Mobile Navigation Links */}
              <nav className="space-y-4 mb-6">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`block px-4 py-3 rounded-xl font-medium transition-all duration-300 text-base ${
                      isActive(item.href)
                        ? 'text-orange-600 bg-orange-50 border border-orange-100' 
                        : 'text-gray-700 hover:text-orange-600 hover:bg-gray-50'
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              {/* Mobile Contact Actions */}
              <div className="space-y-4 pt-4 border-t border-gray-200">
                <a 
                  href="tel:5147466986"
                  className="flex items-center justify-center space-x-2 w-full px-4 py-3 bg-blue-50 text-blue-700 rounded-xl font-medium hover:bg-blue-100 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Phone size={18} />
                  <span>(514) 746-6986</span>
                </a>
                
                <Link href="/contact" passHref>
                  <motion.div
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center justify-center space-x-2 w-full px-4 py-3 bg-gradient-to-r from-blue-600 to-orange-500 text-white rounded-xl font-medium shadow-sm hover:shadow-md transition-all"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Calendar size={18} />
                    <span>Consultation gratuite</span>
                  </motion.div>
                </Link>
              </div>

              {/* Additional Mobile Info */}
              <div className="mt-6 p-4 bg-gray-50 rounded-xl text-center">
                <p className="text-sm text-gray-600">
                  Service disponible partout au Québec
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Réponse sous 24h garantie
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}