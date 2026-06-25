/**
 * Manage Gallery — Gallery CMS Admin Page
 */

import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { 
  HiOutlinePencil, HiOutlineTrash, HiOutlinePlus, HiOutlinePhotograph, 
  HiOutlineX 
} from 'react-icons/hi';
import api from '../../services/api';
import Loader from '../../components/common/Loader';

const ManageGallery = () => {
  const [media, setMedia] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form Drawer States
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  
  const [formData, setFormData] = useState({
    title: '',
    type: 'image',
    category: 'exterior',
    image: { url: '' },
    videoUrl: '',
    caption: '',
    order: 0,
    isActive: true,
  });

  const [submitting, setSubmitting] = useState(false);

  const fetchGallery = async () => {
    try {
      const { data } = await api.get('/gallery?limit=100&sort=order');
      setMedia(data.data || []);
    } catch (err) {
      console.error('Error fetching admin gallery:', err);
      toast.error('Could not load gallery records.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGallery();
  }, []);

  const handleOpenNew = () => {
    setEditId(null);
    setFormData({
      title: '',
      type: 'image',
      category: 'exterior',
      image: { url: '' },
      videoUrl: '',
      caption: '',
      order: media.length,
      isActive: true,
    });
    setDrawerOpen(true);
  };

  const handleOpenEdit = (item) => {
    setEditId(item._id);
    setFormData({
      title: item.title || '',
      type: item.type || 'image',
      category: item.category || 'exterior',
      image: { url: item.image?.url || '' },
      videoUrl: item.videoUrl || '',
      caption: item.caption || '',
      order: item.order || 0,
      isActive: item.isActive !== false,
    });
    setDrawerOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this media item?')) return;
    try {
      await api.delete(`/gallery/${id}`);
      toast.success('Media item deleted successfully.');
      setMedia(prev => prev.filter(item => item._id !== id));
    } catch (err) {
      console.error(err);
      toast.error('Failed to delete media item.');
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name === 'imageUrl') {
      setFormData(prev => ({
        ...prev,
        image: { ...prev.image, url: value }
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
    if (formData.type === 'image' && !formData.image.url) {
      toast.error('Image URL is required for image type.');
      return;
    }
    if (formData.type === 'video' && !formData.videoUrl) {
      toast.error('Video URL is required for video type.');
      return;
    }

    setSubmitting(true);
    try {
      if (editId) {
        await api.put(`/gallery/${editId}`, formData);
        toast.success('Gallery media updated successfully.');
      } else {
        await api.post('/gallery', formData);
        toast.success('New media added to gallery.');
      }
      setDrawerOpen(false);
      fetchGallery();
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || 'Failed to save media item.');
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
          <HiOutlinePhotograph className="w-5 h-5 text-secondary-500" />
          <span className="text-sm font-semibold uppercase tracking-wider text-primary-500 dark:text-white">Media Gallery ({media.length})</span>
        </div>
        <button
          onClick={handleOpenNew}
          className="btn-primary btn-sm flex items-center gap-1.5"
        >
          <HiOutlinePlus /> Add Media
        </button>
      </div>

      {/* Media Table */}
      <div className="bg-white dark:bg-dark-100 border border-gray-150 dark:border-gray-800 overflow-x-auto rounded-sm">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-surface-light dark:bg-dark border-b border-gray-150 dark:border-gray-800 text-[10px] uppercase tracking-wider text-gray-500 font-bold">
              <th className="p-4 w-16 text-center">Order</th>
              <th className="p-4">Media</th>
              <th className="p-4">Title</th>
              <th className="p-4">Type</th>
              <th className="p-4">Category</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {media.map((item) => (
              <tr key={item._id} className="border-b border-gray-100 dark:border-gray-855 hover:bg-gray-50/50 dark:hover:bg-dark/20 text-gray-700 dark:text-gray-300">
                <td className="p-4 text-center font-semibold">{item.order}</td>
                <td className="p-4">
                  <div className="w-12 h-10 bg-gray-100 dark:bg-dark overflow-hidden shadow-sm">
                    {item.image?.url ? (
                      <img src={item.image.url} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full bg-primary-500/5 flex items-center justify-center font-bold text-[10px]">Video</div>
                    )}
                  </div>
                </td>
                <td className="p-4 font-semibold uppercase">{item.title || 'Untitled'}</td>
                <td className="p-4">
                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase border ${
                    item.type === 'video'
                      ? 'text-purple-500 bg-purple-500/10 border-purple-500/20'
                      : 'text-blue-500 bg-blue-500/10 border-blue-500/20'
                  }`}>
                    {item.type}
                  </span>
                </td>
                <td className="p-4 uppercase">{item.category}</td>
                <td className="p-4">
                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase border ${
                    item.isActive
                      ? 'text-green-500 bg-green-500/10 border-green-500/20'
                      : 'text-gray-400 bg-gray-500/10 border-gray-500/10'
                  }`}>
                    {item.isActive ? 'Active' : 'Inactive'}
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
            {media.length === 0 && (
              <tr>
                <td colSpan="7" className="p-8 text-center text-gray-500">No media records found. Click "Add Media" to draft one.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Editor Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex justify-end" onClick={() => setDrawerOpen(false)}>
          <div className="w-full max-w-xl bg-white dark:bg-dark h-full shadow-2xl overflow-y-auto flex flex-col justify-between" onClick={(e) => e.stopPropagation()}>
            
            {/* Drawer Header */}
            <div className="p-6 border-b border-gray-150 dark:border-gray-800 bg-surface-light dark:bg-dark-100 flex justify-between items-center">
              <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-primary-500 dark:text-white">
                {editId ? 'Modify Media item' : 'Draft New Media'}
              </h3>
              <button onClick={() => setDrawerOpen(false)} className="p-2 text-gray-400 hover:text-white">
                <HiOutlineX className="w-5 h-5" />
              </button>
            </div>

            {/* Drawer Form Body */}
            <form onSubmit={handleSubmit} className="flex-1 p-8 space-y-6">
              
              {/* Row 1: Title & Type */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="input-label">Media Title</label>
                  <input 
                    type="text" 
                    name="title"
                    value={formData.title} 
                    onChange={handleInputChange}
                    className="input-field" 
                  />
                </div>
                <div>
                  <label className="input-label">Media Type</label>
                  <select 
                    name="type"
                    value={formData.type}
                    onChange={handleInputChange}
                    className="input-field"
                  >
                    <option value="image">Image Graphic</option>
                    <option value="video">YouTube Video</option>
                  </select>
                </div>
              </div>

              {/* Row 2: Category & Order */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="input-label">Category Group</label>
                  <select 
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="input-field uppercase"
                  >
                    <option value="exterior">Exterior</option>
                    <option value="interior">Interior</option>
                    <option value="landscape">Landscape</option>
                    <option value="construction">Construction Site</option>
                    <option value="sketch">Drawing Blueprint</option>
                  </select>
                </div>
                <div>
                  <label className="input-label">Order Sequence</label>
                  <input 
                    type="number" 
                    name="order"
                    value={formData.order} 
                    onChange={handleInputChange}
                    className="input-field" 
                  />
                </div>
              </div>

              {/* Conditionally show inputs */}
              {formData.type === 'image' ? (
                <div>
                  <label className="input-label">Image File URL *</label>
                  <input 
                    type="url" 
                    name="imageUrl"
                    value={formData.image.url} 
                    onChange={handleInputChange}
                    placeholder="https://images.unsplash.com/..."
                    className="input-field" 
                  />
                </div>
              ) : (
                <div className="space-y-4">
                  <div>
                    <label className="input-label">Video Thumbnail / Cover Image URL</label>
                    <input 
                      type="url" 
                      name="imageUrl"
                      value={formData.image.url} 
                      onChange={handleInputChange}
                      placeholder="https://images.unsplash.com/..."
                      className="input-field" 
                    />
                  </div>
                  <div>
                    <label className="input-label">YouTube Video Link *</label>
                    <input 
                      type="url" 
                      name="videoUrl"
                      value={formData.videoUrl} 
                      onChange={handleInputChange}
                      placeholder="https://www.youtube.com/watch?v=..."
                      className="input-field" 
                    />
                  </div>
                </div>
              )}

              {/* Caption */}
              <div>
                <label className="input-label">Description Caption</label>
                <textarea 
                  name="caption" 
                  rows="3"
                  value={formData.caption}
                  onChange={handleInputChange}
                  placeholder="Completed luxury villa facade view..."
                  className="input-field"
                />
              </div>

              {/* Active Toggle */}
              <div className="flex items-center pt-2">
                <label className="flex items-center gap-2 cursor-pointer select-none text-xs font-semibold text-gray-700 dark:text-gray-300">
                  <input 
                    type="checkbox" 
                    name="isActive"
                    checked={formData.isActive}
                    onChange={handleInputChange}
                    className="w-4 h-4 text-primary-500 rounded border-gray-300 focus:ring-primary-500 cursor-pointer"
                  />
                  Show Media in Gallery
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
                {submitting ? 'Saving...' : 'Save Media'}
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default ManageGallery;
