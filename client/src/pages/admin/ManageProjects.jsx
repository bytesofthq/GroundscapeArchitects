/**
 * Manage Projects — Project CMS Admin Page
 */

import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { 
  HiOutlinePencil, HiOutlineTrash, HiOutlinePlus, HiOutlineOfficeBuilding, 
  HiOutlineCheck, HiOutlineEye, HiOutlineX 
} from 'react-icons/hi';
import api from '../../services/api';
import Loader from '../../components/common/Loader';

const ManageProjects = () => {
  const [projects, setProjects] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form Drawer States
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    location: '',
    client: '',
    area: '',
    completionDate: '',
    status: 'completed',
    architect: '',
    description: '',
    overview: '',
    challenge: '',
    solution: '',
    coverImage: { url: '' },
    isFeatured: false,
    publishStatus: 'draft',
  });

  const [submitting, setSubmitting] = useState(false);

  const fetchProjectsAndCategories = async () => {
    try {
      const [projRes, catRes] = await Promise.all([
        api.get('/projects?limit=100&sort=-createdAt'),
        api.get('/categories')
      ]);
      setProjects(projRes.data.data || []);
      setCategories(catRes.data.data || []);
      
      // Auto select first category if available
      if (catRes.data.data?.length > 0 && !formData.category) {
        setFormData(prev => ({ ...prev, category: catRes.data.data[0]._id }));
      }
    } catch (err) {
      console.error('Error fetching admin project data:', err);
      toast.error('Could not load portfolio data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjectsAndCategories();
  }, []);

  const handleOpenNew = () => {
    setEditId(null);
    setFormData({
      title: '',
      category: categories[0]?._id || '',
      location: '',
      client: '',
      area: '',
      completionDate: '',
      status: 'completed',
      architect: '',
      description: '',
      overview: '',
      challenge: '',
      solution: '',
      coverImage: { url: '' },
      isFeatured: false,
      publishStatus: 'draft',
    });
    setDrawerOpen(true);
  };

  const handleOpenEdit = (project) => {
    setEditId(project._id);
    setFormData({
      title: project.title || '',
      category: project.category?._id || project.category || '',
      location: project.location || '',
      client: project.client || '',
      area: project.area || '',
      completionDate: project.completionDate ? project.completionDate.split('T')[0] : '',
      status: project.status || 'completed',
      architect: project.architect || '',
      description: project.description || '',
      overview: project.overview || '',
      challenge: project.challenge || '',
      solution: project.solution || '',
      coverImage: { url: project.coverImage?.url || '' },
      isFeatured: !!project.isFeatured,
      publishStatus: project.publishStatus || 'draft',
    });
    setDrawerOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this project?')) return;
    try {
      await api.delete(`/projects/${id}`);
      toast.success('Project deleted successfully.');
      setProjects(prev => prev.filter(item => item._id !== id));
    } catch (err) {
      console.error(err);
      toast.error('Failed to delete project.');
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name === 'coverImageUrl') {
      setFormData(prev => ({
        ...prev,
        coverImage: { ...prev.coverImage, url: value }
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
    if (!formData.title || !formData.category) {
      toast.error('Title and Category are required.');
      return;
    }

    setSubmitting(true);
    try {
      if (editId) {
        await api.put(`/projects/${editId}`, formData);
        toast.success('Project updated successfully.');
      } else {
        await api.post('/projects', formData);
        toast.success('New project created.');
      }
      setDrawerOpen(false);
      fetchProjectsAndCategories();
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || 'Failed to save project details.');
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
          <HiOutlineOfficeBuilding className="w-5 h-5 text-secondary-500" />
          <span className="text-sm font-semibold uppercase tracking-wider text-primary-500 dark:text-white">Portfolio Showcase ({projects.length})</span>
        </div>
        <button
          onClick={handleOpenNew}
          className="btn-primary btn-sm flex items-center gap-1.5"
        >
          <HiOutlinePlus /> Add Project
        </button>
      </div>

      {/* Projects Table */}
      <div className="bg-white dark:bg-dark-100 border border-gray-150 dark:border-gray-800 overflow-x-auto rounded-sm">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-surface-light dark:bg-dark border-b border-gray-150 dark:border-gray-800 text-[10px] uppercase tracking-wider text-gray-500 font-bold">
              <th className="p-4">Cover</th>
              <th className="p-4">Title</th>
              <th className="p-4">Category</th>
              <th className="p-4">Location</th>
              <th className="p-4">Featured</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((proj) => (
              <tr key={proj._id} className="border-b border-gray-100 dark:border-gray-850 hover:bg-gray-50/50 dark:hover:bg-dark/20 text-gray-700 dark:text-gray-300">
                <td className="p-4">
                  <div className="w-10 h-10 bg-gray-100 dark:bg-dark overflow-hidden shadow-sm">
                    {proj.coverImage?.url ? (
                      <img src={proj.coverImage.url} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full bg-primary-500/5" />
                    )}
                  </div>
                </td>
                <td className="p-4 font-semibold uppercase">{proj.title}</td>
                <td className="p-4 uppercase">{proj.category?.name || 'Architecture'}</td>
                <td className="p-4">{proj.location || '-'}</td>
                <td className="p-4">
                  {proj.isFeatured ? (
                    <span className="text-yellow-500 bg-yellow-500/10 px-2 py-0.5 rounded font-bold uppercase text-[9px] tracking-widest border border-yellow-500/20">Featured</span>
                  ) : (
                    <span className="text-gray-400 font-light">-</span>
                  )}
                </td>
                <td className="p-4">
                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase border ${
                    proj.publishStatus === 'published'
                      ? 'text-green-500 bg-green-500/10 border-green-500/20'
                      : 'text-gray-400 bg-gray-500/10 border-gray-500/10'
                  }`}>
                    {proj.publishStatus}
                  </span>
                </td>
                <td className="p-4 text-center space-x-2">
                  <button
                    onClick={() => handleOpenEdit(proj)}
                    className="p-1.5 bg-secondary-500/5 text-secondary-500 border border-secondary-500/20 hover:bg-secondary-500 hover:text-white transition-colors"
                  >
                    <HiOutlinePencil className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(proj._id)}
                    className="p-1.5 bg-red-500/5 text-red-500 border border-red-500/20 hover:bg-red-50 hover:text-red-600 transition-colors"
                  >
                    <HiOutlineTrash className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
            {projects.length === 0 && (
              <tr>
                <td colSpan="7" className="p-8 text-center text-gray-500">No project listings found. Click "Add Project" to draft one.</td>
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
                {editId ? 'Modify Project Draft' : 'Draft New Project'}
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
                  <label className="input-label">Project Title *</label>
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
                  <label className="input-label">Project Category *</label>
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

              {/* Row 2: Location, Client, Architect */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="input-label">Location</label>
                  <input 
                    type="text" 
                    name="location"
                    value={formData.location} 
                    onChange={handleInputChange}
                    className="input-field" 
                  />
                </div>
                <div>
                  <label className="input-label">Client</label>
                  <input 
                    type="text" 
                    name="client"
                    value={formData.client} 
                    onChange={handleInputChange}
                    className="input-field" 
                  />
                </div>
                <div>
                  <label className="input-label">Lead Architect</label>
                  <input 
                    type="text" 
                    name="architect"
                    value={formData.architect} 
                    onChange={handleInputChange}
                    className="input-field" 
                  />
                </div>
              </div>

              {/* Row 3: Area, Date, Status */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="input-label">Area (e.g. 5000 sq ft)</label>
                  <input 
                    type="text" 
                    name="area"
                    value={formData.area} 
                    onChange={handleInputChange}
                    className="input-field" 
                  />
                </div>
                <div>
                  <label className="input-label">Completion Date</label>
                  <input 
                    type="date" 
                    name="completionDate"
                    value={formData.completionDate} 
                    onChange={handleInputChange}
                    className="input-field" 
                  />
                </div>
                <div>
                  <label className="input-label">Execution Status</label>
                  <select 
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                    className="input-field"
                  >
                    <option value="completed">Completed</option>
                    <option value="ongoing">Ongoing</option>
                    <option value="upcoming">Upcoming</option>
                  </select>
                </div>
              </div>

              {/* Media URL Cover */}
              <div>
                <label className="input-label">Cover Image URL</label>
                <input 
                  type="url" 
                  name="coverImageUrl"
                  value={formData.coverImage.url} 
                  onChange={handleInputChange}
                  placeholder="https://images.unsplash.com/..."
                  className="input-field" 
                />
              </div>

              {/* Narratives */}
              <div className="space-y-4">
                <div>
                  <label className="input-label">Short Description / Design Concept</label>
                  <textarea 
                    name="description" 
                    rows="3"
                    value={formData.description}
                    onChange={handleInputChange}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="input-label">Brief Overview</label>
                  <textarea 
                    name="overview" 
                    rows="3"
                    value={formData.overview}
                    onChange={handleInputChange}
                    className="input-field"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="input-label">The Challenge</label>
                    <textarea 
                      name="challenge" 
                      rows="3"
                      value={formData.challenge}
                      onChange={handleInputChange}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="input-label">The Solution</label>
                    <textarea 
                      name="solution" 
                      rows="3"
                      value={formData.solution}
                      onChange={handleInputChange}
                      className="input-field"
                    />
                  </div>
                </div>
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
                  Featured Project
                </label>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">Publish Status:</span>
                  <select 
                    name="publishStatus"
                    value={formData.publishStatus}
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
                {submitting ? 'Saving...' : 'Save Draft'}
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default ManageProjects;
