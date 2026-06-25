/**
 * Manage Testimonials — Testimonial CMS Admin Page
 */

import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { 
  HiOutlinePencil, HiOutlineTrash, HiOutlinePlus, HiOutlineStar, 
  HiOutlineX 
} from 'react-icons/hi';
import api from '../../services/api';
import Loader from '../../components/common/Loader';

const ManageTestimonials = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form Drawer States
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    designation: '',
    photo: { url: '' },
    rating: 5,
    review: '',
    videoReview: '',
    isFeatured: false,
    order: 0,
    isActive: true,
  });

  const [submitting, setSubmitting] = useState(false);

  const fetchReviews = async () => {
    try {
      const { data } = await api.get('/testimonials?limit=100&sort=order');
      setReviews(data.data || []);
    } catch (err) {
      console.error('Error fetching admin reviews:', err);
      toast.error('Could not load testimonials.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const handleOpenNew = () => {
    setEditId(null);
    setFormData({
      name: '',
      company: '',
      designation: '',
      photo: { url: '' },
      rating: 5,
      review: '',
      videoReview: '',
      isFeatured: false,
      order: reviews.length,
      isActive: true,
    });
    setDrawerOpen(true);
  };

  const handleOpenEdit = (item) => {
    setEditId(item._id);
    setFormData({
      name: item.name || '',
      company: item.company || '',
      designation: item.designation || '',
      photo: { url: item.photo?.url || '' },
      rating: item.rating || 5,
      review: item.review || '',
      videoReview: item.videoReview || '',
      isFeatured: !!item.isFeatured,
      order: item.order || 0,
      isActive: item.isActive !== false,
    });
    setDrawerOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this testimonial?')) return;
    try {
      await api.delete(`/testimonials/${id}`);
      toast.success('Testimonial deleted successfully.');
      setReviews(prev => prev.filter(item => item._id !== id));
    } catch (err) {
      console.error(err);
      toast.error('Failed to delete testimonial.');
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name === 'photoUrl') {
      setFormData(prev => ({
        ...prev,
        photo: { ...prev.photo, url: value }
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
    if (!formData.name || !formData.review) {
      toast.error('Name and Review text are required.');
      return;
    }

    setSubmitting(true);
    try {
      if (editId) {
        await api.put(`/testimonials/${editId}`, formData);
        toast.success('Testimonial updated successfully.');
      } else {
        await api.post('/testimonials', formData);
        toast.success('New testimonial added.');
      }
      setDrawerOpen(false);
      fetchReviews();
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || 'Failed to save testimonial.');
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
          <HiOutlineStar className="w-5 h-5 text-secondary-500" />
          <span className="text-sm font-semibold uppercase tracking-wider text-primary-500 dark:text-white">Testimonial Reviews ({reviews.length})</span>
        </div>
        <button
          onClick={handleOpenNew}
          className="btn-primary btn-sm flex items-center gap-1.5"
        >
          <HiOutlinePlus /> Add Review
        </button>
      </div>

      {/* Reviews Table */}
      <div className="bg-white dark:bg-dark-100 border border-gray-150 dark:border-gray-800 overflow-x-auto rounded-sm">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-surface-light dark:bg-dark border-b border-gray-150 dark:border-gray-800 text-[10px] uppercase tracking-wider text-gray-500 font-bold">
              <th className="p-4 w-16 text-center">Order</th>
              <th className="p-4">Client Name</th>
              <th className="p-4">Designation & Company</th>
              <th className="p-4">Rating</th>
              <th className="p-4">Featured</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {reviews.map((item) => (
              <tr key={item._id} className="border-b border-gray-100 dark:border-gray-850 hover:bg-gray-50/50 dark:hover:bg-dark/20 text-gray-700 dark:text-gray-300">
                <td className="p-4 text-center font-semibold">{item.order}</td>
                <td className="p-4 font-semibold uppercase">{item.name}</td>
                <td className="p-4">{item.designation} {item.company && `at ${item.company}`}</td>
                <td className="p-4 text-yellow-500 font-semibold flex items-center gap-0.5 mt-2.5">
                  <HiOutlineStar className="w-3.5 h-3.5 fill-current" /> {item.rating}/5
                </td>
                <td className="p-4">
                  {item.isFeatured ? (
                    <span className="text-yellow-500 bg-yellow-500/10 px-2 py-0.5 rounded font-bold uppercase text-[9px] tracking-widest border border-yellow-500/20">Featured</span>
                  ) : (
                    <span className="text-gray-400 font-light">-</span>
                  )}
                </td>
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
            {reviews.length === 0 && (
              <tr>
                <td colSpan="7" className="p-8 text-center text-gray-500">No client reviews found. Click "Add Review" to draft one.</td>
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
                {editId ? 'Modify Client Review' : 'Create Client Review'}
              </h3>
              <button onClick={() => setDrawerOpen(false)} className="p-2 text-gray-400 hover:text-white">
                <HiOutlineX className="w-5 h-5" />
              </button>
            </div>

            {/* Drawer Form Body */}
            <form onSubmit={handleSubmit} className="flex-1 p-8 space-y-6">
              
              {/* Row 1: Name & Designation */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="input-label">Client Name *</label>
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name} 
                    onChange={handleInputChange}
                    required
                    className="input-field" 
                  />
                </div>
                <div>
                  <label className="input-label">Designation / Role</label>
                  <input 
                    type="text" 
                    name="designation"
                    value={formData.designation} 
                    onChange={handleInputChange}
                    placeholder="e.g. Homeowner"
                    className="input-field" 
                  />
                </div>
              </div>

              {/* Row 2: Company & Rating */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="input-label">Company Name</label>
                  <input 
                    type="text" 
                    name="company"
                    value={formData.company} 
                    onChange={handleInputChange}
                    placeholder="e.g. Acme Corp"
                    className="input-field" 
                  />
                </div>
                <div>
                  <label className="input-label">Star Rating (1-5)</label>
                  <select
                    name="rating"
                    value={formData.rating}
                    onChange={handleInputChange}
                    className="input-field"
                  >
                    <option value="5">5 Stars</option>
                    <option value="4">4 Stars</option>
                    <option value="3">3 Stars</option>
                    <option value="2">2 Stars</option>
                    <option value="1">1 Star</option>
                  </select>
                </div>
              </div>

              {/* Row 3: Photo URL */}
              <div>
                <label className="input-label">Client Photo / Avatar URL</label>
                <input 
                  type="url" 
                  name="photoUrl"
                  value={formData.photo.url} 
                  onChange={handleInputChange}
                  placeholder="https://images.unsplash.com/..."
                  className="input-field" 
                />
              </div>

              {/* Row 4: Video Review URL & Order */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="input-label">Video Testimonial YouTube Link</label>
                  <input 
                    type="url" 
                    name="videoReview"
                    value={formData.videoReview} 
                    onChange={handleInputChange}
                    placeholder="https://www.youtube.com/watch?v=..."
                    className="input-field" 
                  />
                </div>
                <div>
                  <label className="input-label">Display Order Sequence</label>
                  <input 
                    type="number" 
                    name="order"
                    value={formData.order} 
                    onChange={handleInputChange}
                    className="input-field" 
                  />
                </div>
              </div>

              {/* Review Text */}
              <div>
                <label className="input-label">Feedback Review Quote *</label>
                <textarea 
                  name="review" 
                  rows="4"
                  value={formData.review}
                  onChange={handleInputChange}
                  required
                  placeholder="The design execution was absolutely stunning..."
                  className="input-field"
                />
              </div>

              {/* Flags */}
              <div className="flex gap-6 items-center pt-2">
                <label className="flex items-center gap-2 cursor-pointer select-none text-xs font-semibold text-gray-700 dark:text-gray-300">
                  <input 
                    type="checkbox" 
                    name="isFeatured"
                    checked={formData.isFeatured}
                    onChange={handleInputChange}
                    className="w-4 h-4 text-primary-500 rounded border-gray-300 focus:ring-primary-500 cursor-pointer"
                  />
                  Featured (Show on Home Page)
                </label>
                <label className="flex items-center gap-2 cursor-pointer select-none text-xs font-semibold text-gray-700 dark:text-gray-300">
                  <input 
                    type="checkbox" 
                    name="isActive"
                    checked={formData.isActive}
                    onChange={handleInputChange}
                    className="w-4 h-4 text-primary-500 rounded border-gray-300 focus:ring-primary-500 cursor-pointer"
                  />
                  Is Enabled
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
                {submitting ? 'Saving...' : 'Save Review'}
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default ManageTestimonials;
