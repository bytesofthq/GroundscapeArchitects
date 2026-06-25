/**
 * Services Page — Lists all active services with descriptions, icons, and links
 */

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { useSelector } from 'react-redux';
import { 
  FaBezierCurve, FaDraftingCompass, FaHardHat, FaPalette, 
  FaTree, FaBuilding, FaArrowRight, FaClock, FaCheckCircle
} from 'react-icons/fa';
import api from '../../services/api';
import Loader from '../../components/common/Loader';

// Helper to resolve service icon strings to components
const getServiceIcon = (iconName) => {
  const icons = {
    FaBezierCurve: <FaBezierCurve className="w-7 h-7" />,
    FaDraftingCompass: <FaDraftingCompass className="w-7 h-7" />,
    FaHardHat: <FaHardHat className="w-7 h-7" />,
    FaPalette: <FaPalette className="w-7 h-7" />,
    FaTree: <FaTree className="w-7 h-7" />,
    FaBuilding: <FaBuilding className="w-7 h-7" />,
  };
  return icons[iconName] || <FaDraftingCompass className="w-7 h-7" />;
};

const Services = () => {
  const settings = useSelector((state) => state.settings.data);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const { data } = await api.get('/services?isActive=true&sort=order');
        setServices(data.data || []);
      } catch (err) {
        console.error('Error fetching services:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchServices();
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <>
      <Helmet>
        <title>Our Services | {settings?.siteName || 'Groundscape Architects'}</title>
        <meta name="description" content="Discover our architectural and design services. We offer schematic planning, interior styling, landscape architecture, and construction management." />
      </Helmet>

      {/* Page Hero Header */}
      <div className="relative h-[45vh] flex items-center justify-center bg-dark overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=1200)' }} />
        <div className="absolute inset-0 bg-gradient-to-t from-dark to-transparent" />
        <div className="relative z-10 text-center px-4">
          <p className="font-accent text-secondary-300 italic text-lg md:text-xl mb-2">Expertise & Solutions</p>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold text-white uppercase tracking-tight">Our Services</h1>
          <div className="w-16 h-0.5 bg-secondary-500 mx-auto mt-4" />
        </div>
      </div>

      {/* Services List Section */}
      <section className="py-20 md:py-28 bg-white dark:bg-dark">
        <div className="container-custom">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <span className="font-accent text-lg text-secondary-500 italic">Specialization Areas</span>
            <h2 className="font-heading text-3xl md:text-4xl text-primary-500 dark:text-white uppercase font-bold mt-2">What We Deliver</h2>
            <div className="divider mx-auto" />
            <p className="text-gray-500 dark:text-gray-400 font-light text-sm">
              We offer comprehensive design and architecture services from conceptualization to execution, ensuring excellence at every milestone of the build process.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service._id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-surface-light dark:bg-dark-100 p-8 border border-gray-150 dark:border-gray-800 flex flex-col justify-between group hover:shadow-md hover:-translate-y-1 transition-all duration-400"
              >
                <div>
                  {/* Service Graphic Banner */}
                  {service.image?.url && (
                    <div className="overflow-hidden aspect-video bg-gray-100 mb-6 relative group">
                      <img src={service.image.url} alt={service.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>
                  )}

                  <div className="text-secondary-500 dark:text-secondary-400 mb-4 inline-block p-3.5 bg-secondary-500/5 rounded-sm">
                    {getServiceIcon(service.icon)}
                  </div>

                  <h3 className="font-heading text-xl font-bold text-primary-500 dark:text-white uppercase mb-4 tracking-tight">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-500 dark:text-gray-450 font-light text-sm leading-relaxed mb-6">
                    {service.shortDescription || service.description}
                  </p>
                </div>

                <Link
                  to={`/services/${service.slug}`}
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-primary-500 dark:text-secondary-400 group-hover:text-secondary-500 dark:group-hover:text-white transition-colors"
                >
                  Explore Service <FaArrowRight className="text-[9px] group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Work Section */}
      <section className="py-20 md:py-28 bg-surface-light dark:bg-dark-100 border-t border-b border-gray-150 dark:border-gray-800">
        <div className="container-custom">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <span className="font-accent text-lg text-secondary-500 italic">Methodology</span>
            <h2 className="font-heading text-3xl md:text-4xl text-primary-500 dark:text-white uppercase font-bold mt-2">Our Execution Plan</h2>
            <div className="divider mx-auto" />
            <p className="text-gray-500 dark:text-gray-400 font-light text-sm">
              Our systematic approach guarantees smooth operations, precise delivery, and outstanding architectural results on time.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {/* Step 1 */}
            <div className="space-y-4 relative">
              <span className="font-heading text-5xl font-extrabold text-secondary-500/20 dark:text-secondary-400/10 block">01</span>
              <h3 className="font-heading text-lg font-bold text-primary-500 dark:text-white uppercase">Consultation & Brief</h3>
              <p className="text-gray-500 dark:text-gray-400 font-light text-xs leading-relaxed">
                Understanding client vision, spatial requirements, project constraints, and budget expectations.
              </p>
            </div>

            {/* Step 2 */}
            <div className="space-y-4 relative">
              <span className="font-heading text-5xl font-extrabold text-secondary-500/20 dark:text-secondary-400/10 block">02</span>
              <h3 className="font-heading text-lg font-bold text-primary-500 dark:text-white uppercase">Concept & Design</h3>
              <p className="text-gray-500 dark:text-gray-400 font-light text-xs leading-relaxed">
                Creating drafts, 3D renderings, mood boards, and site layouts to visualize the spaces.
              </p>
            </div>

            {/* Step 3 */}
            <div className="space-y-4 relative">
              <span className="font-heading text-5xl font-extrabold text-secondary-500/20 dark:text-secondary-400/10 block">03</span>
              <h3 className="font-heading text-lg font-bold text-primary-500 dark:text-white uppercase">Technical Drawings</h3>
              <p className="text-gray-500 dark:text-gray-400 font-light text-xs leading-relaxed">
                Developing structural engineering, MEP drawings, and blueprints for building approvals.
              </p>
            </div>

            {/* Step 4 */}
            <div className="space-y-4 relative">
              <span className="font-heading text-5xl font-extrabold text-secondary-500/20 dark:text-secondary-400/10 block">04</span>
              <h3 className="font-heading text-lg font-bold text-primary-500 dark:text-white uppercase">Execution & Supervision</h3>
              <p className="text-gray-500 dark:text-gray-400 font-light text-xs leading-relaxed">
                On-site construction coordination, contractor management, and quality assurance checkpoints.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-dark text-white text-center relative overflow-hidden">
        <div className="container-custom relative z-10 max-w-3xl mx-auto space-y-6">
          <p className="font-accent text-secondary-300 italic text-lg md:text-xl">Have a project in mind?</p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold uppercase tracking-tight">Let's build something beautiful</h2>
          <p className="text-gray-400 font-light leading-relaxed text-sm max-w-xl mx-auto">
            Contact Groundscape Architects today to align on your spatial concepts. Let us draft your dream home or commercial workspace.
          </p>
          <div className="pt-4">
            <Link to="/contact" className="btn-primary">
              Get In Touch
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;
