/**
 * FAQ Page — Interactive frequently asked questions categorized with search filters
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { useSelector } from 'react-redux';
import { FaSearch, FaPlus, FaMinus, FaQuestionCircle, FaChevronRight } from 'react-icons/fa';
import api from '../../services/api';
import Loader from '../../components/common/Loader';

const FAQ = () => {
  const settings = useSelector((state) => state.settings.data);
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);

  // States
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [openFaqId, setOpenFaqId] = useState(null);

  useEffect(() => {
    const fetchFaqs = async () => {
      try {
        const { data } = await api.get('/faqs?isActive=true&sort=order');
        setFaqs(data.data || []);
      } catch (err) {
        console.error('Error fetching FAQs:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchFaqs();
  }, []);

  if (loading) {
    return <Loader />;
  }

  // Get unique categories from currently loaded FAQs
  const categories = Array.from(new Set(faqs.map(f => f.category || 'general')));

  // Filtered FAQs list based on category & search term
  const filteredFaqs = faqs.filter((faq) => {
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    const matchesSearch = 
      faq.question.toLowerCase().includes(search.toLowerCase()) ||
      faq.answer.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <Helmet>
        <title>Help & FAQ | {settings?.siteName || 'Groundscape Architects'}</title>
        <meta name="description" content="Find answers to common questions about architectural consulting, project timelines, materials selection, and builder supervision services." />
      </Helmet>

      {/* Page Hero Header */}
      <div className="relative h-[45vh] flex items-center justify-center bg-dark overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-25" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&q=80&w=1200)' }} />
        <div className="absolute inset-0 bg-gradient-to-t from-dark to-transparent" />
        <div className="relative z-10 text-center px-4">
          <p className="font-accent text-secondary-300 italic text-lg md:text-xl mb-2">Answers & Support</p>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold text-white uppercase tracking-tight">FAQ</h1>
          <div className="w-16 h-0.5 bg-secondary-500 mx-auto mt-4" />
        </div>
      </div>

      {/* Main FAQ Section */}
      <section className="py-20 md:py-28 bg-white dark:bg-dark">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Sidebar: Categories list */}
            <div className="lg:col-span-3 space-y-6">
              
              {/* Search Widget */}
              <div className="bg-surface-light dark:bg-dark-100 border border-gray-150 dark:border-gray-800 p-6">
                <h4 className="font-heading text-xs uppercase tracking-widest text-primary-500 dark:text-white font-bold mb-4">
                  Search FAQs
                </h4>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search query..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 text-xs bg-white dark:bg-dark border border-gray-200 dark:border-gray-700 text-dark dark:text-white focus:outline-none focus:border-primary-500"
                  />
                  <FaSearch className="absolute left-3.5 top-3.5 text-gray-400 text-xs" />
                </div>
              </div>

              {/* Categories Widget */}
              {categories.length > 0 && (
                <div className="bg-surface-light dark:bg-dark-100 border border-gray-150 dark:border-gray-800 p-6">
                  <h4 className="font-heading text-xs uppercase tracking-widest text-primary-500 dark:text-white font-bold mb-4 pb-2 border-b border-gray-200 dark:border-gray-800">
                    Topic Categories
                  </h4>
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() => { setSelectedCategory('all'); setOpenFaqId(null); }}
                      className={`text-left text-xs uppercase tracking-wider py-1 font-semibold transition-colors flex justify-between items-center group ${
                        selectedCategory === 'all'
                          ? 'text-secondary-500 font-bold'
                          : 'text-gray-600 dark:text-gray-400 hover:text-primary-500'
                      }`}
                    >
                      <span>All Topics</span>
                      <FaChevronRight className="w-2 h-2 text-gray-400 group-hover:translate-x-1 transition-transform" />
                    </button>
                    {categories.map((cat, i) => (
                      <button
                        key={i}
                        onClick={() => { setSelectedCategory(cat); setOpenFaqId(null); }}
                        className={`text-left text-xs uppercase tracking-wider py-1 font-semibold transition-colors flex justify-between items-center group ${
                          selectedCategory === cat
                            ? 'text-secondary-500 font-bold'
                            : 'text-gray-600 dark:text-gray-400 hover:text-primary-500'
                        }`}
                      >
                        <span>{cat}</span>
                        <FaChevronRight className="w-2 h-2 text-gray-400 group-hover:translate-x-1 transition-transform" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

            </div>

            {/* Right Column: FAQs Accordion Grid */}
            <div className="lg:col-span-9 space-y-6">
              
              {filteredFaqs.length === 0 ? (
                <div className="text-center py-12 bg-surface-light dark:bg-dark-100 p-8 border border-gray-150 dark:border-gray-850">
                  <FaQuestionCircle className="w-12 h-12 mx-auto text-secondary-400 opacity-50 mb-4" />
                  <h3 className="font-heading text-lg font-bold text-primary-500 dark:text-white uppercase">No FAQs Found</h3>
                  <p className="text-gray-500 dark:text-gray-400 font-light text-xs mt-2">
                    Your search term did not match any questions or answers in this section. Please adjust your keywords.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredFaqs.map((faq) => {
                    const isOpen = openFaqId === faq._id;
                    return (
                      <div 
                        key={faq._id}
                        className="border border-gray-150 dark:border-gray-800"
                      >
                        {/* Question Header */}
                        <button
                          onClick={() => setOpenFaqId(isOpen ? null : faq._id)}
                          className="w-full flex items-center justify-between p-6 text-left bg-surface-light dark:bg-dark-100 font-heading text-sm sm:text-base font-bold text-primary-500 dark:text-white uppercase tracking-wider hover:bg-gray-100 dark:hover:bg-dark-50 transition-colors"
                        >
                          <span className="pr-4">{faq.question}</span>
                          {isOpen ? (
                            <FaMinus className="w-3.5 h-3.5 text-secondary-500 flex-shrink-0" />
                          ) : (
                            <FaPlus className="w-3.5 h-3.5 text-secondary-500 flex-shrink-0" />
                          )}
                        </button>

                        {/* Answer Details */}
                        <AnimatePresence>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                              className="overflow-hidden"
                            >
                              <div className="p-6 border-t border-gray-150 dark:border-gray-800 text-gray-500 dark:text-gray-400 font-body font-light text-sm leading-relaxed whitespace-pre-line bg-white dark:bg-dark">
                                {faq.answer}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              )}

            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default FAQ;
