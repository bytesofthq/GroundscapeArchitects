/**
 * About Page — Dynamic content loaded from the backend API
 */

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { useSelector } from 'react-redux';
import { 
  FaLightbulb, FaLeaf, FaStar, FaHandshake, 
  FaBuilding, FaClock, FaUsers, FaTrophy,
  FaQuoteLeft, FaCircle
} from 'react-icons/fa';
import api from '../../services/api';
import Loader from '../../components/common/Loader';

// Helper to resolve icon strings to components
const getIconComponent = (iconName) => {
  const icons = {
    FaLightbulb: <FaLightbulb className="w-8 h-8" />,
    FaLeaf: <FaLeaf className="w-8 h-8" />,
    FaStar: <FaStar className="w-8 h-8" />,
    FaHandshake: <FaHandshake className="w-8 h-8" />,
    FaBuilding: <FaBuilding className="w-8 h-8" />,
    FaClock: <FaClock className="w-8 h-8" />,
    FaUsers: <FaUsers className="w-8 h-8" />,
    FaTrophy: <FaTrophy className="w-8 h-8" />,
  };
  return icons[iconName] || <FaStar className="w-8 h-8" />;
};

const About = () => {
  const settings = useSelector((state) => state.settings.data);
  const [aboutData, setAboutData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAboutData = async () => {
      try {
        const { data } = await api.get('/about');
        setAboutData(data.data);
      } catch (error) {
        console.error('Error fetching about page content:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchAboutData();
  }, []);

  if (loading) {
    return <Loader />;
  }

  const data = aboutData || {};

  return (
    <>
      <Helmet>
        <title>{data.seoMeta?.title || `About Us | ${settings?.siteName || 'Groundscape Architects'}`}</title>
        <meta name="description" content={data.seoMeta?.description || 'Learn about Groundscape Architects, our mission, vision, core values, history, and the team behind our architectural masterpieces.'} />
        {data.seoMeta?.keywords && <meta name="keywords" content={data.seoMeta.keywords} />}
      </Helmet>

      {/* Page Hero Banner */}
      <div className="relative h-[50vh] md:h-[60vh] flex items-center justify-center overflow-hidden bg-dark">
        {data.coverImage?.url ? (
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40 transition-transform duration-1000 transform hover:scale-105"
            style={{ backgroundImage: `url(${data.coverImage.url})` }}
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-r from-primary-900 to-secondary-900 opacity-50" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent" />
        
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-accent text-secondary-300 italic text-xl md:text-2xl mb-4"
          >
            Our Story & Legacy
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight uppercase"
          >
            About Our Firm
          </motion.h1>
          <div className="w-20 h-0.5 bg-secondary-500 mx-auto mt-6" />
        </div>
      </div>

      {/* Section: Company Story */}
      <section className="py-20 md:py-28 bg-surface-light dark:bg-dark-100">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="font-accent text-lg text-secondary-500 dark:text-secondary-400 italic">Established Legacy</span>
              <h2 className="font-heading text-3xl md:text-4xl text-primary-500 dark:text-white uppercase tracking-tight font-bold">
                Shaping Spaces, <br />Elevating Lifestyles
              </h2>
              <div className="divider-left" />
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed font-light">
                {data.companyStory || 'Groundscape Architects is a premium architectural firm dedicated to pushing the boundaries of spatial experiences. We believe that outstanding architecture integrates functional constraints, cultural nuances, and sustainable solutions.'}
              </p>
              {data.history && (
                <p className="text-gray-500 dark:text-gray-400 leading-relaxed font-light text-sm">
                  {data.history}
                </p>
              )}
            </div>
            
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              {data.officeImages && data.officeImages.length > 0 ? (
                data.officeImages.slice(0, 2).map((img, i) => (
                  <div key={i} className="overflow-hidden aspect-[4/5] shadow-lg group">
                    <img 
                      src={img.url} 
                      alt={img.caption || 'Office Space'} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                ))
              ) : (
                <>
                  <div className="bg-gray-200 dark:bg-dark-50 aspect-[4/5] overflow-hidden group">
                    <div className="w-full h-full bg-primary-800/10 flex items-center justify-center text-primary-500/20 font-bold text-lg">Architecture</div>
                  </div>
                  <div className="bg-gray-200 dark:bg-dark-50 aspect-[4/5] mt-8 overflow-hidden group">
                    <div className="w-full h-full bg-secondary-800/10 flex items-center justify-center text-secondary-500/20 font-bold text-lg">Studio</div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Section: Mission & Vision */}
      <section className="py-20 bg-dark text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-5" style={{ backgroundImage: `url(${data.coverImage?.url})` }} />
        <div className="container-custom relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-4 border-l-2 border-secondary-500 pl-6 md:pl-8"
            >
              <h3 className="font-heading text-2xl uppercase tracking-wider text-secondary-400 font-semibold">Our Mission</h3>
              <p className="text-gray-300 font-light leading-relaxed text-lg">
                {data.mission || 'To deliver contextually responsive, sustainable, and visually arresting architectural projects that enhance community life and empower our clients.'}
              </p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-4 border-l-2 border-secondary-500 pl-6 md:pl-8"
            >
              <h3 className="font-heading text-2xl uppercase tracking-wider text-secondary-400 font-semibold">Our Vision</h3>
              <p className="text-gray-300 font-light leading-relaxed text-lg">
                {data.vision || 'To stand as an internationally recognized benchmark of architecture, designing landmarks that endure for generations.'}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section: Core Values */}
      {data.values && data.values.length > 0 && (
        <section className="py-20 md:py-28 bg-surface-light dark:bg-dark">
          <div className="container-custom">
            <div className="text-center mb-16">
              <span className="font-accent text-lg text-secondary-500 italic">The Principles We Stand By</span>
              <h2 className="font-heading text-3xl md:text-4xl text-primary-500 dark:text-white uppercase font-bold mt-2">Our Core Values</h2>
              <div className="divider mx-auto" />
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {data.values.map((val, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="bg-white dark:bg-dark-100 p-8 shadow-sm border border-gray-100 dark:border-gray-800 flex flex-col items-center text-center group hover:shadow-md transition-shadow"
                >
                  <div className="text-secondary-500 dark:text-secondary-400 mb-6 p-4 bg-secondary-500/5 group-hover:bg-secondary-500/10 rounded-full transition-colors">
                    {getIconComponent(val.icon)}
                  </div>
                  <h3 className="font-heading text-lg font-bold text-primary-500 dark:text-white mb-3 uppercase tracking-wider">
                    {val.title}
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400 font-light text-sm leading-relaxed">
                    {val.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Section: Achievements Stats */}
      {data.achievements && data.achievements.length > 0 && (
        <section className="py-16 bg-primary-500 dark:bg-primary-900 text-white">
          <div className="container-custom">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              {data.achievements.map((ach, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex justify-center text-secondary-300 mb-2">
                    {getIconComponent(ach.icon)}
                  </div>
                  <h4 className="font-heading text-4xl md:text-5xl font-extrabold tracking-tight">
                    {ach.number}
                  </h4>
                  <p className="font-body text-xs md:text-sm uppercase tracking-widest text-gray-200">
                    {ach.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Section: Founder's Message */}
      {data.founderMessage && (
        <section className="py-20 md:py-28 bg-surface-light dark:bg-dark-100 overflow-hidden">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {data.founderImage?.url && (
                <div className="lg:col-span-5 aspect-[3/4] overflow-hidden shadow-lg relative group">
                  <img 
                    src={data.founderImage.url} 
                    alt={data.founderName || 'Founder'} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-dark/60 backdrop-blur-sm p-6 text-white text-center">
                    <h4 className="font-heading text-lg font-bold uppercase">{data.founderName}</h4>
                    <p className="text-xs text-secondary-400 font-light mt-1">{data.founderDesignation}</p>
                  </div>
                </div>
              )}
              
              <div className={`${data.founderImage?.url ? 'lg:col-span-7' : 'lg:col-span-12'} space-y-6 lg:pl-6`}>
                <span className="font-accent text-lg text-secondary-500 italic">Leader's Perspective</span>
                <h2 className="font-heading text-3xl text-primary-500 dark:text-white uppercase font-bold">Message from Principal</h2>
                <div className="divider-left" />
                
                <div className="relative">
                  <FaQuoteLeft className="absolute -top-6 -left-6 text-gray-200 dark:text-gray-800 text-5xl opacity-40 z-0" />
                  <p className="relative z-10 text-gray-600 dark:text-gray-300 leading-relaxed font-light italic text-lg pl-2">
                    "{data.founderMessage}"
                  </p>
                </div>
                
                {!data.founderImage?.url && (
                  <div className="pt-4">
                    <h4 className="font-heading text-lg font-bold text-primary-500 dark:text-white uppercase">{data.founderName}</h4>
                    <p className="text-sm text-secondary-500 dark:text-secondary-400 italic">{data.founderDesignation}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Section: History Timeline */}
      {data.timeline && data.timeline.length > 0 && (
        <section className="py-20 md:py-28 bg-white dark:bg-dark">
          <div className="container-custom">
            <div className="text-center mb-16">
              <span className="font-accent text-lg text-secondary-500 italic">Our Journey Over Time</span>
              <h2 className="font-heading text-3xl md:text-4xl text-primary-500 dark:text-white uppercase font-bold mt-2">Chronological History</h2>
              <div className="divider mx-auto" />
            </div>
            
            <div className="relative border-l border-gray-200 dark:border-gray-800 md:border-l-0 md:before:absolute md:before:left-1/2 md:before:top-0 md:before:bottom-0 md:before:w-px md:before:bg-gray-200 dark:md:before:bg-gray-800 max-w-4xl mx-auto space-y-12">
              {data.timeline.map((item, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className={`relative md:w-1/2 md:pl-8 md:pr-0 pl-8 ${
                      isEven ? 'md:left-0 md:text-right md:pl-0 md:pr-8' : 'md:left-1/2'
                    }`}
                  >
                    {/* Circle marker */}
                    <span className="absolute left-0 top-1.5 md:left-auto md:right-0 md:translate-x-1/2 md:top-2 text-secondary-500 flex items-center justify-center bg-white dark:bg-dark p-0.5 rounded-full z-10">
                      <FaCircle className="w-3.5 h-3.5" />
                    </span>
                    
                    <div className="bg-surface-light dark:bg-dark-100 p-6 rounded-sm border border-gray-100 dark:border-gray-800 shadow-sm inline-block text-left w-full">
                      <span className="font-heading text-2xl font-bold text-secondary-500 mb-2 block">{item.year}</span>
                      <h3 className="font-heading text-lg font-bold text-primary-500 dark:text-white mb-2 uppercase">{item.title}</h3>
                      <p className="text-gray-500 dark:text-gray-400 font-light text-sm leading-relaxed">{item.description}</p>
                      {item.image?.url && (
                        <div className="mt-4 overflow-hidden aspect-video shadow-sm">
                          <img src={item.image.url} alt={item.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default About;
