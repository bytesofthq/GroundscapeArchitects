/**
 * Home Page — Dynamic sections loaded from API
 */

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Helmet } from 'react-helmet-async';
import { useSelector } from 'react-redux';
import CountUp from 'react-countup';
import { useInView as useCountInView } from 'react-intersection-observer';
import { FaArrowRight, FaQuoteLeft } from 'react-icons/fa';
import api from '../../services/api';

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
        <span className="text-secondary-300">{stat.suffix || '+'}</span>
      </div>
      <p className="text-white/70 text-sm tracking-wider uppercase">{stat.label}</p>
    </motion.div>
  );
};

const Home = () => {
  const settings = useSelector((state) => state.settings.data);
  const [hero, setHero] = useState(null);
  const [sections, setSections] = useState([]);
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
        const [heroRes, sectionsRes, projectsRes, servicesRes, teamRes, testimonialsRes, statsRes, blogsRes] =
          await Promise.allSettled([
            api.get('/hero/active/home'),
            api.get('/home-sections/visible'),
            api.get('/projects?publishStatus=published&limit=6&sort=-createdAt'),
            api.get('/services?isActive=true&limit=6&sort=order'),
            api.get('/team?isActive=true&limit=4&sort=order'),
            api.get('/testimonials?isActive=true&isFeatured=true&limit=6'),
            api.get('/statistics?isActive=true&sort=order'),
            api.get('/blogs?status=published&limit=3&sort=-publishedDate'),
          ]);

        if (heroRes.status === 'fulfilled') setHero(heroRes.value.data.data);
        if (sectionsRes.status === 'fulfilled') setSections(sectionsRes.value.data.data || []);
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

  const seoTitle = settings?.seo?.defaultTitle || 'Groundscape Architects';
  const seoDesc = settings?.seo?.defaultDescription || '';

  return (
    <>
      <Helmet>
        <title>{seoTitle}</title>
        <meta name="description" content={seoDesc} />
      </Helmet>

      {/* ============================================
          HERO SECTION
         ============================================ */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        {hero?.backgroundVideo ? (
          <video
            autoPlay muted loop playsInline
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src={hero.backgroundVideo} type="video/mp4" />
          </video>
        ) : (
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: hero?.backgroundImage?.url
                ? `url(${hero.backgroundImage.url})`
                : 'linear-gradient(135deg, #2C3E2D 0%, #1a2a1c 50%, #0f1a10 100%)',
            }}
          />
        )}

        {/* Overlay */}
        <div
          className="absolute inset-0 bg-black"
          style={{ opacity: hero?.overlayOpacity || 0.5 }}
        />

        {/* Content */}
        <div className={`relative z-10 container-custom ${
          hero?.textAlignment === 'left' ? 'text-left' : hero?.textAlignment === 'right' ? 'text-right' : 'text-center'
        }`}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <motion.p
              className="font-accent text-secondary-300 text-lg md:text-xl mb-4 italic"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              {hero?.subHeading || 'Where Vision Meets Structure'}
            </motion.p>

            <h1 className="font-heading text-4xl md:text-6xl lg:text-hero text-white font-bold mb-6 leading-tight">
              {hero?.heading || 'Crafting Architectural Excellence'}
            </h1>

            <div className="w-20 h-0.5 bg-secondary-500 mx-auto my-8" />

            <div className={`flex gap-4 mt-8 ${
              hero?.textAlignment === 'center' ? 'justify-center' : 
              hero?.textAlignment === 'right' ? 'justify-end' : 'justify-start'
            }`}>
              {hero?.ctaButton?.text && (
                <Link to={hero.ctaButton.link || '/projects'} className="btn-white btn-lg">
                  {hero.ctaButton.text}
                </Link>
              )}
              {hero?.secondaryButton?.text && (
                <Link
                  to={hero.secondaryButton.link || '/contact'}
                  className="btn-lg inline-flex items-center justify-center px-10 py-4 bg-transparent text-white font-medium text-sm 
                  tracking-wider uppercase border border-white/40 hover:bg-white hover:text-dark transition-all duration-400"
                >
                  {hero.secondaryButton.text}
                </Link>
              )}
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-white/40 rounded-full flex items-start justify-center pt-2">
            <div className="w-1 h-2 bg-white/60 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* ============================================
          FEATURED PROJECTS
         ============================================ */}
      {projects.length > 0 && (
        <Section className="bg-white dark:bg-dark">
          <div className="container-custom">
            <SectionHeader
              subtitle="Our Portfolio"
              title="Featured Projects"
              description="Explore our finest architectural achievements"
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
                  <Link to={`/projects/${project.slug}`} className="group block">
                    <div className="img-zoom aspect-[4/3] relative overflow-hidden">
                      <img
                        src={project.coverImage?.url || project.thumbnail?.url || 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=600'}
                        alt={project.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent 
                        opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                        <p className="text-white/70 text-xs tracking-wider uppercase mb-1">
                          {project.category?.name || 'Architecture'}
                        </p>
                      </div>
                    </div>
                    <div className="pt-4">
                      <h3 className="font-heading text-lg text-primary-500 dark:text-white group-hover:text-secondary-500 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        {project.location}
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
      {stats.length > 0 && (
        <section className="py-20 bg-primary-500 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-white rounded-full translate-x-1/2 translate-y-1/2" />
          </div>
          <div className="container-custom relative z-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
              {stats.map((stat, index) => (
                <StatItem key={stat._id || index} stat={stat} index={index} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============================================
          SERVICES
         ============================================ */}
      {services.length > 0 && (
        <Section className="bg-surface-light dark:bg-dark-200">
          <div className="container-custom">
            <SectionHeader
              subtitle="What We Offer"
              title="Our Services"
              description="Comprehensive architectural solutions tailored to your vision"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.slice(0, 6).map((service, index) => (
                <motion.div
                  key={service._id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    to={`/services/${service.slug}`}
                    className="glass-card-hover block p-8 group h-full"
                  >
                    {service.image?.url && (
                      <div className="w-full aspect-video overflow-hidden mb-6">
                        <img
                          src={service.image.url}
                          alt={service.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                      </div>
                    )}
                    <h3 className="font-heading text-xl text-primary-500 dark:text-white mb-3 group-hover:text-secondary-500 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-3">
                      {service.shortDescription || service.description}
                    </p>
                    <div className="mt-4 flex items-center gap-2 text-secondary-500 text-xs tracking-wider uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      Learn More <FaArrowRight className="w-3 h-3" />
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </Section>
      )}

      {/* ============================================
          TEAM
         ============================================ */}
      {team.length > 0 && (
        <Section className="bg-white dark:bg-dark">
          <div className="container-custom">
            <SectionHeader subtitle="Our Experts" title="Meet the Team" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {team.map((member, index) => (
                <motion.div
                  key={member._id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group text-center"
                >
                  <div className="aspect-[3/4] overflow-hidden mb-4">
                    <img
                      src={member.photo?.url || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400'}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                    />
                  </div>
                  <h3 className="font-heading text-lg text-primary-500 dark:text-white">{member.name}</h3>
                  <p className="text-sm text-secondary-500 mt-1">{member.designation}</p>
                </motion.div>
              ))}
            </div>
            <div className="text-center mt-12">
              <Link to="/team" className="btn-secondary">View Full Team</Link>
            </div>
          </div>
        </Section>
      )}

      {/* ============================================
          TESTIMONIALS
         ============================================ */}
      {testimonials.length > 0 && (
        <Section className="bg-surface-light dark:bg-dark-200">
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
                  className="glass-card p-8"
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
                      <p className="font-heading text-sm text-primary-500 dark:text-white">{testimonial.name}</p>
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
        <Section className="bg-white dark:bg-dark">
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
                  <Link to={`/blog/${blog.slug}`} className="group block">
                    <div className="img-zoom aspect-video overflow-hidden">
                      <img
                        src={blog.featuredImage?.url || 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600'}
                        alt={blog.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div className="pt-4">
                      <p className="text-xs text-secondary-500 tracking-wider uppercase mb-2">
                        {blog.category?.name || 'Architecture'} • {blog.readingTime || 3} min read
                      </p>
                      <h3 className="font-heading text-lg text-primary-500 dark:text-white group-hover:text-secondary-500 transition-colors line-clamp-2">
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
      <section className="relative py-24 md:py-32 bg-primary-500 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <svg viewBox="0 0 100 100" className="absolute top-0 right-0 w-96 h-96">
            <circle cx="50" cy="50" r="50" fill="white" />
          </svg>
        </div>
        <div className="container-custom relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="font-accent text-secondary-300 text-lg italic mb-4">Ready to Build Your Dream?</p>
            <h2 className="font-heading text-3xl md:text-5xl text-white font-bold mb-6">
              Let's Create Something<br />Extraordinary Together
            </h2>
            <div className="w-16 h-0.5 bg-secondary-500 mx-auto mb-8" />
            <div className="flex justify-center gap-4 flex-wrap">
              <Link to="/contact" className="btn-white btn-lg">Start Your Project</Link>
              <Link to="/projects" className="btn-lg inline-flex items-center justify-center px-10 py-4 bg-transparent text-white border border-white/40 hover:bg-white hover:text-primary-500 transition-all duration-300 tracking-wider uppercase text-sm font-medium">
                View Portfolio
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Home;
