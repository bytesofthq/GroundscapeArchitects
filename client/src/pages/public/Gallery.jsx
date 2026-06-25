/**
 * Gallery Page — Interactive masonry media showcase (images & videos) with responsive lightbox
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { useSelector } from 'react-redux';
import { 
  FaExpand, FaPlay, FaTimes, FaChevronLeft, 
  FaChevronRight, FaImages, FaVideo, FaBorderAll 
} from 'react-icons/fa';
import api from '../../services/api';
import Loader from '../../components/common/Loader';

const Gallery = () => {
  const settings = useSelector((state) => state.settings.data);
  const [media, setMedia] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filter States
  const [selectedType, setSelectedType] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Lightbox State
  const [activeMediaIdx, setActiveMediaIdx] = useState(null);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const { data } = await api.get('/gallery?isActive=true&sort=order');
        setMedia(data.data || []);
      } catch (err) {
        console.error('Error fetching gallery media:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchGallery();
  }, []);

  if (loading) {
    return <Loader />;
  }

  // Get unique categories from currently loaded media
  const categories = Array.from(new Set(media.map(m => m.category || 'general')));

  // Filtered media items based on selected parameters
  const filteredMedia = media.filter((item) => {
    const matchesType = selectedType === 'all' || item.type === selectedType;
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesType && matchesCategory;
  });

  return (
    <>
      <Helmet>
        <title>Media Gallery | {settings?.siteName || 'Groundscape Architects'}</title>
        <meta name="description" content="View high-resolution photos, virtual tours, and walkthrough videos of our ongoing and completed architectural works." />
      </Helmet>

      {/* Page Hero Header */}
      <div className="relative h-[45vh] flex items-center justify-center bg-dark overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-25" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200)' }} />
        <div className="absolute inset-0 bg-gradient-to-t from-dark to-transparent" />
        <div className="relative z-10 text-center px-4">
          <p className="font-accent text-secondary-300 italic text-lg md:text-xl mb-2">Visual Journeys</p>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold text-white uppercase tracking-tight">Our Gallery</h1>
          <div className="w-16 h-0.5 bg-secondary-500 mx-auto mt-4" />
        </div>
      </div>

      {/* Filters Showcase */}
      <section className="py-8 bg-surface-light dark:bg-dark-100 border-b border-gray-150 dark:border-gray-800">
        <div className="container-custom flex flex-col md:flex-row gap-6 items-center justify-between">
          
          {/* Type filters */}
          <div className="flex gap-2 justify-center">
            <button
              onClick={() => setSelectedType('all')}
              className={`px-4 py-2 text-xs tracking-wider uppercase font-semibold border flex items-center gap-1.5 transition-all ${
                selectedType === 'all'
                  ? 'bg-primary-500 text-white border-primary-500'
                  : 'bg-white dark:bg-dark border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-primary-500'
              }`}
            >
              <FaBorderAll className="text-[10px]" /> All Media
            </button>
            <button
              onClick={() => setSelectedType('image')}
              className={`px-4 py-2 text-xs tracking-wider uppercase font-semibold border flex items-center gap-1.5 transition-all ${
                selectedType === 'image'
                  ? 'bg-primary-500 text-white border-primary-500'
                  : 'bg-white dark:bg-dark border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-primary-500'
              }`}
            >
              <FaImages className="text-[10px]" /> Images
            </button>
            <button
              onClick={() => setSelectedType('video')}
              className={`px-4 py-2 text-xs tracking-wider uppercase font-semibold border flex items-center gap-1.5 transition-all ${
                selectedType === 'video'
                  ? 'bg-primary-500 text-white border-primary-500'
                  : 'bg-white dark:bg-dark border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-primary-500'
              }`}
            >
              <FaVideo className="text-[10px]" /> Videos
            </button>
          </div>

          {/* Category Dropdown */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            <span className="text-xs uppercase tracking-wider font-semibold text-gray-500">Filter Category:</span>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2 text-xs uppercase tracking-wider bg-white dark:bg-dark border border-gray-250 dark:border-gray-700 text-gray-600 dark:text-gray-400 focus:outline-none focus:border-primary-500 font-semibold"
            >
              <option value="all">All Categories</option>
              {categories.map((cat, i) => (
                <option key={i} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

        </div>
      </section>

      {/* Masonry Grid Area */}
      <section className="py-16 md:py-24 bg-white dark:bg-dark">
        <div className="container-custom">
          {filteredMedia.length === 0 ? (
            <div className="text-center py-20 text-gray-500">
              No gallery items found matching these selections.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence mode="popLayout">
                {filteredMedia.map((item, index) => (
                  <motion.div
                    key={item._id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4 }}
                    layout
                    className="relative overflow-hidden aspect-[4/3] bg-gray-100 dark:bg-dark-100 shadow-sm cursor-pointer group"
                    onClick={() => {
                      // Save index from filtered list
                      setActiveMediaIdx(index);
                    }}
                  >
                    {item.image?.url ? (
                      <img 
                        src={item.image.url} 
                        alt={item.title || item.alt || 'Gallery item'} 
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-103"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full bg-primary-800/10 flex items-center justify-center text-primary-500/20 font-bold">Graphic</div>
                    )}

                    {/* Indicator Icon badge */}
                    <span className="absolute top-4 left-4 p-2 bg-black/60 backdrop-blur-sm rounded-full text-white z-20 text-xs">
                      {item.type === 'video' ? <FaPlay className="text-[10px] ml-0.5" /> : <FaImages className="text-[10px]" />}
                    </span>

                    {/* Hover details overlay */}
                    <div className="absolute inset-0 bg-dark/65 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 z-10">
                      <span className="text-[9px] uppercase tracking-widest text-secondary-300 font-semibold mb-1">
                        {item.category}
                      </span>
                      <h3 className="font-heading text-base font-bold text-white uppercase tracking-wide truncate">
                        {item.title || 'Untitled Space'}
                      </h3>
                      {item.caption && (
                        <p className="text-gray-300 text-xs font-light truncate mt-1">
                          {item.caption}
                        </p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox / Video Player Modal Overlay */}
      <AnimatePresence>
        {activeMediaIdx !== null && filteredMedia[activeMediaIdx] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex flex-col justify-between py-6 px-4 backdrop-blur-sm"
          >
            {/* Header section */}
            <div className="flex justify-between items-center text-white container-custom w-full">
              <div className="space-y-1">
                <span className="text-xs uppercase tracking-[0.25em] text-secondary-400 font-bold block">
                  {filteredMedia[activeMediaIdx].category}
                </span>
                <h3 className="font-heading text-sm sm:text-base font-bold uppercase truncate max-w-md">
                  {filteredMedia[activeMediaIdx].title || 'Gallery View'}
                </h3>
              </div>
              <button
                onClick={() => setActiveMediaIdx(null)}
                className="p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors"
              >
                <FaTimes className="w-4 h-4" />
              </button>
            </div>

            {/* Content Area */}
            <div className="flex-1 flex items-center justify-center max-h-[75vh] relative max-w-5xl mx-auto w-full">
              {/* Prev Button */}
              {activeMediaIdx > 0 && (
                <button
                  onClick={() => setActiveMediaIdx(prev => prev - 1)}
                  className="absolute left-4 p-4 bg-white/5 hover:bg-white/10 text-white rounded-full transition-colors z-10"
                >
                  <FaChevronLeft className="w-4 h-4" />
                </button>
              )}

              {/* Rendering content: Image or Video */}
              {filteredMedia[activeMediaIdx].type === 'video' && filteredMedia[activeMediaIdx].videoUrl ? (
                <div className="w-full aspect-video max-w-4xl bg-black border border-gray-800 shadow-2xl relative">
                  <iframe
                    title="Video Showcase"
                    src={filteredMedia[activeMediaIdx].videoUrl.replace('watch?v=', 'embed/')}
                    className="w-full h-full"
                    allowFullScreen
                  />
                </div>
              ) : (
                <motion.img
                  key={activeMediaIdx}
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.95, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  src={filteredMedia[activeMediaIdx].image?.url}
                  alt={filteredMedia[activeMediaIdx].title}
                  className="max-w-full max-h-full object-contain shadow-2xl"
                />
              )}

              {/* Next Button */}
              {activeMediaIdx < filteredMedia.length - 1 && (
                <button
                  onClick={() => setActiveMediaIdx(prev => prev + 1)}
                  className="absolute right-4 p-4 bg-white/5 hover:bg-white/10 text-white rounded-full transition-colors z-10"
                >
                  <FaChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Bottom Caption and Index details */}
            <div className="text-center text-gray-400 container-custom w-full max-w-xl text-xs space-y-2 border-t border-white/5 pt-4">
              {filteredMedia[activeMediaIdx].caption && (
                <p className="italic text-gray-300 font-light">
                  "{filteredMedia[activeMediaIdx].caption}"
                </p>
              )}
              <p className="text-[10px] uppercase tracking-widest text-secondary-500 font-semibold">
                Media {activeMediaIdx + 1} of {filteredMedia.length}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Gallery;
