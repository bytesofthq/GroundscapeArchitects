/**
 * Manage Pages — Static & Custom Pages CMS Admin Page
 */

import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { 
  HiOutlineCollection, HiOutlinePlus, HiOutlineTrash, HiOutlinePencil, 
  HiOutlineX 
} from 'react-icons/hi';
import api from '../../services/api';
import Loader from '../../components/common/Loader';

const ManagePages = () => {
  const [pages, setPages] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form Drawer States
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  
  const [formData, setFormData] = useState({
    title: '',
    bannerImage: { url: '' },
    content: '',
    isPublished: true,
  });

  const [submitting, setSubmitting] = useState(false);

  const fetchPages = async () => {
    try {
      const { data } = await api.get('/pages');
      setPages(data.data || []);
    } catch (err) {
      console.error('Error fetching admin pages:', err);
      toast.error('Could not load custom pages.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPages();
  }, []);

  const handleOpenNew = () => {
    setEditId(null);
    setFormData({
      title: '',
      bannerImage: { url: '' },
      content: '',
      isPublished: true,
    });
    setDrawerOpen(true);
  };

  const handleOpenEdit = (item) => {
    setEditId(item._id);
    setFormData({
      title: item.title || '',
      bannerImage: { url: item.bannerImage?.url || '' },
      content: item.content || '',
      isPublished: item.isPublished !== false,
    });
    setDrawerOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this custom page permanently?')) return;
    try {
      await api.delete(`/pages/${id}`);
      toast.success('Page deleted successfully.');
      setPages(prev => prev.filter(c => c._id !== id));
    } catch (err) {
      console.error(err);
      toast.error('Failed to delete custom page.');
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name === 'bannerImageUrl') {
      setFormData(prev => ({
        ...prev,
        bannerImage: { ...prev.bannerImage, url: value }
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
      if (editId) {
        await api.put(`/pages/${editId}`, formData);
        toast.success('Page updated successfully.');
      } else {
        await api.post('/pages', formData);
        toast.success('New page created.');
      }
      setDrawerOpen(false);
      fetchPages();
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || 'Failed to save page.');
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
          <HiOutlineCollection className="w-5 h-5 text-secondary-500" />
          <span className="text-sm font-semibold uppercase tracking-wider text-primary-500 dark:text-white">Custom Pages CMS ({pages.length})</span>
        </div>
        <button
          onClick={handleOpenNew}
          className="btn-primary btn-sm flex items-center gap-1.5"
        >
          <HiOutlinePlus /> Create Page
        </button>
      </div>

      {/* Pages Table */}
      <div className="bg-white dark:bg-dark-100 border border-gray-150 dark:border-gray-800 overflow-x-auto rounded-sm">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-surface-light dark:bg-dark border-b border-gray-150 dark:border-gray-800 text-[10px] uppercase tracking-wider text-gray-500 font-bold">
              <th className="p-4">Page Title</th>
              <th className="p-4">Slug Identifier</th>
              <th className="p-4">Link URL Path</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {pages.map((item) => (
              <tr key={item._id} className="border-b border-gray-100 dark:border-gray-855 hover:bg-gray-50/50 dark:hover:bg-dark/20 text-gray-700 dark:text-gray-300">
                <td className="p-4 font-bold text-primary-500 dark:text-white uppercase">{item.title}</td>
                <td className="p-4 font-mono text-[11px] text-gray-550">{item.slug}</td>
                <td className="p-4 font-mono text-[11px]">
                  {item.slug === 'privacy-policy' || item.slug === 'terms' ? `/${item.slug}` : `/page/${item.slug}`}
                </td>
                <td className="p-4">
                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase border ${
                    item.isPublished
                      ? 'text-green-500 bg-green-500/10 border-green-500/20'
                      : 'text-gray-400 bg-gray-500/10 border-gray-500/10'
                  }`}>
                    {item.isPublished ? 'Published' : 'Draft'}
                  </span>
                </td>
                <td className="p-4 text-center space-x-2">
                  <button
                    onClick={() => handleOpenEdit(item)}
                    className="p-1.5 bg-secondary-500/5 text-secondary-500 border border-secondary-500/20 hover:bg-secondary-500 hover:text-white transition-colors"
                  >
                    <HiOutlinePencil className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(item._id)}
                    className="p-1.5 bg-red-500/5 text-red-500 border border-red-500/20 hover:bg-red-50 hover:text-red-655 transition-colors"
                  >
                    <HiOutlineTrash className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
            {pages.length === 0 && (
              <tr>
                <td colSpan="5" className="p-8 text-center text-gray-500">No custom pages compiled. Click "Create Page" to add one.</td>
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
                {editId ? 'Modify Page' : 'Create Custom Page'}
              </h3>
              <button onClick={() => setDrawerOpen(false)} className="p-2 text-gray-400 hover:text-white">
                <HiOutlineX className="w-5 h-5" />
              </button>
            </div>

            {/* Drawer Form Body */}
            <form onSubmit={handleSubmit} className="flex-1 p-8 space-y-6">
              
              {/* Row 1: Title */}
              <div>
                <label className="input-label">Page Title *</label>
                <input 
                  type="text" 
                  name="title"
                  value={formData.title} 
                  onChange={handleInputChange}
                  required
                  placeholder="e.g. Terms of Service"
                  className="input-field" 
                />
              </div>

              {/* Row 2: Banner Image URL */}
              <div>
                <label className="input-label">Page Banner Cover Image URL</label>
                <input 
                  type="url" 
                  name="bannerImageUrl"
                  value={formData.bannerImage.url} 
                  onChange={handleInputChange}
                  placeholder="https://images.unsplash.com/..."
                  className="input-field" 
                />
              </div>

              {/* HTML Content Editor */}
              <div>
                <label className="input-label">Page markup content (HTML format text) *</label>
                <textarea 
                  name="content" 
                  rows="14"
                  value={formData.content}
                  onChange={handleInputChange}
                  required
                  placeholder="<h2>Subheading</h2><p>Write your detailed page guidelines here...</p>"
                  className="input-field font-mono text-xs"
                />
              </div>

              {/* Active Toggle */}
              <div className="flex items-center pt-2">
                <label className="flex items-center gap-2 cursor-pointer select-none text-xs font-semibold text-gray-700 dark:text-gray-300">
                  <input 
                    type="checkbox" 
                    name="isPublished"
                    checked={formData.isPublished}
                    onChange={handleInputChange}
                    className="w-4 h-4 text-primary-500 rounded border-gray-300 focus:ring-primary-500 cursor-pointer"
                  />
                  Publish Page / Make Available
                </label>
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
                {submitting ? 'Saving...' : 'Save Page'}
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default ManagePages;
