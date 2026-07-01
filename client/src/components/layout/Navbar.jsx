/**
 * Navbar Component — Dynamic navigation with menu from API
 */

import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useSelector } from 'react-redux';
import { HiOutlineMenuAlt4, HiX } from 'react-icons/hi';
import ThemeToggle from '../common/ThemeToggle';
import Logo from '../common/Logo';
import api from '../../services/api';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [menu, setMenu] = useState([]);
  const location = useLocation();
  const settings = useSelector((state) => state.settings.data);

  // Fetch header menu
  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const { data } = await api.get('/menus/name/header');
        if (data.data?.items) {
          setMenu(data.data.items.filter(item => item.isActive !== false).sort((a, b) => a.order - b.order));
        }
      } catch {
        // Fallback menu
        setMenu([
          { label: 'Home', url: '/' },
          { label: 'About', url: '/about' },
          { label: 'Projects', url: '/projects' },
          { label: 'Services', url: '/services' },
          { label: 'Blog', url: '/blog' },
          { label: 'Contact', url: '/contact' },
        ]);
      }
    };
    fetchMenu();
  }, []);

  // Track scroll position
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const isActive = (url) => {
    if (url === '/') return location.pathname === '/';
    return location.pathname.startsWith(url);
  };

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-white/95 dark:bg-dark/95 backdrop-blur-md shadow-sm py-3'
            : 'bg-transparent py-5'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="container-custom flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            {settings?.logo?.url ? (
              <img
                src={settings.logo.url}
                alt={settings?.siteName || 'Groundscape Design Studio'}
                className="h-10 md:h-12 w-auto"
              />
            ) : (
              <>
                <Logo className={`h-8 w-8 md:h-9 md:w-9 transition-colors duration-300 ${
                  isScrolled ? 'text-primary-500 dark:text-white' : 'text-white'
                }`} />
                <span className={`font-heading text-lg md:text-xl font-bold tracking-tight transition-colors duration-300 ${
                  isScrolled ? 'text-primary-500 dark:text-white' : 'text-white'
                }`}>
                  {settings?.siteName && settings.siteName !== 'Groundscape Architects' ? settings.siteName : 'Groundscape Design Studio'}
                </span>
              </>
            )}
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-8">
            {menu.map((item, index) => (
              <Link
                key={index}
                to={item.url}
                className={`text-xs tracking-[0.2em] uppercase font-medium transition-all duration-300 relative group ${
                  isActive(item.url)
                    ? isScrolled
                      ? 'text-primary-500 dark:text-secondary-400'
                      : 'text-white'
                    : isScrolled
                      ? 'text-gray-600 dark:text-gray-300 hover:text-primary-500 dark:hover:text-white'
                      : 'text-white/80 hover:text-white'
                }`}
              >
                {item.label}
                <span className={`absolute -bottom-1 left-0 h-px bg-current transition-all duration-300 ${
                  isActive(item.url) ? 'w-full' : 'w-0 group-hover:w-full'
                }`} />
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <ThemeToggle />

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`lg:hidden p-2 transition-colors ${
                isScrolled ? 'text-primary-500 dark:text-white' : 'text-white'
              }`}
              aria-label="Toggle menu"
            >
              {isOpen ? <HiX className="w-6 h-6" /> : <HiOutlineMenuAlt4 className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            {/* Menu Panel */}
            <motion.div
              className="absolute top-0 right-0 w-full max-w-sm h-full bg-white dark:bg-dark shadow-2xl"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
            >
              <div className="flex flex-col h-full pt-20 pb-8 px-8">
                <div className="flex-1 flex flex-col gap-1">
                  {menu.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Link
                        to={item.url}
                        className={`block py-3 text-sm tracking-[0.15em] uppercase font-medium transition-colors border-b border-gray-100 dark:border-gray-800 ${
                          isActive(item.url)
                            ? 'text-primary-500'
                            : 'text-gray-700 dark:text-gray-300 hover:text-primary-500'
                        }`}
                      >
                        {item.label}
                      </Link>
                    </motion.div>
                  ))}
                </div>

                {/* Contact info in mobile menu */}
                <div className="pt-6 border-t border-gray-200 dark:border-gray-800">
                  {settings?.contactInfo?.email && (
                    <p className="text-sm text-gray-500 dark:text-gray-400">{settings.contactInfo.email}</p>
                  )}
                  {settings?.contactInfo?.phone && (
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{settings.contactInfo.phone}</p>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
