/**
 * Manage Categories — Project & Blog Categories CMS Admin Page
 */

import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { 
  HiOutlineTag, HiOutlinePlus, HiOutlineTrash, HiOutlinePencil, 
  HiOutlineX 
} from 'react-icons/hi';
import api from '../../services/api';
import Loader from '../../components/common/Loader';

const ManageCategories = () => {
  const [activeTab, setActiveTab] = useState('project'); // project, blog
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form Drawer/Modal States
  const [modalOpen, setModalOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    order: 0,
    isActive: true,
  });

  const [submitting, setSubmitting] = useState(false);

  const fetchCategories = async (tab) => {
    setLoading(true);
    try {
      const endpoint = tab === 'project' ? '/categories' : '/blog-categories';
      const { data } = await api.get(`${endpoint}?limit=100&sort=order`);
      setCategories(data.data || []);
    } catch (err) {
      console.error(`Error loading ${tab} categories:`, err);
      toast.error('Failed to load categories list.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories(activeTab);
  }, [activeTab]);

  const handleOpenAdd = () => {
    setEditId(null);
    setFormData({
      name: '',
      description: '',
      order: categories.length,
      isActive: true,
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (item) => {
    setEditId(item._id);
    setFormData({
      name: item.name || '',
      description: item.description || '',
      order: item.order || 0,
      isActive: item.isActive !== false,
    });
    setModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this category? Any associated items might lose their link.')) return;
    try {
      const endpoint = activeTab === 'project' ? `/categories/${id}` : `/blog-categories/${id}`;
      await api.delete(endpoint);
      toast.success('Category removed successfully.');
      setCategories(prev => prev.filter(c => c._id !== id));
    } catch (err) {
      console.error(err);
      toast.error('Failed to delete category.');
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name) {
      toast.error('Category Name is required.');
      return;
    }

    setSubmitting(true);
    try {
      const endpoint = activeTab === 'project' ? '/categories' : '/blog-categories';
      if (editId) {
        await api.put(`${endpoint}/${editId}`, formData);
        toast.success('Category updated successfully.');
      } else {
        await api.post(endpoint, formData);
        toast.success('New category created.');
      }
      setModalOpen(false);
      fetchCategories(activeTab);
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || 'Failed to save category.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="space-y-6">
      
      {/* Tab Switcher & Add Button */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 bg-white dark:bg-dark-100 p-4 border border-gray-150 dark:border-gray-800 rounded-sm">
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('project')}
            className={`px-4 py-2 text-xs uppercase tracking-widest font-semibold border transition-all ${
              activeTab === 'project'
                ? 'bg-primary-500 text-white border-primary-500'
                : 'bg-white dark:bg-dark border-gray-200 dark:border-gray-700 text-gray-500 hover:border-primary-500'
            }`}
          >
            Project Categories
          </button>
          <button
            onClick={() => setActiveTab('blog')}
            className={`px-4 py-2 text-xs uppercase tracking-widest font-semibold border transition-all ${
              activeTab === 'blog'
                ? 'bg-primary-500 text-white border-primary-500'
                : 'bg-white dark:bg-dark border-gray-200 dark:border-gray-700 text-gray-500 hover:border-primary-500'
            }`}
          >
            Blog Categories
          </button>
        </div>

        <button
          onClick={handleOpenAdd}
          className="btn-primary btn-sm flex items-center gap-1.5 self-start"
        >
          <HiOutlinePlus /> Add Category
        </button>
      </div>

      {/* Category List Panel */}
      <div className="bg-white dark:bg-dark-100 border border-gray-150 dark:border-gray-800 rounded-sm p-4 sm:p-6 space-y-6">
        <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-primary-500 dark:text-white border-b border-gray-100 dark:border-gray-850 pb-3">
          Manage {activeTab === 'project' ? 'Portfolio Project' : 'Journal Blog'} Categories
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-surface-light dark:bg-dark border-b border-gray-150 dark:border-gray-800 text-[10px] uppercase tracking-wider text-gray-500 font-bold">
                <th className="p-4 w-20 text-center">Order</th>
                <th className="p-4">Category Name</th>
                <th className="p-4">Slug Identifier</th>
                <th className="p-4">Description</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((item) => (
                <tr key={item._id} className="border-b border-gray-100 dark:border-gray-850 hover:bg-gray-50/50 dark:hover:bg-dark/20 text-gray-700 dark:text-gray-300">
                  <td className="p-4 text-center font-semibold">{item.order}</td>
                  <td className="p-4 font-bold text-primary-500 dark:text-white uppercase">{item.name}</td>
                  <td className="p-4 font-mono text-[11px] text-gray-550">{item.slug}</td>
                  <td className="p-4 max-w-xs truncate">{item.description || '-'}</td>
                  <td className="p-4">
                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase border ${
                      item.isActive !== false
                        ? 'text-green-500 bg-green-500/10 border-green-500/20'
                        : 'text-gray-400 bg-gray-500/10 border-gray-500/10'
                    }`}>
                      {item.isActive !== false ? 'Active' : 'Inactive'}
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
                      className="p-1.5 bg-red-500/5 text-red-500 border border-red-500/20 hover:bg-red-55 hover:text-red-655 transition-colors"
                    >
                      <HiOutlineTrash className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {categories.length === 0 && (
                <tr>
                  <td colSpan="6" className="p-8 text-center text-gray-500">No categories found in this section. Click "Add Category" to create one.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Editor Modal Popup */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setModalOpen(false)}>
          <div className="w-full max-w-md bg-white dark:bg-dark shadow-2xl p-6 sm:p-8 flex flex-col space-y-6" onClick={(e) => e.stopPropagation()}>
            
            {/* Modal Title */}
            <div className="flex justify-between items-center border-b border-gray-150 dark:border-gray-800 pb-3">
              <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-primary-500 dark:text-white">
                {editId ? 'Modify Category' : 'Create New Category'}
              </h3>
              <button onClick={() => setModalOpen(false)} className="p-2 text-gray-400 hover:text-white">
                <HiOutlineX className="w-4 h-4" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div>
                <label className="input-label">Category Name *</label>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name} 
                  onChange={handleInputChange}
                  required
                  placeholder="e.g. Residential"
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

              <div>
                <label className="input-label">Description Description</label>
                <textarea 
                  name="description" 
                  rows="3"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Associated with residential layout plans..."
                  className="input-field"
                />
              </div>

              {/* Active check */}
              <div className="flex items-center pt-2">
                <label className="flex items-center gap-2 cursor-pointer select-none text-xs font-semibold text-gray-700 dark:text-gray-300">
                  <input 
                    type="checkbox" 
                    name="isActive"
                    checked={formData.isActive}
                    onChange={handleInputChange}
                    className="w-4 h-4 text-primary-500 rounded border-gray-300 focus:ring-primary-500 cursor-pointer"
                  />
                  Is Active Category
                </label>
              </div>

              {/* Modal action buttons */}
              <div className="pt-4 border-t border-gray-150 dark:border-gray-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-5 py-2 border border-gray-300 text-xs font-bold uppercase tracking-wider text-gray-650 hover:bg-gray-100 dark:hover:bg-dark-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-2 bg-primary-500 hover:bg-primary-600 border-none text-white text-xs font-bold uppercase"
                >
                  {submitting ? 'Saving...' : 'Save Category'}
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
};

export default ManageCategories;
