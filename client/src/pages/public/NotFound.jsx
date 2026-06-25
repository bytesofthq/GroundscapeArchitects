/**
 * NotFound Page — Beautiful, clean architectural 404 page
 */

import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { FaHome, FaEnvelope } from 'react-icons/fa';

const NotFound = () => {
  return (
    <>
      <Helmet>
        <title>404 Page Not Found | Groundscape Architects</title>
      </Helmet>

      <div className="min-h-screen bg-dark flex items-center justify-center text-center px-4 relative overflow-hidden">
        {/* Background Graphic */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-10 bg-no-repeat pointer-events-none" 
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200)' }} 
        />
        <div className="absolute inset-0 bg-radial-gradient from-transparent to-dark" />

        <div className="relative z-10 space-y-6 max-w-lg">
          <motion.span 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="font-heading text-8xl md:text-9xl font-extrabold text-secondary-500/30 tracking-widest block select-none"
          >
            404
          </motion.span>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="space-y-3"
          >
            <h1 className="font-heading text-2xl md:text-3xl font-bold text-white uppercase tracking-wider">
              BLUEPRINT NOT FOUND
            </h1>
            <div className="w-16 h-0.5 bg-secondary-500 mx-auto" />
            <p className="text-gray-400 font-light text-xs sm:text-sm leading-relaxed max-w-sm mx-auto">
              The coordinate you requested does not exist on this blueprint draft. It may have been demolished, updated, or moved.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row justify-center gap-4 pt-6"
          >
            <Link to="/" className="btn-primary btn-sm flex items-center justify-center gap-2">
              <FaHome className="text-xs" /> Go Back Home
            </Link>
            <Link to="/contact" className="btn-secondary btn-sm flex items-center justify-center gap-2 border-white/20 text-white hover:bg-white hover:text-dark">
              <FaEnvelope className="text-xs" /> Contact Support
            </Link>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default NotFound;
