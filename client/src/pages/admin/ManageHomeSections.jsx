/**
 * Manage Home Sections — Home Page Sections CMS Admin Page
 */

import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { 
  HiOutlineColorSwatch, HiOutlinePencil, HiOutlineX, 
  HiOutlineEye, HiOutlineEyeOff 
} from 'react-icons/hi';
import api from '../../services/api';
import Loader from '../../components/common/Loader';

const ManageHomeSections = () => {
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form Drawer States
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  
  const [formData, setFormData] = useState({
    title: '',
    subtitle: '',
    description: '',
    isVisible: true,
    order: 0,
  });

  const [submitting, setSubmitting] = useState(false);

  const fetchSections = async () => {
    try {
      const { data } = await api.get('/home-sections');
      setSections(data.data || []);
    } catch (err) {
      console.error('Error fetching admin home sections:', err);
      toast.error('Could not load home page configurations.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSections();
  }, []);

  const handleOpenEdit = (item) => {
    setEditItem(item);
    setFormData({
      title: item.title || '',
      subtitle: item.subtitle || '',
      description: item.description || '',
      isVisible: item.isVisible !== false,
      order: item.order || 0,
    });
    setDrawerOpen(true);
  };

  const handleToggleVisible = async (item) => {
    try {
      const updated = { ...item, isVisible: !item.isVisible };
      await api.put(`/home-sections/${item._id}`, updated);
      toast.success(`Section ${item.isVisible ? 'hidden' : 'shown'} on home page.`);
      setSections(prev => prev.map(s => s._id === item._id ? updated : s));
    } catch (err) {
      console.error(err);
      toast.error('Failed to update section visibility.');
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.put(`/home-sections/${editItem._id}`, formData);
      toast.success('Section configurations updated.');
      setDrawerOpen(false);
      fetchSections();
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || 'Failed to save section.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loader />;

  // Sorted list of home page components
  const sortedSections = [...sections].sort((a, b) => a.order - b.order);

  return (
    <div className="space-y-6">
      
      {/* Header Controls */}
      <div className="bg-white dark:bg-dark-100 p-4 border border-gray-150 dark:border-gray-800 rounded-sm">
        <div className="flex items-center gap-2">
          <HiOutlineColorSwatch className="w-5 h-5 text-secondary-500" />
          <span className="text-sm font-semibold uppercase tracking-wider text-primary-500 dark:text-white">Home Sections CMS</span>
        </div>
      </div>

      {/* Sections Grid List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {sortedSections.map((sec) => (
          <div 
            key={sec._id} 
            className={`bg-white dark:bg-dark-100 border p-5 flex justify-between items-start transition-shadow hover:shadow-sm ${
              sec.isVisible 
                ? 'border-gray-150 dark:border-gray-800' 
                : 'border-red-200 dark:border-red-900/30 opacity-70'
            }`}
          >
            <div className="space-y-1">
              <span className="text-[9px] uppercase tracking-widest text-secondary-500 font-bold block mb-1">
                KEY: {sec.sectionKey} (Order: {sec.order})
              </span>
              <h3 className="font-heading text-sm font-semibold uppercase text-primary-500 dark:text-white">
                {sec.title || '(No Title Defined)'}
              </h3>
              {sec.subtitle && (
                <p className="text-[10px] italic text-secondary-500 dark:text-secondary-400">
                  {sec.subtitle}
                </p>
              )}
            </div>

            <div className="flex items-center gap-2">
              {/* Visibility Toggle */}
              <button
                onClick={() => handleToggleVisible(sec)}
                className={`p-2 rounded border transition-colors ${
                  sec.isVisible
                    ? 'bg-green-500/5 border-green-500/20 text-green-500 hover:bg-green-500 hover:text-white'
                    : 'bg-red-500/5 border-red-500/20 text-red-500 hover:bg-red-500 hover:text-white'
                }`}
                title={sec.isVisible ? 'Hide Section' : 'Show Section'}
              >
                {sec.isVisible ? <HiOutlineEye className="w-4 h-4" /> : <HiOutlineEyeOff className="w-4 h-4" />}
              </button>

              {/* Edit configs */}
              <button
                onClick={() => handleOpenEdit(sec)}
                className="p-2 bg-secondary-500/5 text-secondary-500 border border-secondary-500/20 hover:bg-secondary-500 hover:text-white transition-colors"
                title="Edit Settings"
              >
                <HiOutlinePencil className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Editor Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex justify-end" onClick={() => setDrawerOpen(false)}>
          <div className="w-full max-w-xl bg-white dark:bg-dark h-full shadow-2xl overflow-y-auto flex flex-col justify-between" onClick={(e) => e.stopPropagation()}>
            
            {/* Drawer Header */}
            <div className="p-6 border-b border-gray-150 dark:border-gray-800 bg-surface-light dark:bg-dark-100 flex justify-between items-center">
              <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-primary-500 dark:text-white">
                Edit Section: {editItem?.sectionKey}
              </h3>
              <button onClick={() => setDrawerOpen(false)} className="p-2 text-gray-400 hover:text-white">
                <HiOutlineX className="w-5 h-5" />
              </button>
            </div>

            {/* Drawer Form Body */}
            <form onSubmit={handleSubmit} className="flex-1 p-8 space-y-6">
              
              {/* Row 1: Title & Subtitle */}
              <div>
                <label className="input-label">Section Header Title</label>
                <input 
                  type="text" 
                  name="title"
                  value={formData.title} 
                  onChange={handleInputChange}
                  className="input-field" 
                />
              </div>

              <div>
                <label className="input-label">Section Subtitle / Description Accent</label>
                <input 
                  type="text" 
                  name="subtitle"
                  value={formData.subtitle} 
                  onChange={handleInputChange}
                  className="input-field" 
                />
              </div>

              {/* Order Sequence */}
              <div>
                <label className="input-label">Section Display Order Sequence</label>
                <input 
                  type="number" 
                  name="order"
                  value={formData.order} 
                  onChange={handleInputChange}
                  className="input-field" 
                />
              </div>

              {/* Description */}
              <div>
                <label className="input-label">Section Description (if applicable)</label>
                <textarea 
                  name="description" 
                  rows="3"
                  value={formData.description}
                  onChange={handleInputChange}
                  className="input-field"
                />
              </div>

              {/* Visibility checkbox */}
              <div className="flex items-center pt-2">
                <label className="flex items-center gap-2 cursor-pointer select-none text-xs font-semibold text-gray-700 dark:text-gray-300">
                  <input 
                    type="checkbox" 
                    name="isVisible"
                    checked={formData.isVisible}
                    onChange={handleInputChange}
                    className="w-4 h-4 text-primary-500 rounded border-gray-300 focus:ring-primary-500 cursor-pointer"
                  />
                  Show Section on Home Page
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
                {submitting ? 'Saving...' : 'Save Configurations'}
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default ManageHomeSections;
