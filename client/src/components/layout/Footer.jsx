/**
 * Footer Component — Dynamic footer with settings data
 */

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn, FaYoutube, FaPinterestP, FaWhatsapp } from 'react-icons/fa';
import { HiOutlineArrowUp } from 'react-icons/hi';
import api from '../../services/api';

const socialIconMap = {
  facebook: FaFacebookF,
  instagram: FaInstagram,
  twitter: FaTwitter,
  linkedin: FaLinkedinIn,
  youtube: FaYoutube,
  pinterest: FaPinterestP,
};

const Footer = () => {
  const settings = useSelector((state) => state.settings.data);
  const [footerMenu, setFooterMenu] = useState([]);
  const [email, setEmail] = useState('');

  useEffect(() => {
    const fetchFooterMenu = async () => {
      try {
        const { data } = await api.get('/menus/name/footer');
        if (data.data?.items) {
          setFooterMenu(data.data.items.filter(item => item.isActive !== false).sort((a, b) => a.order - b.order));
        }
      } catch {
        setFooterMenu([]);
      }
    };
    fetchFooterMenu();
  }, []);

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/newsletter/subscribe', { email });
      setEmail('');
    } catch {
      // handle error
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinks = settings?.socialLinks || {};

  return (
    <footer className="bg-dark text-gray-300 relative">
      {/* Main Footer */}
      <div className="container-custom py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            {settings?.logo?.url ? (
              <img src={settings.logo.url} alt={settings?.siteName} className="h-12 mb-6 brightness-0 invert" />
            ) : (
              <h3 className="font-heading text-2xl text-white mb-4">
                {settings?.siteName || 'Groundscape Architects'}
              </h3>
            )}
            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              {settings?.footerDescription || 'Creating innovative architectural solutions that blend aesthetics with functionality.'}
            </p>
            {/* Social Icons */}
            <div className="flex gap-3">
              {Object.entries(socialLinks).map(([platform, url]) => {
                if (!url) return null;
                const Icon = socialIconMap[platform];
                if (!Icon) return null;
                return (
                  <a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 flex items-center justify-center border border-gray-700 text-gray-400 
                    hover:border-secondary-500 hover:text-secondary-500 hover:bg-secondary-500/10 transition-all duration-300"
                    aria-label={platform}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-white text-sm tracking-[0.15em] uppercase mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {footerMenu.map((item, index) => (
                <li key={index}>
                  <Link
                    to={item.url}
                    className="text-sm text-gray-400 hover:text-secondary-400 transition-colors duration-300 
                    flex items-center gap-2 group"
                  >
                    <span className="w-0 h-px bg-secondary-500 group-hover:w-4 transition-all duration-300" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-white text-sm tracking-[0.15em] uppercase mb-6">Contact</h4>
            <div className="space-y-4 text-sm text-gray-400">
              {settings?.contactInfo?.address && (
                <p className="leading-relaxed">
                  {settings.contactInfo.address}
                  {settings.contactInfo.city && `, ${settings.contactInfo.city}`}
                  {settings.contactInfo.state && `, ${settings.contactInfo.state}`}
                </p>
              )}
              {settings?.contactInfo?.email && (
                <p>
                  <a href={`mailto:${settings.contactInfo.email}`} className="hover:text-secondary-400 transition-colors">
                    {settings.contactInfo.email}
                  </a>
                </p>
              )}
              {settings?.contactInfo?.phone && (
                <p>
                  <a href={`tel:${settings.contactInfo.phone}`} className="hover:text-secondary-400 transition-colors">
                    {settings.contactInfo.phone}
                  </a>
                </p>
              )}
              {settings?.contactInfo?.whatsapp && (
                <a
                  href={`https://wa.me/${settings.contactInfo.whatsapp.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-green-400 hover:text-green-300 transition-colors"
                >
                  <FaWhatsapp className="w-4 h-4" />
                  WhatsApp
                </a>
              )}
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-heading text-white text-sm tracking-[0.15em] uppercase mb-6">Newsletter</h4>
            <p className="text-sm text-gray-400 mb-4">Subscribe to get the latest updates and insights.</p>
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="w-full px-4 py-3 bg-dark-50 border border-gray-700 text-white text-sm 
                placeholder-gray-500 focus:outline-none focus:border-secondary-500 transition-colors"
                required
              />
              <button
                type="submit"
                className="px-6 py-3 bg-secondary-500 text-white text-xs tracking-[0.15em] uppercase 
                hover:bg-secondary-600 transition-colors duration-300"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container-custom py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            {settings?.footerText || '© 2024 Groundscape Architects. All rights reserved.'}
          </p>
          <div className="flex items-center gap-6 text-xs text-gray-500">
            <Link to="/privacy-policy" className="hover:text-gray-300 transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-gray-300 transition-colors">Terms</Link>
          </div>
        </div>
      </div>

      {/* Scroll to Top */}
      <motion.button
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 w-12 h-12 bg-primary-500 text-white flex items-center justify-center 
        hover:bg-primary-600 transition-colors shadow-lg z-40"
        whileHover={{ y: -3 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Scroll to top"
      >
        <HiOutlineArrowUp className="w-5 h-5" />
      </motion.button>
    </footer>
  );
};

export default Footer;
