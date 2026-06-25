/**
 * Manage Menus — Navigation Links CMS Admin Page
 */

import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { 
  HiOutlineMenu, HiOutlinePlus, HiOutlineTrash, HiOutlinePencil, 
  HiOutlineX, HiOutlineChevronUp, HiOutlineChevronDown 
} from 'react-icons/hi';
import api from '../../services/api';
import Loader from '../../components/common/Loader';

const ManageMenus = () => {
  const [selectedMenuName, setSelectedMenuName] = useState('header');
  const [menu, setMenu] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Modal form states
  const [modalOpen, setModalOpen] = useState(false);
  const [editIndex, setEditIndex] = useState(null); // index of item in menu.items
  
  const [formData, setFormData] = useState({
    label: '',
    url: '',
    target: '_self',
    order: 0,
    isActive: true,
  });

  const fetchMenu = async (name) => {
    setLoading(true);
    try {
      const { data } = await api.get(`/menus/name/${name}`);
      setMenu(data.data || { name, items: [] });
    } catch (err) {
      console.error('Error fetching menu details:', err);
      toast.error('Could not load navigation links.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMenu(selectedMenuName);
  }, [selectedMenuName]);

  const handleOpenAdd = () => {
    setEditIndex(null);
    setFormData({
      label: '',
      url: '/',
      target: '_self',
      order: menu?.items ? menu.items.length : 0,
      isActive: true,
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (item, idx) => {
    setEditIndex(idx);
    setFormData({
      label: item.label || '',
      url: item.url || '',
      target: item.target || '_self',
      order: item.order || 0,
      isActive: item.isActive !== false,
    });
    setModalOpen(true);
  };

  const handleDeleteItem = (idx) => {
    if (!window.confirm('Are you sure you want to remove this navigation link?')) return;
    const updatedItems = [...menu.items];
    updatedItems.splice(idx, 1);
    
    // Auto re-order remaining
    const orderedItems = updatedItems.map((item, i) => ({ ...item, order: i }));
    setMenu(prev => ({ ...prev, items: orderedItems }));
    toast.success('Link removed locally. Click "Save Menu Changes" to persist.');
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleModalSubmit = (e) => {
    e.preventDefault();
    if (!formData.label || !formData.url) {
      toast.error('Label and URL path are required.');
      return;
    }

    const updatedItems = menu.items ? [...menu.items] : [];
    if (editIndex !== null) {
      // Modify existing
      updatedItems[editIndex] = { ...updatedItems[editIndex], ...formData };
    } else {
      // Append new
      updatedItems.push(formData);
    }

    // Sort by order parameter
    const sortedItems = updatedItems.sort((a,b) => a.order - b.order);

    setMenu(prev => ({ ...prev, items: sortedItems }));
    setModalOpen(false);
    toast.success('Menu updated locally. Remember to click Save below.');
  };

  const handleSaveMenu = async () => {
    if (!menu?._id) {
      toast.error('Cannot save empty menu.');
      return;
    }

    setSaving(true);
    try {
      await api.put(`/menus/${menu._id}`, menu);
      toast.success('Navigation links updated and published successfully!');
    } catch (err) {
      console.error(err);
      toast.error('Failed to publish menu adjustments.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="space-y-6">
      
      {/* Selector tab bar */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 bg-white dark:bg-dark-100 p-4 border border-gray-150 dark:border-gray-800 rounded-sm">
        <div className="flex items-center gap-4">
          <div className="flex gap-2">
            {['header', 'footer'].map((name) => (
              <button
                key={name}
                onClick={() => setSelectedMenuName(name)}
                className={`px-4 py-2 text-xs uppercase tracking-widest font-semibold border transition-all ${
                  selectedMenuName === name
                    ? 'bg-primary-500 text-white border-primary-500'
                    : 'bg-white dark:bg-dark border-gray-200 dark:border-gray-700 text-gray-500 hover:border-primary-500'
                }`}
              >
                {name} Menu
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleOpenAdd}
          className="btn-primary btn-sm flex items-center gap-1.5 self-start"
        >
          <HiOutlinePlus /> Add Link
        </button>
      </div>

      {/* Links Table */}
      <div className="bg-white dark:bg-dark-100 border border-gray-150 dark:border-gray-800 rounded-sm p-4 sm:p-6 space-y-6">
        <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-primary-500 dark:text-white border-b border-gray-100 dark:border-gray-850 pb-3">
          Configure Link Options for: {selectedMenuName.toUpperCase()}
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-surface-light dark:bg-dark border-b border-gray-150 dark:border-gray-800 text-[10px] uppercase tracking-wider text-gray-500 font-bold">
                <th className="p-4 w-20 text-center">Order</th>
                <th className="p-4">Link Label</th>
                <th className="p-4">Target URL Path</th>
                <th className="p-4">Window Target</th>
                <th className="p-4">Active</th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {menu.items && menu.items.map((item, idx) => (
                <tr key={idx} className="border-b border-gray-100 dark:border-gray-850 hover:bg-gray-50/50 dark:hover:bg-dark/20 text-gray-700 dark:text-gray-300">
                  <td className="p-4 text-center font-semibold">{item.order}</td>
                  <td className="p-4 font-bold text-primary-500 dark:text-white uppercase">{item.label}</td>
                  <td className="p-4 font-mono text-[11px] text-gray-550">{item.url}</td>
                  <td className="p-4 font-mono text-[11px]">{item.target}</td>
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
                      onClick={() => handleOpenEdit(item, idx)}
                      className="p-1.5 bg-secondary-500/5 text-secondary-500 border border-secondary-500/20 hover:bg-secondary-500 hover:text-white transition-colors"
                    >
                      <HiOutlinePencil className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteItem(idx)}
                      className="p-1.5 bg-red-500/5 text-red-500 border border-red-500/20 hover:bg-red-50 hover:text-red-655 transition-colors"
                    >
                      <HiOutlineTrash className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {(!menu.items || menu.items.length === 0) && (
                <tr>
                  <td colSpan="6" className="p-8 text-center text-gray-500">No links added to this menu. Click "Add Link" to add one.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Action Publish Panel */}
        <div className="pt-6 border-t border-gray-150 dark:border-gray-800 flex justify-end">
          <button
            onClick={handleSaveMenu}
            disabled={saving}
            className="btn-primary flex items-center justify-center font-bold px-8 py-3.5 bg-primary-500 border-none text-white text-xs uppercase"
          >
            {saving ? 'Publishing Menu...' : 'Save Menu Changes'}
          </button>
        </div>
      </div>

      {/* Editor Modal Popup */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setModalOpen(false)}>
          <div className="w-full max-w-md bg-white dark:bg-dark shadow-2xl p-6 sm:p-8 flex flex-col space-y-6" onClick={(e) => e.stopPropagation()}>
            
            {/* Modal Title */}
            <div className="flex justify-between items-center border-b border-gray-150 dark:border-gray-800 pb-3">
              <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-primary-500 dark:text-white">
                {editIndex !== null ? 'Modify Link' : 'Add Link to Menu'}
              </h3>
              <button onClick={() => setModalOpen(false)} className="p-2 text-gray-400 hover:text-white">
                <HiOutlineX className="w-4 h-4" />
              </button>
            </div>

            {/* Modal form fields */}
            <form onSubmit={handleModalSubmit} className="space-y-4">
              <div>
                <label className="input-label">Link Label *</label>
                <input 
                  type="text" 
                  name="label"
                  value={formData.label} 
                  onChange={handleInputChange}
                  required
                  placeholder="e.g. Portfolio"
                  className="input-field" 
                />
              </div>

              <div>
                <label className="input-label">URL Path *</label>
                <input 
                  type="text" 
                  name="url"
                  value={formData.url} 
                  onChange={handleInputChange}
                  required
                  placeholder="e.g. /projects"
                  className="input-field font-mono" 
                />
              </div>

              {/* Order and target */}
              <div className="grid grid-cols-2 gap-4">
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
                <div>
                  <label className="input-label">Target window</label>
                  <select
                    name="target"
                    value={formData.target}
                    onChange={handleInputChange}
                    className="input-field"
                  >
                    <option value="_self">Same Tab (_self)</option>
                    <option value="_blank">New Tab (_blank)</option>
                  </select>
                </div>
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
                  Is Active Link
                </label>
              </div>

              {/* Modal footer submit */}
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
                  className="px-6 py-2 bg-primary-500 hover:bg-primary-600 border-none text-white text-xs font-bold uppercase"
                >
                  Apply Link
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
};

export default ManageMenus;
