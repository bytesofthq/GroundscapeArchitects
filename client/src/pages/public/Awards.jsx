/**
 * Awards Page — Lists all active awards and recognitions in chronological timeline layout
 */

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { useSelector } from 'react-redux';
import { FaTrophy, FaCalendarAlt, FaBuilding, FaAward } from 'react-icons/fa';
import api from '../../services/api';
import Loader from '../../components/common/Loader';

const Awards = () => {
  const settings = useSelector((state) => state.settings.data);
  const [awards, setAwards] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAwards = async () => {
      try {
        const { data } = await api.get('/awards?isActive=true&sort=-year');
        setAwards(data.data || []);
      } catch (err) {
        console.error('Error fetching awards:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAwards();
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <>
      <Helmet>
        <title>Awards & Recognitions | {settings?.siteName || 'Groundscape Architects'}</title>
        <meta name="description" content="Discover the awards, trophies, and certifications won by Groundscape Architects for design, innovation, and sustainability." />
      </Helmet>

      {/* Page Hero Header */}
      <div className="relative h-[45vh] flex items-center justify-center bg-dark overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-25" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&q=80&w=1200)' }} />
        <div className="absolute inset-0 bg-gradient-to-t from-dark to-transparent" />
        <div className="relative z-10 text-center px-4">
          <p className="font-accent text-secondary-300 italic text-lg md:text-xl mb-2">Excellence & Standards</p>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold text-white uppercase tracking-tight">Awards</h1>
          <div className="w-16 h-0.5 bg-secondary-500 mx-auto mt-4" />
        </div>
      </div>

      {/* Timeline Section */}
      <section className="py-20 md:py-28 bg-white dark:bg-dark">
        <div className="container-custom">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <span className="font-accent text-lg text-secondary-500 italic">Honors & Accolades</span>
            <h2 className="font-heading text-3xl md:text-4xl text-primary-500 dark:text-white uppercase font-bold mt-2">Recognized Excellence</h2>
            <div className="divider mx-auto" />
            <p className="text-gray-500 dark:text-gray-400 font-light text-sm">
              Our commitment to outstanding architectural designs, ecological construction methods, and technical innovation has been recognized by elite national and global organizations.
            </p>
          </div>

          {awards.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 dark:text-gray-400">Awards are currently being loaded. Check back soon.</p>
            </div>
          ) : (
            <div className="relative border-l border-gray-200 dark:border-gray-800 ml-4 md:ml-8 pl-8 md:pl-12 space-y-12 max-w-3xl mx-auto">
              {awards.map((award, idx) => (
                <motion.div
                  key={award._id}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.05 }}
                  className="relative group"
                >
                  {/* Icon Timeline circle */}
                  <span className="absolute -left-[50px] md:-left-[66px] top-1.5 w-9 h-9 rounded-full bg-secondary-500/10 border border-secondary-500 flex items-center justify-center text-secondary-500 shadow-sm z-10 bg-white dark:bg-dark group-hover:bg-secondary-500 group-hover:text-white transition-colors duration-300">
                    <FaTrophy className="w-3.5 h-3.5" />
                  </span>

                  {/* Card content */}
                  <div className="bg-surface-light dark:bg-dark-100 p-6 sm:p-8 border border-gray-150 dark:border-gray-800 shadow-sm flex flex-col md:flex-row gap-6 items-center">
                    
                    {/* Certificate Thumb */}
                    {award.certificateImage?.url && (
                      <div className="w-24 h-24 bg-white dark:bg-dark border border-gray-200 dark:border-gray-850 p-1 flex-shrink-0 shadow-sm overflow-hidden select-none">
                        <img 
                          src={award.certificateImage.url} 
                          alt={award.name} 
                          className="w-full h-full object-contain hover:scale-105 transition-transform duration-350"
                        />
                      </div>
                    )}

                    {/* Metadata */}
                    <div className="space-y-2 flex-1">
                      <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-secondary-500 dark:text-secondary-400">
                        <span className="flex items-center gap-1.5 uppercase tracking-wider">
                          <FaCalendarAlt className="text-[10px]" /> {award.year}
                        </span>
                        <span className="text-gray-300 font-light hidden sm:inline">&bull;</span>
                        <span className="flex items-center gap-1.5 uppercase tracking-wider">
                          <FaBuilding className="text-[10px]" /> {award.organization}
                        </span>
                      </div>
                      
                      <h3 className="font-heading text-lg font-bold text-primary-500 dark:text-white uppercase leading-tight tracking-wide">
                        {award.name}
                      </h3>
                      
                      {award.description && (
                        <p className="text-gray-500 dark:text-gray-400 font-light text-xs sm:text-sm leading-relaxed pt-1">
                          {award.description}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Awards;
