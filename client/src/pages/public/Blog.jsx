/**
 * Blog Page — Architectural insights blog with search, categories, and tag filtering
 */

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { useSelector } from 'react-redux';
import { FaSearch, FaCalendarAlt, FaUser, FaClock, FaChevronRight, FaChevronLeft } from 'react-icons/fa';
import api from '../../services/api';
import Loader from '../../components/common/Loader';

const Blog = () => {
  const settings = useSelector((state) => state.settings.data);
  const [blogs, setBlogs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [recent, setRecent] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters State
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedTag, setSelectedTag] = useState('');

  // Pagination State
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 6;

  // Fetch Categories and Recent Posts once
  useEffect(() => {
    const fetchMetadata = async () => {
      try {
        const [catRes, recentRes] = await Promise.all([
          api.get('/blog-categories'),
          api.get('/blogs?status=published&limit=4&sort=-publishedDate'),
        ]);
        setCategories(catRes.data.data || []);
        setRecent(recentRes.data.data || []);
      } catch (err) {
        console.error('Error fetching blog categories/recent posts:', err);
      }
    };
    fetchMetadata();
  }, []);

  // Fetch Blogs when filter/page changes
  useEffect(() => {
    const fetchBlogs = async () => {
      setLoading(true);
      try {
        let query = `/blogs?status=published&page=${page}&limit=${limit}&sort=-publishedDate`;
        
        if (search) {
          query += `&search=${encodeURIComponent(search)}`;
        }
        if (selectedCategory !== 'all') {
          query += `&category=${selectedCategory}`;
        }
        if (selectedTag) {
          query += `&tag=${encodeURIComponent(selectedTag)}`;
        }

        const { data } = await api.get(query);
        setBlogs(data.data || []);
        if (data.pagination) {
          setTotalPages(data.pagination.pages || 1);
        }
      } catch (err) {
        console.error('Error fetching blogs:', err);
      } finally {
        setLoading(false);
      }
    };

    const handler = setTimeout(() => {
      fetchBlogs();
    }, 300);

    return () => clearTimeout(handler);
  }, [search, selectedCategory, selectedTag, page]);

  const handleCategoryChange = (catId) => {
    setSelectedCategory(catId);
    setSelectedTag(''); // Clear tag when category changes
    setPage(1);
  };

  const handleTagClick = (tag) => {
    setSelectedTag(tag);
    setSelectedCategory('all'); // Clear category when tag selected
    setPage(1);
  };

  // Get all unique tags from currently loaded blogs for the tag cloud
  const allTags = Array.from(
    new Set(blogs.reduce((acc, curr) => [...acc, ...(curr.tags || [])], []))
  ).slice(0, 10);

  // Split out the featured blog (usually the first/latest one)
  const featuredBlog = page === 1 && blogs.length > 0 ? blogs[0] : null;
  const standardBlogs = featuredBlog ? blogs.slice(1) : blogs;

  return (
    <>
      <Helmet>
        <title>Journal & Insights | {settings?.siteName || 'Groundscape Architects'}</title>
        <meta name="description" content="Read articles, updates, and design tips written by our design professionals about sustainable architecture and interior trends." />
      </Helmet>

      {/* Hero Page Header */}
      <div className="relative h-[45vh] flex items-center justify-center bg-dark overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-25" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200)' }} />
        <div className="absolute inset-0 bg-gradient-to-t from-dark to-transparent" />
        <div className="relative z-10 text-center px-4">
          <p className="font-accent text-secondary-300 italic text-lg md:text-xl mb-2">Architectural Journal</p>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold text-white uppercase tracking-tight">Our Insights</h1>
          <div className="w-16 h-0.5 bg-secondary-500 mx-auto mt-4" />
        </div>
      </div>

      {/* Main Blog Page Section */}
      <section className="py-20 bg-white dark:bg-dark">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Side: Blog List */}
            <div className="lg:col-span-8 space-y-16">
              
              {loading && blogs.length === 0 ? (
                <Loader />
              ) : blogs.length === 0 ? (
                <div className="text-center py-20 bg-surface-light dark:bg-dark-100 p-8 border border-gray-150 dark:border-gray-800">
                  <p className="text-gray-500 dark:text-gray-400 text-lg">No articles found matching your criteria.</p>
                  <button 
                    onClick={() => { setSearch(''); setSelectedCategory('all'); setSelectedTag(''); setPage(1); }} 
                    className="btn-primary mt-6 btn-sm"
                  >
                    Clear Filters
                  </button>
                </div>
              ) : (
                <>
                  {/* Featured Post Card (Top of page 1) */}
                  {featuredBlog && (
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="group bg-surface-light dark:bg-dark-100 border border-gray-150 dark:border-gray-800 overflow-hidden flex flex-col md:flex-row shadow-sm hover:shadow-md transition-shadow duration-300"
                    >
                      <Link to={`/blog/${featuredBlog.slug}`} className="md:w-1/2 overflow-hidden aspect-[4/3] md:aspect-auto">
                        {featuredBlog.featuredImage?.url ? (
                          <img 
                            src={featuredBlog.featuredImage.url} 
                            alt={featuredBlog.title} 
                            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-103"
                          />
                        ) : (
                          <div className="w-full h-full bg-primary-800/10 flex items-center justify-center text-primary-500/20 font-bold">No Image</div>
                        )}
                      </Link>
                      
                      <div className="md:w-1/2 p-8 flex flex-col justify-between space-y-6">
                        <div className="space-y-3">
                          <div className="flex items-center gap-4 text-[10px] uppercase tracking-widest text-secondary-500 font-semibold">
                            <span>{featuredBlog.category?.name || 'Design'}</span>
                            <span>&bull;</span>
                            <span className="flex items-center gap-1"><FaClock /> {featuredBlog.readingTime || 1} min read</span>
                          </div>

                          <Link to={`/blog/${featuredBlog.slug}`}>
                            <h2 className="font-heading text-2xl font-bold text-primary-500 dark:text-white uppercase transition-colors group-hover:text-secondary-500 leading-tight">
                              {featuredBlog.title}
                            </h2>
                          </Link>

                          <p className="text-gray-500 dark:text-gray-400 font-light text-sm line-clamp-3 leading-relaxed">
                            {featuredBlog.excerpt || featuredBlog.content?.replace(/<[^>]*>/g, '') || ''}
                          </p>
                        </div>

                        <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-800">
                          <div className="flex items-center gap-2">
                            <FaUser className="text-secondary-500 text-xs" />
                            <span className="text-[11px] uppercase tracking-widest font-semibold text-gray-600 dark:text-gray-300">
                              {featuredBlog.author?.name || 'Admin'}
                            </span>
                          </div>
                          <span className="text-[11px] text-gray-500 flex items-center gap-1 font-light">
                            <FaCalendarAlt /> {new Date(featuredBlog.publishedDate).toLocaleDateString(undefined, {month: 'short', day: 'numeric', year: 'numeric'})}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Standard Posts Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <AnimatePresence mode="popLayout">
                      {standardBlogs.map((blog, idx) => (
                        <motion.div
                          key={blog._id}
                          initial={{ opacity: 0, y: 30 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -30 }}
                          transition={{ duration: 0.5, delay: idx * 0.05 }}
                          layout
                          className="group bg-surface-light dark:bg-dark-100 border border-gray-150 dark:border-gray-800 flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                        >
                          <Link to={`/blog/${blog.slug}`} className="flex-1 flex flex-col">
                            <div className="overflow-hidden aspect-[16/10] bg-gray-150 relative">
                              {blog.featuredImage?.url ? (
                                <img src={blog.featuredImage.url} alt={blog.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103" />
                              ) : (
                                <div className="w-full h-full bg-primary-800/10 flex items-center justify-center text-primary-500/20 font-bold">No Image</div>
                              )}
                              <span className="absolute top-4 left-4 text-[9px] tracking-widest uppercase font-semibold px-2.5 py-1 bg-white/95 dark:bg-dark/95 text-primary-500">
                                {blog.category?.name || 'Design'}
                              </span>
                            </div>

                            <div className="p-6 space-y-3">
                              <h3 className="font-heading text-lg font-bold text-primary-500 dark:text-white uppercase transition-colors group-hover:text-secondary-500 line-clamp-2">
                                {blog.title}
                              </h3>
                              <p className="text-gray-500 dark:text-gray-400 font-light text-xs line-clamp-3 leading-relaxed">
                                {blog.excerpt || blog.content?.replace(/<[^>]*>/g, '') || ''}
                              </p>
                            </div>
                          </Link>

                          <div className="p-6 pt-0 border-t border-gray-150/50 dark:border-gray-800/50 mt-4 flex items-center justify-between text-[11px] text-gray-500">
                            <span className="flex items-center gap-1"><FaClock /> {blog.readingTime || 1} min read</span>
                            <span className="flex items-center gap-1"><FaCalendarAlt /> {new Date(blog.publishedDate).toLocaleDateString(undefined, {month: 'short', day: 'numeric'})}</span>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>

                  {/* Pagination Controls */}
                  {totalPages > 1 && (
                    <div className="flex justify-center items-center gap-2 pt-8 border-t border-gray-100 dark:border-gray-800">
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

            {/* Right Side: Sidebar */}
            <div className="lg:col-span-4 space-y-10">
              
              {/* Search Bar */}
              <div className="bg-surface-light dark:bg-dark-100 border border-gray-150 dark:border-gray-800 p-6">
                <h4 className="font-heading text-xs uppercase tracking-widest text-primary-500 dark:text-white font-bold mb-4">
                  Search Journal
                </h4>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search articles..."
                    value={search}
                    onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                    className="w-full pl-10 pr-4 py-2.5 text-xs bg-white dark:bg-dark border border-gray-200 dark:border-gray-700 text-dark dark:text-white focus:outline-none focus:border-primary-500"
                  />
                  <FaSearch className="absolute left-3.5 top-3 text-gray-400 text-sm" />
                </div>
              </div>

              {/* Categories */}
              {categories.length > 0 && (
                <div className="bg-surface-light dark:bg-dark-100 border border-gray-150 dark:border-gray-800 p-6">
                  <h4 className="font-heading text-xs uppercase tracking-widest text-primary-500 dark:text-white font-bold mb-4 pb-2 border-b border-gray-200 dark:border-gray-800">
                    Categories
                  </h4>
                  <div className="flex flex-col gap-1.5">
                    <button
                      onClick={() => handleCategoryChange('all')}
                      className={`text-left text-xs uppercase tracking-wider py-1 font-medium transition-colors ${
                        selectedCategory === 'all'
                          ? 'text-secondary-500 font-bold'
                          : 'text-gray-600 dark:text-gray-400 hover:text-primary-500'
                      }`}
                    >
                      All Articles
                    </button>
                    {categories.map((cat) => (
                      <button
                        key={cat._id}
                        onClick={() => handleCategoryChange(cat._id)}
                        className={`text-left text-xs uppercase tracking-wider py-1 font-medium transition-colors ${
                          selectedCategory === cat._id
                            ? 'text-secondary-500 font-bold'
                            : 'text-gray-600 dark:text-gray-400 hover:text-primary-500'
                        }`}
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Recent Articles */}
              {recent.length > 0 && (
                <div className="bg-surface-light dark:bg-dark-100 border border-gray-150 dark:border-gray-800 p-6">
                  <h4 className="font-heading text-xs uppercase tracking-widest text-primary-500 dark:text-white font-bold mb-5 pb-2 border-b border-gray-200 dark:border-gray-800">
                    Recent Stories
                  </h4>
                  <div className="space-y-4">
                    {recent.map((post) => (
                      <div key={post._id} className="flex gap-3 items-center group">
                        <Link to={`/blog/${post.slug}`} className="w-14 h-14 bg-gray-100 flex-shrink-0 overflow-hidden shadow-sm">
                          {post.featuredImage?.url ? (
                            <img src={post.featuredImage.url} alt={post.title} className="w-full h-full object-cover transition-transform group-hover:scale-103" />
                          ) : (
                            <div className="w-full h-full bg-primary-500/5" />
                          )}
                        </Link>
                        <div className="space-y-1 min-w-0">
                          <Link to={`/blog/${post.slug}`} className="block text-xs uppercase tracking-tight text-primary-500 dark:text-white font-bold leading-tight hover:text-secondary-500 group-hover:text-secondary-500 transition-colors truncate">
                            {post.title}
                          </Link>
                          <span className="block text-[10px] text-gray-500 font-light">
                            {new Date(post.publishedDate).toLocaleDateString(undefined, {month: 'short', day: 'numeric'})}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tags Cloud */}
              {allTags.length > 0 && (
                <div className="bg-surface-light dark:bg-dark-100 border border-gray-150 dark:border-gray-800 p-6">
                  <h4 className="font-heading text-xs uppercase tracking-widest text-primary-500 dark:text-white font-bold mb-4 pb-2 border-b border-gray-200 dark:border-gray-800">
                    Popular Tags
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {allTags.map((tag, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleTagClick(tag)}
                        className={`px-3 py-1.5 text-[10px] tracking-wider uppercase font-semibold border transition-all ${
                          selectedTag === tag
                            ? 'bg-secondary-500 text-white border-secondary-500'
                            : 'bg-white dark:bg-dark border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-secondary-500 hover:text-secondary-500'
                        }`}
                      >
                        #{tag}
                      </button>
                    ))}
                    {selectedTag && (
                      <button 
                        onClick={() => setSelectedTag('')} 
                        className="px-3 py-1.5 text-[10px] tracking-wider uppercase font-bold text-red-500 border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/20"
                      >
                        Reset Tag
                      </button>
                    )}
                  </div>
                </div>
              )}

            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default Blog;
