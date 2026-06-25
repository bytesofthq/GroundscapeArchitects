/**
 * Testimonials Page — Displays client reviews and endorsements with star ratings and video reviews
 */

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { useSelector } from 'react-redux';
import { FaQuoteLeft, FaStar, FaVideo, FaTimes } from 'react-icons/fa';
import api from '../../services/api';
import Loader from '../../components/common/Loader';

const Testimonials = () => {
  const settings = useSelector((state) => state.settings.data);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Video Player Modal State
  const [activeVideoUrl, setActiveVideoUrl] = useState(null);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const { data } = await api.get('/testimonials?isActive=true&sort=order');
        setReviews(data.data || []);
      } catch (err) {
        console.error('Error fetching testimonials:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchReviews();
  }, []);

  if (loading) {
    return <Loader />;
  }

  // Helper to render star rating
  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <FaStar 
        key={i} 
        className={`w-3.5 h-3.5 ${i < rating ? 'text-yellow-500' : 'text-gray-200 dark:text-gray-800'}`} 
      />
    ));
  };

  return (
    <>
      <Helmet>
        <title>Client Testimonials | {settings?.siteName || 'Groundscape Architects'}</title>
        <meta name="description" content="Discover client reviews and testimonials about our high-quality construction, residential architectural plans, and project management services." />
      </Helmet>

      {/* Page Hero Header */}
      <div className="relative h-[45vh] flex items-center justify-center bg-dark overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-25" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1541746972996-4e0b0f43e01a?auto=format&fit=crop&q=80&w=1200)' }} />
        <div className="absolute inset-0 bg-gradient-to-t from-dark to-transparent" />
        <div className="relative z-10 text-center px-4">
          <p className="font-accent text-secondary-300 italic text-lg md:text-xl mb-2">Endorsements & Trust</p>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold text-white uppercase tracking-tight">Testimonials</h1>
          <div className="w-16 h-0.5 bg-secondary-500 mx-auto mt-4" />
        </div>
      </div>

      {/* Reviews Grid Section */}
      <section className="py-20 md:py-28 bg-white dark:bg-dark">
        <div className="container-custom">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <span className="font-accent text-lg text-secondary-500 italic">Client Satisfaction</span>
            <h2 className="font-heading text-3xl md:text-4xl text-primary-500 dark:text-white uppercase font-bold mt-2">What Our Clients Say</h2>
            <div className="divider mx-auto" />
            <p className="text-gray-500 dark:text-gray-400 font-light text-sm">
              We design and construct spaces that resonate with users. Here are reviews from some of our valued homeowners and corporate clients.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.map((item, idx) => (
              <motion.div
                key={item._id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.05 }}
                className="bg-surface-light dark:bg-dark-100 p-8 border border-gray-150 dark:border-gray-800 shadow-sm relative flex flex-col justify-between group hover:shadow-md transition-shadow"
              >
                <div>
                  {/* Quote icon & Star Rating */}
                  <div className="flex justify-between items-start mb-6">
                    <FaQuoteLeft className="text-secondary-400 text-3xl opacity-20" />
                    <div className="flex gap-1">
                      {renderStars(item.rating)}
                    </div>
                  </div>

                  {/* Feedback Text */}
                  <p className="text-gray-600 dark:text-gray-350 leading-relaxed font-light text-sm italic mb-6">
                    "{item.review}"
                  </p>
                </div>

                {/* Profile Card Footer */}
                <div className="flex justify-between items-center pt-5 border-t border-gray-200 dark:border-gray-800/80">
                  <div className="flex gap-3 items-center">
                    <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200 dark:bg-dark-50 shadow-sm flex-shrink-0">
                      {item.photo?.url ? (
                        <img src={item.photo.url} alt={item.name} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full bg-primary-500/5 flex items-center justify-center font-bold text-primary-500 text-xs">{item.name.charAt(0)}</div>
                      )}
                    </div>
                    <div>
                      <h4 className="font-heading text-sm font-bold text-primary-500 dark:text-white uppercase leading-tight">{item.name}</h4>
                      <p className="text-[10px] uppercase tracking-wider text-secondary-500 font-semibold mt-0.5">
                        {item.designation} {item.company && `at ${item.company}`}
                      </p>
                    </div>
                  </div>

                  {/* Play Video button (if any video review) */}
                  {item.videoReview && (
                    <button
                      onClick={() => setActiveVideoUrl(item.videoReview)}
                      className="p-2.5 bg-secondary-500/5 text-secondary-500 hover:bg-secondary-500 hover:text-white transition-all rounded-full"
                      aria-label="Play video testimonial"
                    >
                      <FaVideo className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Modal Overlay */}
      {activeVideoUrl && (
        <div 
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={() => setActiveVideoUrl(null)}
        >
          <div className="relative w-full max-w-3xl aspect-video bg-black shadow-2xl border border-gray-800" onClick={(e) => e.stopPropagation()}>
            <button 
              onClick={() => setActiveVideoUrl(null)}
              className="absolute -top-12 right-0 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors flex items-center gap-1.5 text-xs uppercase font-semibold"
            >
              <FaTimes /> Close
            </button>
            <iframe
              title="Video Review Player"
              src={activeVideoUrl.replace('watch?v=', 'embed/')}
              className="w-full h-full"
              allowFullScreen
              autoPlay
            />
          </div>
        </div>
      )}
    </>
  );
};

export default Testimonials;
