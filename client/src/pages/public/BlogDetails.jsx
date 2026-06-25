/**
 * Blog Details Page — Displays full article content with author details and related posts
 */

import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useSelector } from 'react-redux';
import { 
  FaArrowLeft, FaCalendarAlt, FaUser, FaClock, 
  FaTags, FaChevronRight, FaHeart, FaEye, FaSearch 
} from 'react-icons/fa';
import api from '../../services/api';
import Loader from '../../components/common/Loader';

const BlogDetails = () => {
  const { slug } = useParams();
  const settings = useSelector((state) => state.settings.data);
  const [blog, setBlog] = useState(null);
  const [categories, setCategories] = useState([]);
  const [recent, setRecent] = useState([]);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);

  // Search input in sidebar
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchArticleDetails = async () => {
      setLoading(true);
      try {
        const { data } = await api.get(`/blogs/slug/${slug}`);
        const currentPost = data.data;
        setBlog(currentPost);

        // Fetch categories & recent list for sidebar, plus related posts
        const [catRes, recentRes, relatedRes] = await Promise.all([
          api.get('/blog-categories'),
          api.get('/blogs?status=published&limit=5&sort=-publishedDate'),
          currentPost?.category?._id
            ? api.get(`/blogs?status=published&category=${currentPost.category._id}&limit=3`)
            : Promise.resolve({ data: { data: [] } }),
        ]);

        setCategories(catRes.data.data || []);
        setRecent(recentRes.data.data || []);
        setRelated(
          (relatedRes.data.data || []).filter((post) => post._id !== currentPost._id)
        );
      } catch (err) {
        console.error('Error fetching blog details:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchArticleDetails();
  }, [slug]);

  if (loading) {
    return <Loader />;
  }

  if (!blog) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-surface-light dark:bg-dark py-20">
        <h2 className="font-heading text-2xl uppercase text-primary-500 dark:text-white font-bold mb-4">Article Not Found</h2>
        <Link to="/blog" className="btn-primary btn-sm flex items-center gap-2">
          <FaArrowLeft /> Back to Blog
        </Link>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{blog.seoMeta?.title || `${blog.title} | Journal | ${settings?.siteName || 'Groundscape Architects'}`}</title>
        <meta name="description" content={blog.seoMeta?.description || blog.excerpt || 'Read the full article in our design journal.'} />
        {blog.seoMeta?.keywords && <meta name="keywords" content={blog.seoMeta.keywords} />}
      </Helmet>

      {/* Hero Header with Article Meta */}
      <div className="relative h-[55vh] flex items-end bg-dark overflow-hidden">
        {blog.featuredImage?.url ? (
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-35" 
            style={{ backgroundImage: `url(${blog.featuredImage.url})` }}
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-r from-primary-900 to-secondary-900 opacity-40" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/50 to-transparent" />
        <div className="relative z-10 w-full pb-12">
          <div className="container-custom">
            <div className="max-w-4xl space-y-4">
              <Link to="/blog" className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-secondary-300 hover:text-white transition-colors mb-2">
                <FaArrowLeft className="text-[10px]" /> Back to Journal
              </Link>
              <span className="inline-block text-xs uppercase tracking-[0.25em] font-semibold text-secondary-400 bg-secondary-500/10 px-3 py-1 rounded-sm border border-secondary-500/20">
                {blog.category?.name || 'Design Trend'}
              </span>
              <h1 className="font-heading text-2xl sm:text-3xl md:text-5xl font-bold text-white uppercase tracking-tight leading-tight pt-2">
                {blog.title}
              </h1>
              
              <div className="flex flex-wrap items-center gap-6 text-xs text-gray-300 font-light pt-4 border-t border-white/10 mt-6">
                <span className="flex items-center gap-2">
                  <FaUser className="text-secondary-400" /> By {blog.author?.name || 'Admin'}
                </span>
                <span className="flex items-center gap-2">
                  <FaCalendarAlt className="text-secondary-400" /> {new Date(blog.publishedDate).toLocaleDateString(undefined, {month: 'long', day: 'numeric', year: 'numeric'})}
                </span>
                <span className="flex items-center gap-2">
                  <FaClock className="text-secondary-400" /> {blog.readingTime || 1} min read
                </span>
                {blog.views !== undefined && (
                  <span className="flex items-center gap-2">
                    <FaEye className="text-secondary-400" /> {blog.views} views
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <section className="py-20 bg-white dark:bg-dark">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Column: Post Body */}
            <div className="lg:col-span-8 space-y-10">
              
              {/* Excerpt */}
              {blog.excerpt && (
                <div className="p-6 bg-surface-light dark:bg-dark-100 border-l-4 border-secondary-500 text-gray-600 dark:text-gray-300 font-light italic text-base leading-relaxed">
                  {blog.excerpt}
                </div>
              )}

              {/* Rich-Text content body */}
              <div 
                className="prose prose-stone max-w-none dark:prose-invert text-gray-600 dark:text-gray-300 leading-relaxed font-light text-sm md:text-base space-y-6 pt-4"
                dangerouslySetInnerHTML={{ __html: blog.content }}
              />

              {/* Tags panel */}
              {blog.tags && blog.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 items-center pt-8 border-t border-gray-100 dark:border-gray-800">
                  <FaTags className="text-secondary-500 mr-2 text-sm" />
                  {blog.tags.map((tag, idx) => (
                    <span 
                      key={idx} 
                      className="px-2.5 py-1 text-[10px] uppercase font-bold bg-surface-light dark:bg-dark-100 border border-gray-150 dark:border-gray-800 text-gray-600 dark:text-gray-400"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Author signature block */}
              <div className="flex gap-4 p-6 bg-surface-light dark:bg-dark-100 border border-gray-150 dark:border-gray-800 items-center mt-12">
                <div className="w-12 h-12 bg-primary-500/10 rounded-full flex-shrink-0 flex items-center justify-center text-primary-500 text-lg font-bold">
                  {blog.author?.name ? blog.author.name.charAt(0) : 'A'}
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-widest text-gray-400 font-semibold">Author</span>
                  <h4 className="font-heading text-sm font-bold text-primary-500 dark:text-white uppercase">
                    {blog.author?.name || 'Groundscape Architects'}
                  </h4>
                  <p className="text-gray-500 dark:text-gray-400 font-light text-[11px] mt-0.5 leading-relaxed">
                    Written by our team of architecture specialists and architectural correspondents.
                  </p>
                </div>
              </div>

            </div>

            {/* Right Column: Sidebar */}
            <div className="lg:col-span-4 space-y-10">
              
              {/* Search Widget */}
              <div className="bg-surface-light dark:bg-dark-100 border border-gray-150 dark:border-gray-800 p-6">
                <h4 className="font-heading text-xs uppercase tracking-widest text-primary-500 dark:text-white font-bold mb-4">
                  Search Journal
                </h4>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Search articles..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full px-4 py-2.5 text-xs bg-white dark:bg-dark border border-gray-200 dark:border-gray-700 text-dark dark:text-white focus:outline-none focus:border-primary-500"
                  />
                  <Link 
                    to={`/blog?search=${encodeURIComponent(searchQuery)}`}
                    className="p-3 bg-primary-500 text-white font-semibold flex items-center justify-center hover:bg-primary-600 transition-colors"
                  >
                    <FaSearch className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Categories Navigation */}
              {categories.length > 0 && (
                <div className="bg-surface-light dark:bg-dark-100 border border-gray-150 dark:border-gray-800 p-6">
                  <h4 className="font-heading text-xs uppercase tracking-widest text-primary-500 dark:text-white font-bold mb-4 pb-2 border-b border-gray-200 dark:border-gray-800">
                    Categories
                  </h4>
                  <div className="flex flex-col gap-2">
                    {categories.map((cat) => (
                      <Link
                        key={cat._id}
                        to={`/blog?category=${cat._id}`}
                        className="text-xs uppercase tracking-wider py-1 font-semibold text-gray-600 dark:text-gray-400 hover:text-primary-500 flex justify-between items-center group"
                      >
                        <span>{cat.name}</span>
                        <FaChevronRight className="w-2.5 h-2.5 text-gray-400 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Recent articles widget */}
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

            </div>

          </div>
        </div>
      </section>

      {/* Section: Related Articles */}
      {related.length > 0 && (
        <section className="py-20 bg-surface-light dark:bg-dark-100 border-t border-gray-150 dark:border-gray-800">
          <div className="container-custom">
            <h2 className="font-heading text-2xl text-primary-500 dark:text-white uppercase font-bold mb-8">
              Related Articles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {related.map((item) => (
                <div key={item._id} className="group bg-white dark:bg-dark border border-gray-150 dark:border-gray-850 shadow-sm flex flex-col overflow-hidden">
                  <Link to={`/blog/${item.slug}`} className="flex-1 flex flex-col">
                    <div className="overflow-hidden aspect-[16/10] relative bg-gray-50">
                      <img src={item.featuredImage?.url} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103" />
                      <span className="absolute top-4 left-4 text-[9px] tracking-widest uppercase font-semibold px-2 bg-white text-primary-500 shadow-sm">
                        {item.category?.name}
                      </span>
                    </div>
                    <div className="p-6 space-y-2">
                      <h4 className="font-heading text-base font-bold text-primary-500 dark:text-white uppercase tracking-tight group-hover:text-secondary-500 transition-colors line-clamp-2">
                        {item.title}
                      </h4>
                      <p className="text-gray-500 dark:text-gray-400 font-light text-xs line-clamp-2 leading-relaxed">
                        {item.excerpt || item.content?.replace(/<[^>]*>/g, '') || ''}
                      </p>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default BlogDetails;
