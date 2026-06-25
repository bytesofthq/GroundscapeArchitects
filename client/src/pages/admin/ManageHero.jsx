/**
 * Manage Hero — Hero Slider CMS Admin Page
 */

import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { 
  HiOutlinePencil, HiOutlineTrash, HiOutlinePlus, HiOutlineHome, 
  HiOutlineX 
} from 'react-icons/hi';
import api from '../../services/api';
import Loader from '../../components/common/Loader';

const ManageHero = () => {
  const [heroes, setHeroes] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form Drawer States
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  
  const [formData, setFormData] = useState({
    page: 'home',
    backgroundImage: { url: '' },
    backgroundVideo: '',
    heading: '',
    subHeading: '',
    ctaButton: { text: 'View Portfolio', link: '/projects' },
    secondaryButton: { text: 'Contact Us', link: '/contact' },
    overlayOpacity: 0.5,
    textAlignment: 'center',
    isActive: true,
  });

  const [submitting, setSubmitting] = useState(false);

  const fetchHeroes = async () => {
    try {
      const { data } = await api.get('/hero');
      setHeroes(data.data || []);
    } catch (err) {
      console.error('Error fetching admin heroes:', err);
      toast.error('Could not load hero slides.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHeroes();
  }, []);

  const handleOpenNew = () => {
    setEditId(null);
    setFormData({
      page: 'home',
      backgroundImage: { url: '' },
      backgroundVideo: '',
      heading: '',
      subHeading: '',
      ctaButton: { text: 'View Portfolio', link: '/projects' },
      secondaryButton: { text: 'Contact Us', link: '/contact' },
      overlayOpacity: 0.5,
      textAlignment: 'center',
      isActive: true,
    });
    setDrawerOpen(true);
  };

  const handleOpenEdit = (item) => {
    setEditId(item._id);
    setFormData({
      page: item.page || 'home',
      backgroundImage: { url: item.backgroundImage?.url || '' },
      backgroundVideo: item.backgroundVideo || '',
      heading: item.heading || '',
      subHeading: item.subHeading || '',
      ctaButton: { 
        text: item.ctaButton?.text || 'View Portfolio', 
        link: item.ctaButton?.link || '/projects' 
      },
      secondaryButton: { 
        text: item.secondaryButton?.text || 'Contact Us', 
        link: item.secondaryButton?.link || '/contact' 
      },
      overlayOpacity: item.overlayOpacity !== undefined ? item.overlayOpacity : 0.5,
      textAlignment: item.textAlignment || 'center',
      isActive: item.isActive !== false,
    });
    setDrawerOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this hero slide?')) return;
    try {
      await api.delete(`/hero/${id}`);
      toast.success('Hero slide deleted successfully.');
      setHeroes(prev => prev.filter(item => item._id !== id));
    } catch (err) {
      console.error(err);
      toast.error('Failed to delete hero slide.');
    }
  };

  const handleInputChange = (e, section) => {
    const { name, value, type, checked } = e.target;
    if (section === 'cta') {
      setFormData(prev => ({
        ...prev,
        ctaButton: { ...prev.ctaButton, [name]: value }
      }));
    } else if (section === 'secondary') {
      setFormData(prev => ({
        ...prev,
        secondaryButton: { ...prev.secondaryButton, [name]: value }
      }));
    } else if (name === 'backgroundImageUrl') {
      setFormData(prev => ({
        ...prev,
        backgroundImage: { ...prev.backgroundImage, url: value }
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
    if (!formData.heading) {
      toast.error('Heading is required.');
      return;
    }

    setSubmitting(true);
    try {
      if (editId) {
        await api.put(`/hero/${editId}`, formData);
        toast.success('Hero slide updated successfully.');
      } else {
        await api.post('/hero', formData);
        toast.success('New hero slide added.');
      }
      setDrawerOpen(false);
      fetchHeroes();
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || 'Failed to save hero slide.');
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
          <HiOutlineHome className="w-5 h-5 text-secondary-500" />
          <span className="text-sm font-semibold uppercase tracking-wider text-primary-500 dark:text-white">Hero Slides Management ({heroes.length})</span>
        </div>
        <button
          onClick={handleOpenNew}
          className="btn-primary btn-sm flex items-center gap-1.5"
        >
          <HiOutlinePlus /> Add Slide
        </button>
      </div>

      {/* Hero Table */}
      <div className="bg-white dark:bg-dark-100 border border-gray-150 dark:border-gray-800 overflow-x-auto rounded-sm">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-surface-light dark:bg-dark border-b border-gray-150 dark:border-gray-800 text-[10px] uppercase tracking-wider text-gray-500 font-bold">
              <th className="p-4">Media</th>
              <th className="p-4">Heading Title</th>
              <th className="p-4">Alignment</th>
              <th className="p-4">Overlay Opacity</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {heroes.map((item) => (
              <tr key={item._id} className="border-b border-gray-100 dark:border-gray-855 hover:bg-gray-50/50 dark:hover:bg-dark/20 text-gray-700 dark:text-gray-300">
                <td className="p-4">
                  <div className="w-12 h-10 bg-gray-100 dark:bg-dark overflow-hidden shadow-sm">
                    {item.backgroundImage?.url ? (
                      <img src={item.backgroundImage.url} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full bg-primary-500/5 flex items-center justify-center font-bold text-[9px]">Video</div>
                    )}
                  </div>
                </td>
                <td className="p-4 font-semibold uppercase">{item.heading}</td>
                <td className="p-4 uppercase">{item.textAlignment}</td>
                <td className="p-4 font-mono">{item.overlayOpacity}</td>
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
            {heroes.length === 0 && (
              <tr>
                <td colSpan="6" className="p-8 text-center text-gray-500">No hero slides found. Click "Add Slide" to draft one.</td>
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
                {editId ? 'Modify Hero Slide' : 'Draft New Slide'}
              </h3>
              <button onClick={() => setDrawerOpen(false)} className="p-2 text-gray-400 hover:text-white">
                <HiOutlineX className="w-5 h-5" />
              </button>
            </div>

            {/* Drawer Form Body */}
            <form onSubmit={handleSubmit} className="flex-1 p-8 space-y-6">
              
              {/* Row 1: Heading Title */}
              <div>
                <label className="input-label">Heading Title *</label>
                <input 
                  type="text" 
                  name="heading"
                  value={formData.heading} 
                  onChange={handleInputChange}
                  required
                  className="input-field" 
                />
              </div>

              {/* Subtitle */}
              <div>
                <label className="input-label">Subheading Description</label>
                <textarea 
                  name="subHeading"
                  rows="2"
                  value={formData.subHeading} 
                  onChange={handleInputChange}
                  className="input-field" 
                />
              </div>

              {/* Row 2: Media Backgrounds */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="input-label">Background Image URL</label>
                  <input 
                    type="url" 
                    name="backgroundImageUrl"
                    value={formData.backgroundImage.url} 
                    onChange={handleInputChange}
                    placeholder="https://images.unsplash.com/..."
                    className="input-field" 
                  />
                </div>
                <div>
                  <label className="input-label">Background Video Link (Optional)</label>
                  <input 
                    type="url" 
                    name="backgroundVideo"
                    value={formData.backgroundVideo} 
                    onChange={handleInputChange}
                    placeholder="YouTube Video URL"
                    className="input-field" 
                  />
                </div>
              </div>

              {/* Row 3: CTA Buttons configs */}
              <div className="space-y-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                <h4 className="text-xs uppercase tracking-widest font-semibold text-secondary-500">CTA Controls</h4>
                
                {/* Button 1 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="input-label">Primary Button Text</label>
                    <input 
                      type="text" 
                      name="text"
                      value={formData.ctaButton.text} 
                      onChange={(e) => handleInputChange(e, 'cta')}
                      className="input-field" 
                    />
                  </div>
                  <div>
                    <label className="input-label">Primary Button Link</label>
                    <input 
                      type="text" 
                      name="link"
                      value={formData.ctaButton.link} 
                      onChange={(e) => handleInputChange(e, 'cta')}
                      className="input-field" 
                    />
                  </div>
                </div>

                {/* Button 2 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="input-label">Secondary Button Text</label>
                    <input 
                      type="text" 
                      name="text"
                      value={formData.secondaryButton.text} 
                      onChange={(e) => handleInputChange(e, 'secondary')}
                      className="input-field" 
                    />
                  </div>
                  <div>
                    <label className="input-label">Secondary Button Link</label>
                    <input 
                      type="text" 
                      name="link"
                      value={formData.secondaryButton.link} 
                      onChange={(e) => handleInputChange(e, 'secondary')}
                      className="input-field" 
                    />
                  </div>
                </div>
              </div>

              {/* Row 4: Styling controls */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                <div>
                  <label className="input-label">Text Alignment</label>
                  <select 
                    name="textAlignment"
                    value={formData.textAlignment}
                    onChange={handleInputChange}
                    className="input-field"
                  >
                    <option value="left">Left</option>
                    <option value="center">Center</option>
                    <option value="right">Right</option>
                  </select>
                </div>
                <div>
                  <label className="input-label">Overlay Opacity (0.0 to 1.0)</label>
                  <input 
                    type="number" 
                    name="overlayOpacity"
                    step="0.1"
                    min="0"
                    max="1"
                    value={formData.overlayOpacity} 
                    onChange={handleInputChange}
                    className="input-field" 
                  />
                </div>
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
                  Is Enabled Slide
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
                {submitting ? 'Saving...' : 'Save Slide'}
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default ManageHero;
