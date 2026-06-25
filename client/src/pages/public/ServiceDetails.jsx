/**
 * Service Details Page — Dynamic service details with benefits, steps, FAQs and side navigation
 */

import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { useSelector } from 'react-redux';
import { 
  FaArrowLeft, FaCheck, FaChevronDown, FaPhoneAlt, 
  FaEnvelope, FaDraftingCompass, FaPlus, FaMinus 
} from 'react-icons/fa';
import api from '../../services/api';
import Loader from '../../components/common/Loader';

const ServiceDetails = () => {
  const { slug } = useParams();
  const settings = useSelector((state) => state.settings.data);
  const [service, setService] = useState(null);
  const [allServices, setAllServices] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // FAQs Accordion State
  const [openFaqIdx, setOpenFaqIdx] = useState(null);

  useEffect(() => {
    const fetchServiceDetails = async () => {
      setLoading(true);
      try {
        const [detailRes, listRes] = await Promise.all([
          api.get(`/services/slug/${slug}`),
          api.get('/services?isActive=true&sort=order'),
        ]);
        setService(detailRes.data.data);
        setAllServices((listRes.data.data || []).filter(item => item.slug !== slug));
      } catch (err) {
        console.error('Error fetching service details:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchServiceDetails();
  }, [slug]);

  if (loading) {
    return <Loader />;
  }

  if (!service) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-surface-light dark:bg-dark py-20">
        <h2 className="font-heading text-2xl uppercase text-primary-500 dark:text-white font-bold mb-4">Service Not Found</h2>
        <Link to="/services" className="btn-primary btn-sm flex items-center gap-2">
          <FaArrowLeft /> Back to Services
        </Link>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{service.seoMeta?.title || `${service.title} | Services | ${settings?.siteName || 'Groundscape Architects'}`}</title>
        <meta name="description" content={service.seoMeta?.description || service.shortDescription || `Detailed look at our ${service.title} service.`} />
        {service.seoMeta?.keywords && <meta name="keywords" content={service.seoMeta.keywords} />}
      </Helmet>

      {/* Hero Page Header */}
      <div className="relative h-[45vh] flex items-center justify-center bg-dark overflow-hidden">
        {service.image?.url ? (
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30" 
            style={{ backgroundImage: `url(${service.image.url})` }}
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-r from-primary-900 to-secondary-900 opacity-40" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-dark to-transparent" />
        <div className="relative z-10 text-center px-4 max-w-3xl">
          <Link to="/services" className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-secondary-300 hover:text-white transition-colors mb-4">
            <FaArrowLeft className="text-[10px]" /> Back to Services
          </Link>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold text-white uppercase tracking-tight leading-tight">
            {service.title}
          </h1>
          <div className="w-16 h-0.5 bg-secondary-500 mx-auto mt-4" />
        </div>
      </div>

      {/* Main Content Layout */}
      <section className="py-20 bg-white dark:bg-dark">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Column: Details */}
            <div className="lg:col-span-8 space-y-12">
              {/* Detailed Description */}
              <div className="space-y-6">
                <h2 className="font-heading text-2xl md:text-3xl text-primary-500 dark:text-white uppercase font-bold tracking-tight">
                  Service Overview
                </h2>
                <div className="w-16 h-0.5 bg-secondary-500" />
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed font-light text-base whitespace-pre-line">
                  {service.description || service.shortDescription}
                </p>
              </div>

              {/* Benefits Section */}
              {service.benefits && service.benefits.length > 0 && (
                <div className="space-y-6 pt-6 border-t border-gray-100 dark:border-gray-800">
                  <h3 className="font-heading text-xl uppercase font-bold text-primary-500 dark:text-white tracking-wide">
                    Key Project Benefits
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4">
                    {service.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex gap-4 p-5 bg-surface-light dark:bg-dark-100 border border-gray-150 dark:border-gray-800">
                        <div className="text-secondary-500 mt-1 flex-shrink-0">
                          <FaCheck className="w-4 h-4" />
                        </div>
                        <div className="space-y-1">
                          <h4 className="font-heading text-sm font-bold text-primary-500 dark:text-white uppercase tracking-wider">
                            {benefit.title}
                          </h4>
                          <p className="text-gray-500 dark:text-gray-400 font-light text-xs leading-relaxed">
                            {benefit.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Process Section */}
              {service.process && service.process.length > 0 && (
                <div className="space-y-6 pt-10 border-t border-gray-100 dark:border-gray-800">
                  <h3 className="font-heading text-xl uppercase font-bold text-primary-500 dark:text-white tracking-wide">
                    Our Execution Steps
                  </h3>
                  <div className="relative border-l border-gray-200 dark:border-gray-800 ml-4 pl-8 space-y-8 mt-6">
                    {service.process.sort((a,b) => (a.step || 0) - (b.step || 0)).map((step, idx) => (
                      <div key={idx} className="relative">
                        {/* Step Marker */}
                        <span className="absolute -left-12 top-1 w-8 h-8 rounded-full bg-secondary-500 text-white flex items-center justify-center font-heading font-bold text-xs shadow-sm">
                          {step.step || (idx + 1)}
                        </span>
                        <h4 className="font-heading text-base font-bold text-primary-500 dark:text-white uppercase tracking-wide">
                          {step.title}
                        </h4>
                        <p className="text-gray-500 dark:text-gray-400 font-light text-sm mt-1 leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* FAQs Accordion Section */}
              {service.faqs && service.faqs.length > 0 && (
                <div className="space-y-6 pt-10 border-t border-gray-100 dark:border-gray-800">
                  <h3 className="font-heading text-xl uppercase font-bold text-primary-500 dark:text-white tracking-wide">
                    Frequently Asked Questions
                  </h3>
                  <div className="space-y-4 mt-6">
                    {service.faqs.map((faq, idx) => {
                      const isOpen = openFaqIdx === idx;
                      return (
                        <div key={idx} className="border border-gray-150 dark:border-gray-800">
                          <button
                            onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                            className="w-full flex items-center justify-between p-5 text-left bg-surface-light dark:bg-dark-100 font-heading text-sm font-semibold text-primary-500 dark:text-white uppercase tracking-wider"
                          >
                            <span>{faq.question}</span>
                            {isOpen ? <FaMinus className="w-3.5 h-3.5 text-secondary-500" /> : <FaPlus className="w-3.5 h-3.5 text-secondary-500" />}
                          </button>
                          <AnimatePresence>
                            {isOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3 }}
                                className="overflow-hidden"
                              >
                                <div className="p-5 border-t border-gray-100 dark:border-gray-800 font-body text-sm font-light text-gray-500 dark:text-gray-400 leading-relaxed bg-white dark:bg-dark">
                                  {faq.answer}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

            </div>

            {/* Right Column: Sidebar */}
            <div className="lg:col-span-4 space-y-8">
              
              {/* Other Services Navigation List */}
              {allServices.length > 0 && (
                <div className="bg-surface-light dark:bg-dark-100 border border-gray-150 dark:border-gray-800 p-6">
                  <h4 className="font-heading text-sm uppercase tracking-widest text-primary-500 dark:text-white font-bold mb-4 pb-3 border-b border-gray-200 dark:border-gray-800">
                    Our Services
                  </h4>
                  <div className="space-y-2">
                    {allServices.map((item) => (
                      <Link
                        key={item._id}
                        to={`/services/${item.slug}`}
                        className="flex items-center justify-between p-3.5 bg-white dark:bg-dark border border-gray-100 dark:border-gray-850 hover:border-secondary-500 text-xs tracking-wider uppercase font-medium transition-all group"
                      >
                        <span className="text-gray-700 dark:text-gray-300 group-hover:text-primary-500 dark:group-hover:text-white">
                          {item.title}
                        </span>
                        <FaChevronDown className="w-3 h-3 text-secondary-400 -rotate-90 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Sidebar Action Contact Box */}
              <div className="bg-primary-500 dark:bg-primary-900 text-white p-8 relative overflow-hidden text-center shadow-lg">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-600 to-secondary-900 opacity-20" />
                <div className="relative z-10 space-y-6">
                  <FaPhoneAlt className="w-10 h-10 mx-auto text-secondary-300" />
                  <h3 className="font-heading text-lg font-bold uppercase tracking-wide">
                    Need consultation?
                  </h3>
                  <p className="text-gray-200 font-light text-xs leading-relaxed">
                    Arrange a discovery meeting with our principal architect to review site possibilities and program needs.
                  </p>
                  
                  <div className="space-y-3 pt-4 border-t border-white/10 text-left text-xs text-gray-200">
                    {settings?.contactInfo?.phone && (
                      <div className="flex items-center gap-3">
                        <FaPhoneAlt className="text-secondary-300 text-[10px]" />
                        <span>{settings.contactInfo.phone}</span>
                      </div>
                    )}
                    {settings?.contactInfo?.email && (
                      <div className="flex items-center gap-3">
                        <FaEnvelope className="text-secondary-300 text-[10px]" />
                        <span className="break-all">{settings.contactInfo.email}</span>
                      </div>
                    )}
                  </div>

                  <div className="pt-2">
                    <Link to="/contact" className="btn-white btn-sm w-full">
                      Discuss Project
                    </Link>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default ServiceDetails;
