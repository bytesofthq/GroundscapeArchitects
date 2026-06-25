/**
 * Manage Awards — Awards CMS Admin Page
 */

import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { HiOutlineTrophy } from 'react-icons/hi2';
import { 
  HiOutlinePencil, HiOutlineTrash, HiOutlinePlus, 
  HiOutlineX 
} from 'react-icons/hi';
import api from '../../services/api';
import Loader from '../../components/common/Loader';

const ManageAwards = () => {
  const [awards, setAwards] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form Drawer States
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  
  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    year: new Date().getFullYear(),
    certificateImage: { url: '' },
    description: '',
    order: 0,
    isActive: true,
  });

  const [submitting, setSubmitting] = useState(false);

  const fetchAwards = async () => {
    try {
      const { data } = await api.get('/awards?limit=100&sort=order');
      setAwards(data.data || []);
    } catch (err) {
      console.error('Error fetching admin awards:', err);
      toast.error('Could not load awards.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAwards();
  }, []);

  const handleOpenNew = () => {
    setEditId(null);
    setFormData({
      name: '',
      organization: '',
      year: new Date().getFullYear(),
      certificateImage: { url: '' },
      description: '',
      order: awards.length,
      isActive: true,
    });
    setDrawerOpen(true);
  };

  const handleOpenEdit = (item) => {
    setEditId(item._id);
    setFormData({
      name: item.name || '',
      organization: item.organization || '',
      year: item.year || new Date().getFullYear(),
      certificateImage: { url: item.certificateImage?.url || '' },
      description: item.description || '',
      order: item.order || 0,
      isActive: item.isActive !== false,
    });
    setDrawerOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this award?')) return;
    try {
      await api.delete(`/awards/${id}`);
      toast.success('Award deleted successfully.');
      setAwards(prev => prev.filter(item => item._id !== id));
    } catch (err) {
      console.error(err);
      toast.error('Failed to delete award.');
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name === 'certificateImageUrl') {
      setFormData(prev => ({
        ...prev,
        certificateImage: { ...prev.certificateImage, url: value }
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
    if (!formData.name || !formData.year) {
      toast.error('Name and Year are required.');
      return;
    }

    setSubmitting(true);
    try {
      if (editId) {
        await api.put(`/awards/${editId}`, formData);
        toast.success('Award updated successfully.');
      } else {
        await api.post('/awards', formData);
        toast.success('New award added.');
      }
      setDrawerOpen(false);
      fetchAwards();
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || 'Failed to save award.');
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
          <HiOutlineTrophy className="w-5 h-5 text-secondary-500" />
          <span className="text-sm font-semibold uppercase tracking-wider text-primary-500 dark:text-white">Awards Recognitions ({awards.length})</span>
        </div>
        <button
          onClick={handleOpenNew}
          className="btn-primary btn-sm flex items-center gap-1.5"
        >
          <HiOutlinePlus /> Add Recognition
        </button>
      </div>

      {/* Awards Table */}
      <div className="bg-white dark:bg-dark-100 border border-gray-150 dark:border-gray-800 overflow-x-auto rounded-sm">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-surface-light dark:bg-dark border-b border-gray-150 dark:border-gray-800 text-[10px] uppercase tracking-wider text-gray-500 font-bold">
              <th className="p-4 w-16 text-center">Order</th>
              <th className="p-4">Year</th>
              <th className="p-4">Award Title</th>
              <th className="p-4">Awarding Body</th>
              <th className="p-4">Certificate Image</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {awards.map((item) => (
              <tr key={item._id} className="border-b border-gray-100 dark:border-gray-850 hover:bg-gray-50/50 dark:hover:bg-dark/20 text-gray-700 dark:text-gray-300">
                <td className="p-4 text-center font-semibold">{item.order}</td>
                <td className="p-4 font-semibold text-secondary-500">{item.year}</td>
                <td className="p-4 font-semibold uppercase">{item.name}</td>
                <td className="p-4 uppercase">{item.organization || '-'}</td>
                <td className="p-4">
                  {item.certificateImage?.url ? (
                    <span className="text-[10px] text-green-500 font-medium">Link Attached</span>
                  ) : (
                    <span className="text-gray-400">-</span>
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
            {awards.length === 0 && (
              <tr>
                <td colSpan="7" className="p-8 text-center text-gray-500">No awards records found. Click "Add Recognition" to draft one.</td>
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
                {editId ? 'Modify Recognition details' : 'Draft New Recognition'}
              </h3>
              <button onClick={() => setDrawerOpen(false)} className="p-2 text-gray-400 hover:text-white">
                <HiOutlineX className="w-5 h-5" />
              </button>
            </div>

            {/* Drawer Form Body */}
            <form onSubmit={handleSubmit} className="flex-1 p-8 space-y-6">
              
              {/* Row 1: Name & Year */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="input-label">Award Title *</label>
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
                  <label className="input-label">Year *</label>
                  <input 
                    type="number" 
                    name="year"
                    value={formData.year} 
                    onChange={handleInputChange}
                    required
                    className="input-field" 
                  />
                </div>
              </div>

              {/* Row 2: Organization & Order */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="input-label">Awarding Body / Organization</label>
                  <input 
                    type="text" 
                    name="organization"
                    value={formData.organization} 
                    onChange={handleInputChange}
                    className="input-field" 
                  />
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

              {/* Row 3: Certificate URL */}
              <div>
                <label className="input-label">Certificate / Trophy Image URL</label>
                <input 
                  type="url" 
                  name="certificateImageUrl"
                  value={formData.certificateImage.url} 
                  onChange={handleInputChange}
                  placeholder="https://images.unsplash.com/..."
                  className="input-field" 
                />
              </div>

              {/* Description */}
              <div>
                <label className="input-label">Short Description / Project Reference</label>
                <textarea 
                  name="description" 
                  rows="4"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Granted for outstanding achievements in sustainability..."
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
                  Show Recognition on Website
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
                {submitting ? 'Saving...' : 'Save Award'}
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default ManageAwards;
