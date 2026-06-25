/**
 * Manage Blogs — Blog CMS Admin Page
 */

import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { 
  HiOutlinePencil, HiOutlineTrash, HiOutlinePlus, HiOutlineDocumentText, 
  HiOutlineX, HiOutlineEye 
} from 'react-icons/hi';
import api from '../../services/api';
import Loader from '../../components/common/Loader';

const ManageBlogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form Drawer States
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    tags: '',
    featuredImage: { url: '' },
    excerpt: '',
    content: '',
    status: 'draft',
    isFeatured: false,
    readingTime: 3,
  });

  const [submitting, setSubmitting] = useState(false);

  const fetchBlogsAndCategories = async () => {
    try {
      const [blogRes, catRes] = await Promise.all([
        api.get('/blogs?limit=100&sort=-createdAt'),
        api.get('/blog-categories')
      ]);
      setBlogs(blogRes.data.data || []);
      setCategories(catRes.data.data || []);
      
      // Auto select first category if available
      if (catRes.data.data?.length > 0 && !formData.category) {
        setFormData(prev => ({ ...prev, category: catRes.data.data[0]._id }));
      }
    } catch (err) {
      console.error('Error fetching admin blog data:', err);
      toast.error('Could not load blog records.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogsAndCategories();
  }, []);

  const handleOpenNew = () => {
    setEditId(null);
    setFormData({
      title: '',
      category: categories[0]?._id || '',
      tags: '',
      featuredImage: { url: '' },
      excerpt: '',
      content: '',
      status: 'draft',
      isFeatured: false,
      readingTime: 3,
    });
    setDrawerOpen(true);
  };

  const handleOpenEdit = (blog) => {
    setEditId(blog._id);
    setFormData({
      title: blog.title || '',
      category: blog.category?._id || blog.category || '',
      tags: blog.tags ? blog.tags.join(', ') : '',
      featuredImage: { url: blog.featuredImage?.url || '' },
      excerpt: blog.excerpt || '',
      content: blog.content || '',
      status: blog.status || 'draft',
      isFeatured: !!blog.isFeatured,
      readingTime: blog.readingTime || 3,
    });
    setDrawerOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this blog post?')) return;
    try {
      await api.delete(`/blogs/${id}`);
      toast.success('Blog post deleted successfully.');
      setBlogs(prev => prev.filter(item => item._id !== id));
    } catch (err) {
      console.error(err);
      toast.error('Failed to delete blog.');
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name === 'featuredImageUrl') {
      setFormData(prev => ({
        ...prev,
        featuredImage: { ...prev.featuredImage, url: value }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.content) {
      toast.error('Title and Content are required.');
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        ...formData,
        tags: formData.tags.split(',').map(tag => tag.trim()).filter(Boolean),
      };

      if (editId) {
        await api.put(`/blogs/${editId}`, payload);
        toast.success('Blog post updated successfully.');
      } else {
        await api.post('/blogs', payload);
        toast.success('New blog post created.');
      }
      setDrawerOpen(false);
      fetchBlogsAndCategories();
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || 'Failed to save blog post.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="space-y-6">
      
      {/* Header Controls */}
      <div className="flex justify-between items-center bg-white dark:bg-dark-100 p-4 border border-gray-150 dark:border-gray-800 rounded-sm">
        <div className="flex items-center gap-2">
          <HiOutlineDocumentText className="w-5 h-5 text-secondary-500" />
          <span className="text-sm font-semibold uppercase tracking-wider text-primary-500 dark:text-white">Blog CMS ({blogs.length})</span>
        </div>
        <button
          onClick={handleOpenNew}
          className="btn-primary btn-sm flex items-center gap-1.5"
        >
          <HiOutlinePlus /> Add Article
        </button>
      </div>

      {/* Blogs Table */}
      <div className="bg-white dark:bg-dark-100 border border-gray-150 dark:border-gray-800 overflow-x-auto rounded-sm">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-surface-light dark:bg-dark border-b border-gray-150 dark:border-gray-800 text-[10px] uppercase tracking-wider text-gray-500 font-bold">
              <th className="p-4">Cover</th>
              <th className="p-4">Title</th>
              <th className="p-4">Category</th>
              <th className="p-4">Views</th>
              <th className="p-4">Featured</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {blogs.map((blog) => (
              <tr key={blog._id} className="border-b border-gray-100 dark:border-gray-850 hover:bg-gray-50/50 dark:hover:bg-dark/20 text-gray-700 dark:text-gray-300">
                <td className="p-4">
                  <div className="w-10 h-10 bg-gray-100 dark:bg-dark overflow-hidden shadow-sm">
                    {blog.featuredImage?.url ? (
                      <img src={blog.featuredImage.url} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full bg-primary-500/5" />
                    )}
                  </div>
                </td>
                <td className="p-4 font-semibold uppercase">{blog.title}</td>
                <td className="p-4 uppercase">{blog.category?.name || 'Design'}</td>
                <td className="p-4 font-mono">{blog.views || 0}</td>
                <td className="p-4">
                  {blog.isFeatured ? (
                    <span className="text-yellow-500 bg-yellow-500/10 px-2 py-0.5 rounded font-bold uppercase text-[9px] tracking-widest border border-yellow-500/20">Featured</span>
                  ) : (
                    <span className="text-gray-400 font-light">-</span>
                  )}
                </td>
                <td className="p-4">
                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase border ${
                    blog.status === 'published'
                      ? 'text-green-500 bg-green-500/10 border-green-500/20'
                      : 'text-gray-400 bg-gray-500/10 border-gray-500/10'
                  }`}>
                    {blog.status}
                  </span>
                </td>
                <td className="p-4 text-center space-x-2">
                  <button
                    onClick={() => handleOpenEdit(blog)}
                    className="p-1.5 bg-secondary-500/5 text-secondary-500 border border-secondary-500/20 hover:bg-secondary-500 hover:text-white transition-colors"
                  >
                    <HiOutlinePencil className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(blog._id)}
                    className="p-1.5 bg-red-500/5 text-red-500 border border-red-500/20 hover:bg-red-50 hover:text-red-600 transition-colors"
                  >
                    <HiOutlineTrash className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
            {blogs.length === 0 && (
              <tr>
                <td colSpan="7" className="p-8 text-center text-gray-500">No blog articles found. Click "Add Article" to draft one.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Editor Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex justify-end" onClick={() => setDrawerOpen(false)}>
          <div className="w-full max-w-2xl bg-white dark:bg-dark h-full shadow-2xl overflow-y-auto flex flex-col justify-between" onClick={(e) => e.stopPropagation()}>
            
            {/* Drawer Header */}
            <div className="p-6 border-b border-gray-150 dark:border-gray-800 bg-surface-light dark:bg-dark-100 flex justify-between items-center">
              <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-primary-500 dark:text-white">
                {editId ? 'Modify Blog Post' : 'Draft New Blog Post'}
              </h3>
              <button onClick={() => setDrawerOpen(false)} className="p-2 text-gray-400 hover:text-white">
                <HiOutlineX className="w-5 h-5" />
              </button>
            </div>

            {/* Drawer Form Body */}
            <form onSubmit={handleSubmit} className="flex-1 p-8 space-y-6">
              
              {/* Row 1: Title & Category */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="input-label">Article Title *</label>
                  <input 
                    type="text" 
                    name="title"
                    value={formData.title} 
                    onChange={handleInputChange}
                    required
                    className="input-field" 
                  />
                </div>
                <div>
                  <label className="input-label">Blog Category</label>
                  <select 
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="input-field"
                  >
                    {categories.map(cat => (
                      <option key={cat._id} value={cat._id}>{cat.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Row 2: Reading Time & Tags */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="input-label">Estimated Reading Time (Minutes)</label>
                  <input 
                    type="number" 
                    name="readingTime"
                    value={formData.readingTime} 
                    onChange={handleInputChange}
                    className="input-field" 
                  />
                </div>
                <div>
                  <label className="input-label">Tags (comma separated)</label>
                  <input 
                    type="text" 
                    name="tags"
                    value={formData.tags} 
                    onChange={handleInputChange}
                    placeholder="trends, architecture, sustainability"
                    className="input-field" 
                  />
                </div>
              </div>

              {/* Cover Image URL */}
              <div>
                <label className="input-label">Featured Image URL</label>
                <input 
                  type="url" 
                  name="featuredImageUrl"
                  value={formData.featuredImage.url} 
                  onChange={handleInputChange}
                  placeholder="https://images.unsplash.com/..."
                  className="input-field" 
                />
              </div>

              {/* Excerpt Narrative */}
              <div>
                <label className="input-label">Excerpt / Short Summary</label>
                <textarea 
                  name="excerpt" 
                  rows="3"
                  value={formData.excerpt}
                  onChange={handleInputChange}
                  className="input-field"
                />
              </div>

              {/* Blog Content Markup */}
              <div>
                <label className="input-label">Article Body Content (HTML / Markdown Text) *</label>
                <textarea 
                  name="content" 
                  rows="10"
                  value={formData.content}
                  onChange={handleInputChange}
                  required
                  placeholder="<p>Write your detailed article here...</p>"
                  className="input-field font-mono text-xs"
                />
              </div>

              {/* Flags */}
              <div className="flex gap-6 items-center pt-4">
                <label className="flex items-center gap-2 cursor-pointer select-none text-xs font-semibold text-gray-700 dark:text-gray-300">
                  <input 
                    type="checkbox" 
                    name="isFeatured"
                    checked={formData.isFeatured}
                    onChange={handleInputChange}
                    className="w-4 h-4 text-primary-500 rounded border-gray-300 focus:ring-primary-500 cursor-pointer"
                  />
                  Featured Article
                </label>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">Publish Status:</span>
                  <select 
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                    className="px-3 py-1.5 text-xs bg-gray-50 border border-gray-250 font-semibold focus:outline-none"
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                  </select>
                </div>
              </div>

            </form>

            {/* Submit Action Bar */}
            <div className="p-6 border-t border-gray-150 dark:border-gray-800 bg-surface-light dark:bg-dark-100 flex justify-end gap-3">
              <button 
                type="button" 
                onClick={() => setDrawerOpen(false)}
                className="px-6 py-2.5 border border-gray-300 text-xs font-semibold uppercase tracking-wider text-gray-650 hover:bg-gray-100 dark:hover:bg-dark-50 rounded-none transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                onClick={handleSubmit}
                disabled={submitting}
                className="btn-primary btn-sm min-w-[120px]"
              >
                {submitting ? 'Saving...' : 'Save Post'}
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default ManageBlogs;
