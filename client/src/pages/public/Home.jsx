/**
 * Home Page — Groundscape Design Studio
 * Custom-themed and styled with a professional slate-olive green palette,
 * SVG watermarks, founder spotlight on Arif Kamal, and fallbacks.
 */

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Helmet } from 'react-helmet-async';
import { useSelector } from 'react-redux';
import CountUp from 'react-countup';
import { useInView as useCountInView } from 'react-intersection-observer';
import { 
  FaArrowRight, 
  FaQuoteLeft, 
  FaDraftingCompass, 
  FaPaintBrush, 
  FaHandshake, 
  FaCalculator, 
  FaCube, 
  FaHammer, 
  FaTree, 
  FaEnvelope, 
  FaPhoneAlt, 
  FaMapMarkerAlt, 
  FaWhatsapp 
} from 'react-icons/fa';
import api from '../../services/api';
import Logo from '../../components/common/Logo';
import arifKamalImg from '../../assets/arif_kamal.png';

/* -----------------------------------------------
   Section Wrapper — reusable animation container
   ----------------------------------------------- */
const Section = ({ children, className = '', id }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.section
      ref={ref}
      id={id}
      className={`section-padding ${className}`}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: 'easeOut' }}
    >
      {children}
    </motion.section>
  );
};

/* -----------------------------------------------
   Section Header
   ----------------------------------------------- */
const SectionHeader = ({ title, subtitle, description, align = 'center' }) => (
  <div className={`mb-12 md:mb-16 ${align === 'center' ? 'text-center' : 'text-left'}`}>
    {subtitle && <p className="section-subtitle">{subtitle}</p>}
    {title && <h2 className="section-title">{title}</h2>}
    <div className={`divider ${align === 'center' ? 'mx-auto' : ''}`} />
    {description && <p className={`section-description ${align === 'center' ? 'mx-auto' : ''}`}>{description}</p>}
  </div>
);

/* -----------------------------------------------
   Stat Item — to avoid react hook rule violation in loop
   ----------------------------------------------- */
const StatItem = ({ stat, index }) => {
  const [ref, inView] = useCountInView({ triggerOnce: true, threshold: 0.3 });
  return (
    <motion.div
      ref={ref}
      className="text-center"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15 }}
    >
      <div className="font-heading text-4xl md:text-5xl font-bold text-white mb-2">
        {inView && (
          <CountUp end={parseInt(stat.value) || 0} duration={2.5} />
        )}
        <span className="text-secondary-400">{stat.suffix || '+'}</span>
      </div>
      <p className="text-white/70 text-sm tracking-wider uppercase">{stat.label}</p>
    </motion.div>
  );
};

const Home = () => {
  const settings = useSelector((state) => state.settings.data);
  const [hero, setHero] = useState(null);
  const [projects, setProjects] = useState([]);
  const [services, setServices] = useState([]);
  const [team, setTeam] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [stats, setStats] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const [heroRes, projectsRes, servicesRes, teamRes, testimonialsRes, statsRes, blogsRes] =
          await Promise.allSettled([
            api.get('/hero/active/home'),
            api.get('/projects?publishStatus=published&limit=6&sort=-createdAt'),
            api.get('/services?isActive=true&limit=6&sort=order'),
            api.get('/team?isActive=true&limit=4&sort=order'),
            api.get('/testimonials?isActive=true&isFeatured=true&limit=6'),
            api.get('/statistics?isActive=true&sort=order'),
            api.get('/blogs?status=published&limit=3&sort=-publishedDate'),
          ]);

        if (heroRes.status === 'fulfilled') setHero(heroRes.value.data.data);
        if (projectsRes.status === 'fulfilled') setProjects(projectsRes.value.data.data || []);
        if (servicesRes.status === 'fulfilled') setServices(servicesRes.value.data.data || []);
        if (teamRes.status === 'fulfilled') setTeam(teamRes.value.data.data || []);
        if (testimonialsRes.status === 'fulfilled') setTestimonials(testimonialsRes.value.data.data || []);
        if (statsRes.status === 'fulfilled') setStats(statsRes.value.data.data || []);
        if (blogsRes.status === 'fulfilled') setBlogs(blogsRes.value.data.data || []);
      } catch (err) {
        console.error('Error fetching home data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchHomeData();
  }, []);

  const siteName = settings?.siteName && settings.siteName !== 'Groundscape Architects' 
    ? settings.siteName 
    : 'Groundscape Design Studio';

  const seoTitle = `${siteName} | Arif Kamal | Principal Architect`;
  const seoDesc = settings?.seo?.defaultDescription || 'Groundscape Design Studio is a premier architecture and design firm led by Founder & Principal Architect Arif Kamal (B.Arch, M.Arch, Healthcare Architect). Serving Delhi, Lucknow, and Gorakhpur.';

  // Default services fallback from the company business card
  const displayServices = services.length > 0 ? services : [
    { _id: 's1', title: 'Architectural Planning', description: 'Comprehensive design layouts, structural planning, blueprints, and municipal approval compliance.', icon: FaDraftingCompass, slug: 'architectural-planning' },
    { _id: 's2', title: 'Interior Design', description: 'Custom-designed, luxury interior spaces emphasizing spatial efficiency, bespoke finishes, and styling.', icon: FaPaintBrush, slug: 'interior-design' },
    { _id: 's3', title: 'Turnkey Project', description: 'Hassle-free, end-to-end design and execution. We take care of sourcing, labor management, and site handover.', icon: FaHandshake, slug: 'turnkey-project' },
    { _id: 's4', title: 'Structure Consultation', description: 'Professional structural analysis, integrity checks, and blueprint consultation by certified engineers.', icon: FaCalculator, slug: 'structure-consultation' },
    { _id: 's5', title: '3-D Visualization', description: 'Immersive 3D architectural renders and walkthroughs to visualize spaces with life-like details before construction.', icon: FaCube, slug: '3d-visualization' },
    { _id: 's6', title: 'Construction', description: 'High-quality on-site construction, engineering supervision, and strict adherence to structural blueprints.', icon: FaHammer, slug: 'construction' },
    { _id: 's7', title: 'Landscape Design', description: 'Blending nature with layout structure through bespoke garden designs, terraces, facades, and outdoor spaces.', icon: FaTree, slug: 'landscape-design' },
  ];

  // Default statistics fallback
  const displayStats = stats.length > 0 ? stats : [
    { label: 'Completed Projects', value: '250', suffix: '+' },
    { label: 'Years Experience', value: '15', suffix: '+' },
    { label: 'Design Expertise', value: '7', suffix: ' Specialties' },
    { label: 'Offices Nationwide', value: '3', suffix: ' Cities' },
  ];

  const renderServiceIcon = (service) => {
    if (service.icon) {
      const Icon = service.icon;
      return <Icon className="w-12 h-12 text-secondary-500 mb-6 transition-transform duration-300 group-hover:scale-110" />;
    }
    return <FaDraftingCompass className="w-12 h-12 text-secondary-500 mb-6 transition-transform duration-300 group-hover:scale-110" />;
  };

  return (
    <>
      <Helmet>
        <title>{seoTitle}</title>
        <meta name="description" content={seoDesc} />
      </Helmet>

      {/* ============================================
          HERO SECTION (Dark slate-olive theme with SVG watermarks)
         ============================================ */}
      <section className="relative h-screen flex items-center justify-center bg-dark overflow-hidden">
        {/* Background watermark overlay 1 (Bottom Left) */}
        <Logo 
          className="absolute -left-20 -bottom-20 h-[60vh] w-[60vh] md:h-[90vh] md:w-[90vh] text-white/[0.03] pointer-events-none transform -rotate-12 select-none" 
          strokeWidth={1.5}
        />
        {/* Background watermark overlay 2 (Top Right) */}
        <Logo 
          className="absolute -right-20 -top-20 h-[60vh] w-[60vh] md:h-[90vh] md:w-[90vh] text-white/[0.03] pointer-events-none transform rotate-45 select-none" 
          strokeWidth={1.5}
        />

        {/* Content */}
        <div className="relative z-10 container-custom text-center text-white px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.div
              className="flex justify-center mb-6"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Logo className="h-20 w-20 md:h-24 md:w-24 text-accent-500 hover:text-white transition-colors duration-300" strokeWidth={2.5} />
            </motion.div>

            <motion.p
              className="font-accent text-secondary-400 text-lg md:text-2xl mb-4 italic tracking-wide"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              {hero?.subHeading || 'Where Vision Meets Structure'}
            </motion.p>

            <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl text-white font-extrabold mb-6 leading-tight tracking-tight uppercase">
              {hero?.heading && hero.heading !== 'Crafting Architectural Excellence' 
                ? hero.heading 
                : 'Groundscape Design Studio'}
            </h1>

            <div className="w-24 h-0.5 bg-secondary-500 mx-auto my-8" />
            
            <p className="text-white/80 max-w-2xl mx-auto text-base md:text-lg mb-10 font-light leading-relaxed">
              Led by Founder & Principal Architect <strong className="text-white font-medium">Arif Kamal</strong> (B.Arch, M.Arch). We design and deliver exceptional architectural planning, interior styling, turnkey projects, and structural consultation.
            </p>

            <div className="flex gap-4 justify-center flex-wrap">
              <Link to="/projects" className="btn-accent btn-lg font-semibold tracking-widest">
                Explore Portfolio
              </Link>
              <Link
                to="/contact"
                className="btn-lg inline-flex items-center justify-center px-10 py-4 bg-transparent text-white font-medium text-sm 
                tracking-wider uppercase border border-white/30 hover:border-white hover:bg-white hover:text-dark transition-all duration-400"
              >
                Start Consultation
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-white/20 rounded-full flex items-start justify-center pt-2">
            <div className="w-1 h-2 bg-secondary-400 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* ============================================
          FOUNDER & PRINCIPAL ARCHITECT SPOTLIGHT
         ============================================ */}
      <Section className="bg-white dark:bg-dark-300">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Image Frame */}
            <div className="lg:col-span-5 relative">
              <div className="absolute inset-0 border-2 border-secondary-500/30 translate-x-4 translate-y-4 -z-10" />
              <div className="overflow-hidden aspect-[4/5] bg-dark relative shadow-xl border border-gray-100 dark:border-gray-800">
                <img
                  src={arifKamalImg}
                  alt="Arif Kamal - Founder & Principal Architect"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-dark to-transparent p-6 text-white pt-20">
                  <h4 className="font-heading text-xl font-bold">Arif Kamal</h4>
                  <p className="text-secondary-400 text-sm">Founder & Principal Architect</p>
                </div>
              </div>
            </div>

            {/* Biography Info */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <span className="text-secondary-500 dark:text-secondary-400 font-accent text-lg md:text-xl italic mb-2">Leadership</span>
              <h2 className="section-title text-left mb-4">Principal Architect</h2>
              <div className="divider-left mb-6" />

              <h3 className="text-xl md:text-2xl font-heading text-primary-500 dark:text-white font-semibold mb-2">
                Arif Kamal
              </h3>
              <p className="text-sm font-medium text-secondary-500 dark:text-secondary-400 mb-6 tracking-wider uppercase">
                B.Arch | M.Arch | Healthcare Architect
              </p>

              <div className="space-y-4 text-gray-600 dark:text-gray-300 text-base leading-relaxed">
                <p>
                  As the Founder and Principal Architect of <strong className="text-primary-500 dark:text-white font-semibold">Groundscape Design Studio</strong>, Arif Kamal holds a deep-rooted commitment to designing spaces that elevate the human experience. With degrees in B.Arch and M.Arch, alongside specializing as a Healthcare Architect, he brings technical mastery and aesthetic vision to every scale of design.
                </p>
                <p>
                  Arif has curated a philosophy that merges mathematical stability with organic artistic layout. Whether designing complex healthcare institutions, premium residential spaces, or corporate campuses, his method ensures that form and functionality exist in absolute harmony.
                </p>
              </div>

              {/* Core Details / Action buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 pt-6 border-t border-gray-100 dark:border-gray-800/60">
                <div>
                  <h5 className="font-bold text-sm uppercase text-gray-400 tracking-wider mb-2">Services Led</h5>
                  <p className="text-sm text-gray-700 dark:text-gray-300">Planning, Structuring, Turnkey Executive Designs</p>
                </div>
                <div>
                  <h5 className="font-bold text-sm uppercase text-gray-400 tracking-wider mb-2">Service Areas</h5>
                  <p className="text-sm text-gray-700 dark:text-gray-300">Delhi • Lucknow • Gorakhpur</p>
                </div>
              </div>

              <div className="flex gap-4 mt-8 flex-wrap">
                <a 
                  href="mailto:groundscapedesignstudio@gmail.com" 
                  className="inline-flex items-center gap-2 text-sm font-semibold text-secondary-500 dark:text-secondary-400 hover:text-primary-500 dark:hover:text-white transition-colors"
                >
                  <FaEnvelope className="w-4 h-4" /> groundscapedesignstudio@gmail.com
                </a>
                <a 
                  href="tel:+918172861786" 
                  className="inline-flex items-center gap-2 text-sm font-semibold text-secondary-500 dark:text-secondary-400 hover:text-primary-500 dark:hover:text-white transition-colors"
                >
                  <FaPhoneAlt className="w-4 h-4" /> +91 8172861786
                </a>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* ============================================
          OUR SERVICES
         ============================================ */}
      <Section className="bg-surface-light dark:bg-dark-200">
        <div className="container-custom">
          <SectionHeader
            subtitle="What We Offer"
            title="Our Services"
            description="High-end, professional architectural and design solutions tailored to your structure's needs."
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayServices.map((service, index) => (
              <motion.div
                key={service._id || index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
              >
                <div className="glass-card-hover block p-8 group h-full relative overflow-hidden bg-white dark:bg-dark-100">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-secondary-500/5 rounded-bl-full pointer-events-none group-hover:bg-secondary-500/10 transition-colors duration-300" />
                  
                  {renderServiceIcon(service)}

                  <h3 className="font-heading text-xl text-primary-500 dark:text-white mb-3 group-hover:text-secondary-500 transition-colors font-bold">
                    {service.title}
                  </h3>
                  
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    {service.shortDescription || service.description}
                  </p>
                  
                  <Link 
                    to={service.slug ? `/services/${service.slug}` : '/contact'} 
                    className="mt-6 inline-flex items-center gap-2 text-secondary-500 hover:text-secondary-600 text-xs tracking-wider uppercase font-semibold transition-colors"
                  >
                    Learn More <FaArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ============================================
          OFFICES & LOCATIONS (Delhi | Lucknow | Gorakhpur)
         ============================================ */}
      <Section className="bg-white dark:bg-dark-300">
        <div className="container-custom">
          <SectionHeader
            subtitle="Regional Presence"
            title="Our Design Offices"
            description="With studios in three major hubs, we are fully equipped to serve your design needs across regions."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { city: 'Delhi', desc: 'Our corporate blueprint studio handling major planning, municipal filings, and corporate layouts.', zip: 'National Capital Region' },
              { city: 'Lucknow', desc: 'Our main interior design hub showcasing high-end materials, turnkey design samples, and styling assets.', zip: 'Uttar Pradesh' },
              { city: 'Gorakhpur', desc: 'Our regional construction supervision and local architecture planning command center.', zip: 'Uttar Pradesh' },
            ].map((loc, idx) => (
              <motion.div
                key={idx}
                className="p-8 border border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-dark-100/50 text-center relative rounded-sm"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <div className="w-12 h-12 bg-secondary-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <FaMapMarkerAlt className="text-secondary-500 w-5 h-5" />
                </div>
                <h4 className="font-heading text-xl text-primary-500 dark:text-white mb-2 font-bold">{loc.city}</h4>
                <p className="text-xs text-secondary-500 dark:text-secondary-400 tracking-wider uppercase mb-4">{loc.zip}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{loc.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ============================================
          FEATURED PORTFOLIO PROJECTS
         ============================================ */}
      {projects.length > 0 && (
        <Section className="bg-surface-light dark:bg-dark-200">
          <div className="container-custom">
            <SectionHeader
              subtitle="Our Portfolio"
              title="Featured Projects"
              description="Explore our finest architectural designs and executions"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.slice(0, 6).map((project, index) => (
                <motion.div
                  key={project._id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link to={`/projects/${project.slug}`} className="group block bg-white dark:bg-dark-100 overflow-hidden shadow-sm">
                    <div className="img-zoom aspect-[4/3] relative overflow-hidden bg-dark">
                      <img
                        src={project.coverImage?.url || project.thumbnail?.url || 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=600'}
                        alt={project.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent 
                        opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </div>
                    <div className="p-6">
                      <p className="text-secondary-500 text-xs tracking-wider uppercase mb-1">
                        {project.category?.name || 'Architecture'}
                      </p>
                      <h3 className="font-heading text-lg text-primary-500 dark:text-white font-bold group-hover:text-secondary-500 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                        <FaMapMarkerAlt className="w-3 h-3 text-secondary-400" /> {project.location}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
            <div className="text-center mt-12">
              <Link to="/projects" className="btn-secondary inline-flex items-center gap-2">
                View All Projects <FaArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </Section>
      )}

      {/* ============================================
          STATISTICS COUNTER
         ============================================ */}
      <section className="py-20 bg-primary-500 relative overflow-hidden bg-gradient-to-r from-primary-600 to-primary-700">
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-white rounded-full translate-x-1/2 translate-y-1/2" />
        </div>
        <div className="container-custom relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {displayStats.map((stat, index) => (
              <StatItem key={index} stat={stat} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* ============================================
          TESTIMONIALS
         ============================================ */}
      {testimonials.length > 0 && (
        <Section className="bg-white dark:bg-dark-300">
          <div className="container-custom">
            <SectionHeader subtitle="Client Reviews" title="What Our Clients Say" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.slice(0, 3).map((testimonial, index) => (
                <motion.div
                  key={testimonial._id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-card p-8 bg-gray-50/50 dark:bg-dark-100"
                >
                  <FaQuoteLeft className="text-secondary-300 text-2xl mb-4" />
                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-6 line-clamp-4">
                    {testimonial.review}
                  </p>
                  <div className="flex items-center gap-3">
                    {testimonial.photo?.url && (
                      <img
                        src={testimonial.photo.url}
                        alt={testimonial.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                    )}
                    <div>
                      <p className="font-heading text-sm text-primary-500 dark:text-white font-bold">{testimonial.name}</p>
                      <p className="text-xs text-gray-500">{testimonial.company}</p>
                    </div>
                    <div className="ml-auto flex gap-0.5">
                      {[...Array(testimonial.rating || 5)].map((_, i) => (
                        <span key={i} className="text-yellow-500 text-xs">★</span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </Section>
      )}

      {/* ============================================
          LATEST BLOGS
         ============================================ */}
      {blogs.length > 0 && (
        <Section className="bg-surface-light dark:bg-dark-200">
          <div className="container-custom">
            <SectionHeader subtitle="Latest Insights" title="From Our Blog" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {blogs.map((blog, index) => (
                <motion.div
                  key={blog._id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link to={`/blog/${blog.slug}`} className="group block bg-white dark:bg-dark-100 overflow-hidden shadow-sm">
                    <div className="img-zoom aspect-video overflow-hidden">
                      <img
                        src={blog.featuredImage?.url || 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600'}
                        alt={blog.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-6">
                      <p className="text-xs text-secondary-500 tracking-wider uppercase mb-2">
                        {blog.category?.name || 'Architecture'} • {blog.readingTime || 3} min read
                      </p>
                      <h3 className="font-heading text-lg text-primary-500 dark:text-white font-bold group-hover:text-secondary-500 transition-colors line-clamp-2">
                        {blog.title}
                      </h3>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
            <div className="text-center mt-12">
              <Link to="/blog" className="btn-secondary">View All Posts</Link>
            </div>
          </div>
        </Section>
      )}

      {/* ============================================
          CTA SECTION
         ============================================ */}
      <section className="relative py-24 md:py-32 bg-dark text-white overflow-hidden border-t border-gray-800/40">
        <Logo 
          className="absolute -right-20 -bottom-20 h-[60vh] w-[60vh] text-white/[0.02] pointer-events-none transform -rotate-45"
          strokeWidth={1.5}
        />
        <div className="container-custom relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="font-accent text-secondary-400 text-lg italic mb-4">Ready to Build Your Vision?</p>
            <h2 className="font-heading text-3xl md:text-5xl text-white font-bold mb-6 tracking-tight uppercase">
              Let's Create Something<br />Extraordinary Together
            </h2>
            <div className="w-16 h-0.5 bg-secondary-500 mx-auto mb-8" />
            
            <p className="text-gray-400 max-w-xl mx-auto mb-8 text-sm md:text-base leading-relaxed">
              Connect with Principal Architect Arif Kamal for a customized structure blueprint, interior layout, or full turnkey project execution.
            </p>
            
            <div className="flex justify-center gap-4 flex-wrap">
              <a 
                href="https://wa.me/918172861786"
                target="_blank"
                rel="noopener noreferrer" 
                className="btn-accent btn-lg font-semibold inline-flex items-center gap-2"
              >
                <FaWhatsapp className="w-4 h-4" /> Message on WhatsApp
              </a>
              <Link to="/contact" className="btn-white btn-lg font-semibold text-primary-500">
                Book Consultation
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Home;
