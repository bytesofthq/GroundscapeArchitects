/**
 * Project Details Page — Dynamic project details with Specs, Narrative, Gallery & Lightbox
 */

import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { useSelector } from 'react-redux';
import { 
  FaMapMarkerAlt, FaUser, FaCalendarAlt, FaRulerCombined, 
  FaChevronRight, FaTimes, FaExpand, FaBuilding, FaArrowLeft
} from 'react-icons/fa';
import api from '../../services/api';
import Loader from '../../components/common/Loader';

const ProjectDetails = () => {
  const { slug } = useParams();
  const settings = useSelector((state) => state.settings.data);
  const [project, setProject] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Lightbox State
  const [activeImageIndex, setActiveImageIndex] = useState(null);

  useEffect(() => {
    const fetchProjectDetails = async () => {
      setLoading(true);
      try {
        const { data } = await api.get(`/projects/slug/${slug}`);
        const proj = data.data;
        setProject(proj);
        
        // Fetch related projects in same category
        if (proj?.category?._id) {
          const relRes = await api.get(`/projects?publishStatus=published&category=${proj.category._id}&limit=3`);
          // Filter out current project
          const filtered = (relRes.data.data || []).filter(item => item._id !== proj._id);
          setRelated(filtered);
        }
      } catch (err) {
        console.error('Error fetching project details:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProjectDetails();
  }, [slug]);

  if (loading) {
    return <Loader />;
  }

  if (!project) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-surface-light dark:bg-dark py-20">
        <h2 className="font-heading text-2xl uppercase text-primary-500 dark:text-white font-bold mb-4">Project Not Found</h2>
        <Link to="/projects" className="btn-primary btn-sm flex items-center gap-2">
          <FaArrowLeft /> Back to Portfolio
        </Link>
      </div>
    );
  }

  // Combine cover image and gallery images for lightbox references
  const allImages = [];
  if (project.coverImage?.url) allImages.push(project.coverImage.url);
  if (project.gallery && project.gallery.length > 0) {
    project.gallery.forEach(img => {
      if (img.url && img.url !== project.coverImage?.url) allImages.push(img.url);
    });
  }

  return (
    <>
      <Helmet>
        <title>{project.seoMeta?.title || `${project.title} | Portfolio | ${settings?.siteName || 'Groundscape Architects'}`}</title>
        <meta name="description" content={project.seoMeta?.description || project.overview || `Detailed view of our project ${project.title}.`} />
        {project.seoMeta?.keywords && <meta name="keywords" content={project.seoMeta.keywords} />}
      </Helmet>

      {/* Hero Banner with Specs */}
      <div className="relative h-[65vh] md:h-[80vh] flex items-end bg-dark overflow-hidden">
        {project.coverImage?.url ? (
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40 transition-transform duration-1000 transform hover:scale-103"
            style={{ backgroundImage: `url(${project.coverImage.url})` }}
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-r from-primary-900 to-secondary-900 opacity-50" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/40 to-transparent" />

        <div className="relative z-10 w-full pb-12 md:pb-16">
          <div className="container-custom">
            <div className="max-w-4xl space-y-4">
              <Link to="/projects" className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-secondary-300 hover:text-white transition-colors mb-2">
                <FaArrowLeft className="text-[10px]" /> Back to Portfolio
              </Link>
              <span className="block text-xs uppercase tracking-[0.25em] font-semibold text-secondary-400">
                {project.category?.name || 'Architecture Project'}
              </span>
              <h1 className="font-heading text-3xl sm:text-4xl md:text-6xl font-bold text-white uppercase tracking-tight leading-tight">
                {project.title}
              </h1>
              
              {/* Specs Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 pt-6 border-t border-white/10 mt-8">
                {project.location && (
                  <div className="space-y-1">
                    <span className="block text-[10px] uppercase tracking-widest text-gray-400 font-medium">Location</span>
                    <span className="text-white text-sm md:text-base font-light flex items-center gap-1.5">
                      <FaMapMarkerAlt className="text-secondary-400 text-xs" /> {project.location}
                    </span>
                  </div>
                )}
                {project.client && (
                  <div className="space-y-1">
                    <span className="block text-[10px] uppercase tracking-widest text-gray-400 font-medium">Client</span>
                    <span className="text-white text-sm md:text-base font-light flex items-center gap-1.5">
                      <FaUser className="text-secondary-400 text-xs" /> {project.client}
                    </span>
                  </div>
                )}
                {project.completionDate && (
                  <div className="space-y-1">
                    <span className="block text-[10px] uppercase tracking-widest text-gray-400 font-medium">Completion Year</span>
                    <span className="text-white text-sm md:text-base font-light flex items-center gap-1.5">
                      <FaCalendarAlt className="text-secondary-400 text-xs" /> {new Date(project.completionDate).getFullYear()}
                    </span>
                  </div>
                )}
                {project.area && (
                  <div className="space-y-1">
                    <span className="block text-[10px] uppercase tracking-widest text-gray-400 font-medium">Area</span>
                    <span className="text-white text-sm md:text-base font-light flex items-center gap-1.5">
                      <FaRulerCombined className="text-secondary-400 text-xs" /> {project.area}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section: Narrative Overview */}
      <section className="py-20 md:py-24 bg-surface-light dark:bg-dark-100">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <span className="font-accent text-lg text-secondary-500 italic">Project Architecture</span>
              <h2 className="font-heading text-2xl md:text-3xl text-primary-500 dark:text-white uppercase font-bold mt-2">Design Concept</h2>
              <div className="divider-left" />
              {project.architect && (
                <div className="mt-6 p-4 bg-white dark:bg-dark border border-gray-150 dark:border-gray-800">
                  <span className="block text-[10px] uppercase tracking-widest text-gray-400 font-semibold mb-1">Lead Architect</span>
                  <p className="font-heading font-medium text-primary-500 dark:text-white text-sm uppercase">{project.architect}</p>
                </div>
              )}
            </div>

            <div className="lg:col-span-8 space-y-8 text-gray-600 dark:text-gray-300 leading-relaxed font-light">
              <div>
                <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-primary-500 dark:text-secondary-400 mb-3">Project Brief</h3>
                <p>{project.overview || project.description}</p>
              </div>

              {project.challenge && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-gray-200 dark:border-gray-800">
                  <div>
                    <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-red-500 dark:text-red-400 mb-3">The Challenge</h4>
                    <p className="text-sm font-light leading-relaxed">{project.challenge}</p>
                  </div>
                  {project.solution && (
                    <div>
                      <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-green-600 dark:text-green-400 mb-3">The Solution</h4>
                      <p className="text-sm font-light leading-relaxed">{project.solution}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Section: Interactive Gallery */}
      {allImages.length > 0 && (
        <section className="py-20 md:py-28 bg-white dark:bg-dark">
          <div className="container-custom">
            <div className="text-center mb-12">
              <span className="font-accent text-lg text-secondary-500 italic">Visual Showcase</span>
              <h2 className="font-heading text-3xl text-primary-500 dark:text-white uppercase font-bold mt-2">Project Gallery</h2>
              <div className="divider mx-auto" />
            </div>

            {/* Masonry-like Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {allImages.map((imgUrl, index) => (
                <motion.div 
                  key={index}
                  whileHover={{ y: -5 }}
                  className="relative overflow-hidden aspect-[4/3] bg-gray-150 dark:bg-dark-50 cursor-pointer shadow-sm group"
                  onClick={() => setActiveImageIndex(index)}
                >
                  <img src={imgUrl} alt={`${project.title} Gallery ${index}`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
                    <span className="text-white p-3 bg-primary-500/20 backdrop-blur-md rounded-full border border-white/20">
                      <FaExpand className="w-4 h-4" />
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Section: Floor Plans */}
      {project.floorPlans && project.floorPlans.length > 0 && (
        <section className="py-20 bg-surface-light dark:bg-dark-100">
          <div className="container-custom">
            <div className="text-center mb-12">
              <span className="font-accent text-lg text-secondary-500 italic">Technical Blueprints</span>
              <h2 className="font-heading text-3xl text-primary-500 dark:text-white uppercase font-bold mt-2">Floor Plans & Drawings</h2>
              <div className="divider mx-auto" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {project.floorPlans.map((plan, index) => (
                <div key={index} className="bg-white dark:bg-dark p-6 border border-gray-150 dark:border-gray-800 shadow-sm text-center">
                  <div className="overflow-hidden aspect-[4/3] bg-gray-50 border border-gray-100 dark:border-gray-850 p-2 cursor-pointer" onClick={() => {
                    // Open floor plan in full screen or add to lightbox array dynamically
                    const idx = allImages.indexOf(plan.url);
                    if (idx !== -1) setActiveImageIndex(idx);
                    else {
                      // Append floor plan and open it
                      allImages.push(plan.url);
                      setActiveImageIndex(allImages.length - 1);
                    }
                  }}>
                    <img src={plan.url} alt={plan.caption || `Floor Plan ${index + 1}`} className="w-full h-full object-contain mix-blend-multiply dark:mix-blend-normal hover:scale-103 transition-transform" />
                  </div>
                  <p className="text-xs uppercase tracking-widest text-gray-500 dark:text-gray-400 mt-4 font-semibold">
                    {plan.caption || `Drawing Layout ${index + 1}`}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Section: YouTube Video */}
      {project.youtubeVideo && (
        <section className="py-20 bg-white dark:bg-dark">
          <div className="container-custom max-w-4xl">
            <div className="text-center mb-12">
              <span className="font-accent text-lg text-secondary-500 italic">Cinematic Walkthrough</span>
              <h2 className="font-heading text-3xl text-primary-500 dark:text-white uppercase font-bold mt-2">Project Video</h2>
              <div className="divider mx-auto" />
            </div>

            <div className="aspect-video w-full overflow-hidden shadow-lg border border-gray-200 dark:border-gray-800">
              <iframe
                title={`${project.title} Video Walkthrough`}
                src={project.youtubeVideo.replace('watch?v=', 'embed/')}
                className="w-full h-full"
                allowFullScreen
              />
            </div>
          </div>
        </section>
      )}

      {/* Section: Related Projects */}
      {related.length > 0 && (
        <section className="py-20 md:py-24 bg-surface-light dark:bg-dark-100 border-t border-gray-150 dark:border-gray-800">
          <div className="container-custom">
            <div className="flex flex-col sm:flex-row items-baseline justify-between mb-12">
              <div>
                <span className="font-accent text-lg text-secondary-500 italic">Similar Concepts</span>
                <h2 className="font-heading text-3xl text-primary-500 dark:text-white uppercase font-bold mt-2">Related Projects</h2>
              </div>
              <Link to="/projects" className="text-xs uppercase tracking-[0.2em] font-semibold text-primary-500 dark:text-secondary-400 hover:text-secondary-500 dark:hover:text-white flex items-center gap-1.5 mt-4 sm:mt-0 transition-colors">
                View Portfolio <FaChevronRight className="text-[10px]" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {related.map((item) => (
                <div key={item._id} className="group bg-white dark:bg-dark border border-gray-150 dark:border-gray-850 shadow-sm flex flex-col overflow-hidden">
                  <Link to={`/projects/${item.slug}`} className="flex-1 flex flex-col">
                    <div className="overflow-hidden aspect-[4/3] relative bg-gray-50">
                      <img src={item.coverImage?.url} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>
                    <div className="p-6 space-y-1">
                      <span className="text-[10px] uppercase tracking-widest text-secondary-500 font-semibold">{item.category?.name}</span>
                      <h4 className="font-heading text-base font-bold text-primary-500 dark:text-white uppercase tracking-tight group-hover:text-secondary-500 transition-colors">
                        {item.title}
                      </h4>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Lightbox Overlay */}
      <AnimatePresence>
        {activeImageIndex !== null && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-between py-6 px-4"
          >
            {/* Header / Actions */}
            <div className="flex justify-between items-center text-white container-custom w-full">
              <span className="text-xs uppercase tracking-[0.2em] font-medium">
                {project.title} &mdash; Image {activeImageIndex + 1} of {allImages.length}
              </span>
              <button 
                onClick={() => setActiveImageIndex(null)}
                className="p-3 bg-white/10 hover:bg-white/20 transition-colors rounded-full"
              >
                <FaTimes className="w-4 h-4" />
              </button>
            </div>

            {/* Main Image Slider Area */}
            <div className="flex-1 flex items-center justify-center max-h-[80vh] relative max-w-6xl mx-auto w-full">
              {/* Prev Button */}
              {activeImageIndex > 0 && (
                <button 
                  onClick={() => setActiveImageIndex(prev => prev - 1)}
                  className="absolute left-4 p-4 bg-white/5 hover:bg-white/10 text-white rounded-full transition-colors z-10"
                >
                  <FaChevronRight className="w-4 h-4 rotate-180" />
                </button>
              )}

              {/* Active Image */}
              <motion.img 
                key={activeImageIndex}
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ duration: 0.3 }}
                src={allImages[activeImageIndex]} 
                alt={`${project.title} Gallery Large`}
                className="max-w-full max-h-full object-contain shadow-2xl"
              />

              {/* Next Button */}
              {activeImageIndex < allImages.length - 1 && (
                <button 
                  onClick={() => setActiveImageIndex(prev => prev + 1)}
                  className="absolute right-4 p-4 bg-white/5 hover:bg-white/10 text-white rounded-full transition-colors z-10"
                >
                  <FaChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Bottom thumbnail slider bar */}
            <div className="overflow-x-auto scrollbar-hide py-4 border-t border-white/5 w-full flex justify-center gap-2">
              {allImages.map((img, i) => (
                <div 
                  key={i} 
                  className={`w-16 h-12 bg-gray-800 border-2 flex-shrink-0 cursor-pointer overflow-hidden transition-all ${
                    activeImageIndex === i ? 'border-secondary-500 scale-105' : 'border-transparent opacity-60'
                  }`}
                  onClick={() => setActiveImageIndex(i)}
                >
                  <img src={img} alt="thumb" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ProjectDetails;
