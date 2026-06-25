/**
 * Projects Page — Architectural portfolio with category, search and status filters
 */

import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { useSelector } from 'react-redux';
import { FaSearch, FaMapMarkerAlt, FaCalendarAlt, FaChevronRight, FaChevronLeft } from 'react-icons/fa';
import api from '../../services/api';
import Loader from '../../components/common/Loader';

const Projects = () => {
  const settings = useSelector((state) => state.settings.data);
  const [projects, setProjects] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters State
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  
  // Pagination State
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 9;

  // Fetch Categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data } = await api.get('/categories');
        setCategories(data.data || []);
      } catch (err) {
        console.error('Error fetching project categories:', err);
      }
    };
    fetchCategories();
  }, []);

  // Fetch Projects when filters or page changes
  useEffect(() => {
    const fetchProjects = async () => {
      setLoading(true);
      try {
        let query = `/projects?publishStatus=published&page=${page}&limit=${limit}&sort=-completionDate`;
        
        if (search) {
          query += `&search=${encodeURIComponent(search)}`;
        }
        if (selectedCategory !== 'all') {
          query += `&category=${selectedCategory}`;
        }
        if (selectedStatus !== 'all') {
          query += `&status=${selectedStatus}`;
        }

        const { data } = await api.get(query);
        setProjects(data.data || []);
        if (data.pagination) {
          setTotalPages(data.pagination.pages || 1);
        }
      } catch (err) {
        console.error('Error fetching projects:', err);
      } finally {
        setLoading(false);
      }
    };

    // Debounce search slightly to avoid excessive calls
    const handler = setTimeout(() => {
      fetchProjects();
    }, 300);

    return () => clearTimeout(handler);
  }, [search, selectedCategory, selectedStatus, page]);

  // Reset page to 1 when filters change
  const handleCategoryChange = (catId) => {
    setSelectedCategory(catId);
    setPage(1);
  };

  const handleStatusChange = (status) => {
    setSelectedStatus(status);
    setPage(1);
  };

  return (
    <>
      <Helmet>
        <title>Portfolio | {settings?.siteName || 'Groundscape Architects'}</title>
        <meta name="description" content="Explore our rich architectural portfolio featuring award-winning residential, commercial, and landscape designs created by Groundscape Architects." />
      </Helmet>

      {/* Hero Page Header */}
      <div className="relative h-[45vh] flex items-center justify-center bg-dark overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200)' }} />
        <div className="absolute inset-0 bg-gradient-to-t from-dark to-transparent" />
        <div className="relative z-10 text-center px-4">
          <p className="font-accent text-secondary-300 italic text-lg md:text-xl mb-2">Our Masterpieces</p>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold text-white uppercase tracking-tight">Our Projects</h1>
          <div className="w-16 h-0.5 bg-secondary-500 mx-auto mt-4" />
        </div>
      </div>

      {/* Filter Section */}
      <section className="py-8 bg-surface-light dark:bg-dark-100 border-b border-gray-100 dark:border-gray-800">
        <div className="container-custom flex flex-col lg:flex-row gap-6 items-center justify-between">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 justify-center lg:justify-start w-full lg:w-auto">
            <button
              onClick={() => handleCategoryChange('all')}
              className={`px-4 py-2 text-xs tracking-wider uppercase font-medium border transition-all duration-300 ${
                selectedCategory === 'all'
                  ? 'bg-primary-500 text-white border-primary-500'
                  : 'bg-white dark:bg-dark border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:border-primary-500'
              }`}
            >
              All Works
            </button>
            {categories.map((cat) => (
              <button
                key={cat._id}
                onClick={() => handleCategoryChange(cat._id)}
                className={`px-4 py-2 text-xs tracking-wider uppercase font-medium border transition-all duration-300 ${
                  selectedCategory === cat._id
                    ? 'bg-primary-500 text-white border-primary-500'
                    : 'bg-white dark:bg-dark border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:border-primary-500'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Search and Status Dropdown */}
          <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto lg:max-w-md">
            {/* Search Input */}
            <div className="relative flex-1">
              <input
                type="text"
                placeholder="Search projects..."
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                className="w-full pl-10 pr-4 py-2 text-sm bg-white dark:bg-dark border border-gray-200 dark:border-gray-700 text-dark dark:text-white focus:outline-none focus:border-primary-500"
              />
              <FaSearch className="absolute left-3.5 top-3 text-gray-400 text-sm" />
            </div>

            {/* Status Dropdown */}
            <select
              value={selectedStatus}
              onChange={(e) => handleStatusChange(e.target.value)}
              className="px-4 py-2 text-sm bg-white dark:bg-dark border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 focus:outline-none focus:border-primary-500"
            >
              <option value="all">All Statuses</option>
              <option value="completed">Completed</option>
              <option value="ongoing">Ongoing</option>
              <option value="upcoming">Upcoming</option>
            </select>
          </div>

        </div>
      </section>

      {/* Projects Grid Section */}
      <section className="py-16 md:py-24 bg-white dark:bg-dark">
        <div className="container-custom">
          {loading ? (
            <div className="py-20"><Loader /></div>
          ) : projects.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-500 dark:text-gray-400 text-lg">No projects found matching your filters.</p>
              <button 
                onClick={() => { setSearch(''); setSelectedCategory('all'); setSelectedStatus('all'); setPage(1); }} 
                className="btn-primary mt-6 btn-sm"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <AnimatePresence mode="popLayout">
                  {projects.map((project, idx) => (
                    <motion.div
                      key={project._id}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -30 }}
                      transition={{ duration: 0.5, delay: idx * 0.05 }}
                      layout
                      className="group flex flex-col"
                    >
                      <Link to={`/projects/${project.slug}`} className="flex-1 flex flex-col">
                        {/* Image Container with Zoom effect */}
                        <div className="relative overflow-hidden aspect-[4/3] bg-gray-100 dark:bg-dark-100 mb-4 shadow-sm group">
                          {project.coverImage?.url ? (
                            <img
                              src={project.coverImage.url}
                              alt={project.title}
                              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                              loading="lazy"
                            />
                          ) : (
                            <div className="w-full h-full bg-primary-800/10 flex items-center justify-center text-primary-500/20 font-bold">
                              No Image Available
                            </div>
                          )}

                          {/* Hover Overlay */}
                          <div className="absolute inset-0 bg-dark/65 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6 z-10">
                            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-secondary-300 flex items-center gap-1.5 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                              View Details <FaChevronRight className="text-[10px]" />
                            </span>
                          </div>

                          {/* Status Badge */}
                          <span className="absolute top-4 left-4 z-20 text-[10px] tracking-widest uppercase font-semibold px-2.5 py-1 bg-white/95 dark:bg-dark/95 text-primary-500 shadow-sm">
                            {project.status}
                          </span>
                        </div>

                        {/* Text details */}
                        <div className="space-y-1">
                          <p className="text-[11px] uppercase tracking-widest text-secondary-500 font-medium">
                            {project.category?.name || 'Architecture'}
                          </p>
                          <h3 className="font-heading text-lg font-bold text-primary-500 dark:text-white uppercase transition-colors group-hover:text-secondary-500">
                            {project.title}
                          </h3>
                          <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400 font-light mt-2 pt-1 border-t border-gray-100 dark:border-gray-800">
                            {project.location && (
                              <span className="flex items-center gap-1">
                                <FaMapMarkerAlt className="text-secondary-400 text-[11px]" />
                                {project.location}
                              </span>
                            )}
                            {project.completionDate && (
                              <span className="flex items-center gap-1">
                                <FaCalendarAlt className="text-secondary-400 text-[11px]" />
                                {new Date(project.completionDate).getFullYear()}
                              </span>
                            )}
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Pagination Controls */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-2 mt-16 pt-8 border-t border-gray-100 dark:border-gray-800">
                  <button
                    onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                    disabled={page === 1}
                    className="p-3 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:border-primary-500 hover:text-primary-500 disabled:opacity-50 disabled:hover:border-gray-200 disabled:hover:text-gray-300 transition-colors"
                  >
                    <FaChevronLeft className="text-xs" />
                  </button>
                  {[...Array(totalPages)].map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setPage(i + 1)}
                      className={`w-10 h-10 border text-sm font-medium transition-all duration-300 ${
                        page === i + 1
                          ? 'bg-primary-500 text-white border-primary-500'
                          : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:border-primary-500'
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                  <button
                    onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
                    disabled={page === totalPages}
                    className="p-3 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:border-primary-500 hover:text-primary-500 disabled:opacity-50 disabled:hover:border-gray-200 disabled:hover:text-gray-300 transition-colors"
                  >
                    <FaChevronRight className="text-xs" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
};

export default Projects;
