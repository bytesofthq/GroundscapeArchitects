/**
 * Manage Services — Services CMS Admin Page
 */

import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { 
  HiOutlinePencil, HiOutlineTrash, HiOutlinePlus, HiOutlineBriefcase, 
  HiOutlineX, HiOutlineChevronUp, HiOutlineChevronDown 
} from 'react-icons/hi';
import api from '../../services/api';
import Loader from '../../components/common/Loader';

const ManageServices = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form Drawer States
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  
  const [formData, setFormData] = useState({
    title: '',
    icon: 'FaDraftingCompass',
    shortDescription: '',
    description: '',
    image: { url: '' },
    order: 0,
    isActive: true,
  });

  const [submitting, setSubmitting] = useState(false);

  const fetchServices = async () => {
    try {
      const { data } = await api.get('/services?limit=100&sort=order');
      setServices(data.data || []);
    } catch (err) {
      console.error('Error fetching admin services:', err);
      toast.error('Could not load services data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleOpenNew = () => {
    setEditId(null);
    setFormData({
      title: '',
      icon: 'FaDraftingCompass',
      shortDescription: '',
      description: '',
      image: { url: '' },
      order: services.length,
      isActive: true,
    });
    setDrawerOpen(true);
  };

  const handleOpenEdit = (service) => {
    setEditId(service._id);
    setFormData({
      title: service.title || '',
      icon: service.icon || 'FaDraftingCompass',
      shortDescription: service.shortDescription || '',
      description: service.description || '',
      image: { url: service.image?.url || '' },
      order: service.order || 0,
      isActive: service.isActive !== false,
    });
    setDrawerOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this service?')) return;
    try {
      await api.delete(`/services/${id}`);
      toast.success('Service deleted successfully.');
      setServices(prev => prev.filter(item => item._id !== id));
    } catch (err) {
      console.error(err);
      toast.error('Failed to delete service.');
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
    if (!formData.title) {
      toast.error('Title is required.');
      return;
    }

    setSubmitting(true);
    try {
      if (editId) {
        await api.put(`/services/${editId}`, formData);
        toast.success('Service updated successfully.');
      } else {
        await api.post('/services', formData);
        toast.success('New service created.');
      }
      setDrawerOpen(false);
      fetchServices();
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || 'Failed to save service.');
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
          <HiOutlineBriefcase className="w-5 h-5 text-secondary-500" />
          <span className="text-sm font-semibold uppercase tracking-wider text-primary-500 dark:text-white">Services CMS ({services.length})</span>
        </div>
        <button
          onClick={handleOpenNew}
          className="btn-primary btn-sm flex items-center gap-1.5"
        >
          <HiOutlinePlus /> Add Service
        </button>
      </div>

      {/* Services Table */}
      <div className="bg-white dark:bg-dark-100 border border-gray-150 dark:border-gray-800 overflow-x-auto rounded-sm">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-surface-light dark:bg-dark border-b border-gray-150 dark:border-gray-800 text-[10px] uppercase tracking-wider text-gray-500 font-bold">
              <th className="p-4 w-16 text-center">Order</th>
              <th className="p-4">Icon Type</th>
              <th className="p-4">Title</th>
              <th className="p-4">Short Description</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {services.map((service, index) => (
              <tr key={service._id} className="border-b border-gray-100 dark:border-gray-850 hover:bg-gray-50/50 dark:hover:bg-dark/20 text-gray-700 dark:text-gray-300">
                <td className="p-4 font-semibold text-center">{service.order}</td>
                <td className="p-4 font-mono text-[10px] text-secondary-500">{service.icon}</td>
                <td className="p-4 font-semibold uppercase">{service.title}</td>
                <td className="p-4 max-w-xs truncate">{service.shortDescription || '-'}</td>
                <td className="p-4">
                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase border ${
                    service.isActive
                      ? 'text-green-500 bg-green-500/10 border-green-500/20'
                      : 'text-gray-400 bg-gray-500/10 border-gray-500/10'
                  }`}>
                    {service.isActive ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td className="p-4 text-center space-x-2">
                  <button
                    onClick={() => handleOpenEdit(service)}
                    className="p-1.5 bg-secondary-500/5 text-secondary-500 border border-secondary-500/20 hover:bg-secondary-500 hover:text-white transition-colors"
                  >
                    <HiOutlinePencil className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(service._id)}
                    className="p-1.5 bg-red-500/5 text-red-500 border border-red-500/20 hover:bg-red-50 hover:text-red-600 transition-colors"
                  >
                    <HiOutlineTrash className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
            {services.length === 0 && (
              <tr>
                <td colSpan="6" className="p-8 text-center text-gray-500">No service items found. Click "Add Service" to draft one.</td>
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
                {editId ? 'Modify Service Details' : 'Draft New Service'}
              </h3>
              <button onClick={() => setDrawerOpen(false)} className="p-2 text-gray-400 hover:text-white">
                <HiOutlineX className="w-5 h-5" />
              </button>
            </div>

            {/* Drawer Form Body */}
            <form onSubmit={handleSubmit} className="flex-1 p-8 space-y-6">
              
              {/* Row 1: Title & Icon */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="input-label">Service Title *</label>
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
                  <label className="input-label">Icon Type</label>
                  <select 
                    name="icon"
                    value={formData.icon}
                    onChange={handleInputChange}
                    className="input-field"
                  >
                    <option value="FaDraftingCompass">Drafting Compass (Standard)</option>
                    <option value="FaBezierCurve">Bezier Curve (Planning)</option>
                    <option value="FaHardHat">Hard Hat (Supervision)</option>
                    <option value="FaPalette">Palette (Interiors)</option>
                    <option value="FaTree">Tree (Landscape)</option>
                    <option value="FaBuilding">Building (Structural)</option>
                  </select>
                </div>
              </div>

              {/* Order and Active */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                <div className="flex items-center pt-8">
                  <label className="flex items-center gap-2 cursor-pointer select-none text-xs font-semibold text-gray-700 dark:text-gray-300">
                    <input 
                      type="checkbox" 
                      name="isActive"
                      checked={formData.isActive}
                      onChange={handleInputChange}
                      className="w-4 h-4 text-primary-500 rounded border-gray-300 focus:ring-primary-500 cursor-pointer"
                    />
                    Is Active / Enabled
                  </label>
                </div>
              </div>

              {/* Service Banner Cover URL */}
              <div>
                <label className="input-label">Service Banner Image URL</label>
                <input 
                  type="url" 
                  name="imageUrl"
                  value={formData.image.url} 
                  onChange={handleInputChange}
                  placeholder="https://images.unsplash.com/..."
                  className="input-field" 
                />
              </div>

              {/* Short & Detailed Descriptions */}
              <div className="space-y-4">
                <div>
                  <label className="input-label">Short Description (for card layout)</label>
                  <textarea 
                    name="shortDescription" 
                    rows="3"
                    value={formData.shortDescription}
                    onChange={handleInputChange}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="input-label">Detailed Description / Service Brief</label>
                  <textarea 
                    name="description" 
                    rows="6"
                    value={formData.description}
                    onChange={handleInputChange}
                    className="input-field"
                  />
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
                {submitting ? 'Saving...' : 'Save Service'}
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default ManageServices;
