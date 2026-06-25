/**
 * Manage Team — Team CMS Admin Page
 */

import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { 
  HiOutlinePencil, HiOutlineTrash, HiOutlinePlus, HiOutlineUserGroup, 
  HiOutlineX 
} from 'react-icons/hi';
import api from '../../services/api';
import Loader from '../../components/common/Loader';

const ManageTeam = () => {
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form Drawer States
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  
  const [formData, setFormData] = useState({
    name: '',
    designation: '',
    photo: { url: '' },
    bio: '',
    education: '',
    experience: '',
    email: '',
    phone: '',
    social: {
      linkedin: '',
      instagram: '',
      twitter: '',
    },
    order: 0,
    isActive: true,
  });

  const [submitting, setSubmitting] = useState(false);

  const fetchTeam = async () => {
    try {
      const { data } = await api.get('/team?limit=100&sort=order');
      setTeam(data.data || []);
    } catch (err) {
      console.error('Error fetching admin team:', err);
      toast.error('Could not load team data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeam();
  }, []);

  const handleOpenNew = () => {
    setEditId(null);
    setFormData({
      name: '',
      designation: '',
      photo: { url: '' },
      bio: '',
      education: '',
      experience: '',
      email: '',
      phone: '',
      social: {
        linkedin: '',
        instagram: '',
        twitter: '',
      },
      order: team.length,
      isActive: true,
    });
    setDrawerOpen(true);
  };

  const handleOpenEdit = (member) => {
    setEditId(member._id);
    setFormData({
      name: member.name || '',
      designation: member.designation || '',
      photo: { url: member.photo?.url || '' },
      bio: member.bio || '',
      education: member.education || '',
      experience: member.experience || '',
      email: member.email || '',
      phone: member.phone || '',
      social: {
        linkedin: member.social?.linkedin || '',
        instagram: member.social?.instagram || '',
        twitter: member.social?.twitter || '',
      },
      order: member.order || 0,
      isActive: member.isActive !== false,
    });
    setDrawerOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this team member?')) return;
    try {
      await api.delete(`/team/${id}`);
      toast.success('Team member deleted successfully.');
      setTeam(prev => prev.filter(item => item._id !== id));
    } catch (err) {
      console.error(err);
      toast.error('Failed to delete team member.');
    }
  };

  const handleInputChange = (e, section) => {
    const { name, value, type, checked } = e.target;
    if (section === 'social') {
      setFormData(prev => ({
        ...prev,
        social: {
          ...prev.social,
          [name]: value
        }
      }));
    } else if (name === 'photoUrl') {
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
    if (!formData.name || !formData.designation) {
      toast.error('Name and Designation are required.');
      return;
    }

    setSubmitting(true);
    try {
      if (editId) {
        await api.put(`/team/${editId}`, formData);
        toast.success('Team member updated successfully.');
      } else {
        await api.post('/team', formData);
        toast.success('New team member added.');
      }
      setDrawerOpen(false);
      fetchTeam();
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || 'Failed to save team member.');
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
          <HiOutlineUserGroup className="w-5 h-5 text-secondary-500" />
          <span className="text-sm font-semibold uppercase tracking-wider text-primary-500 dark:text-white">Team Management ({team.length})</span>
        </div>
        <button
          onClick={handleOpenNew}
          className="btn-primary btn-sm flex items-center gap-1.5"
        >
          <HiOutlinePlus /> Add Member
        </button>
      </div>

      {/* Team Table */}
      <div className="bg-white dark:bg-dark-100 border border-gray-150 dark:border-gray-800 overflow-x-auto rounded-sm">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-surface-light dark:bg-dark border-b border-gray-150 dark:border-gray-800 text-[10px] uppercase tracking-wider text-gray-500 font-bold">
              <th className="p-4 w-16 text-center">Order</th>
              <th className="p-4">Photo</th>
              <th className="p-4">Name</th>
              <th className="p-4">Designation</th>
              <th className="p-4">Email</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {team.map((member) => (
              <tr key={member._id} className="border-b border-gray-100 dark:border-gray-850 hover:bg-gray-50/50 dark:hover:bg-dark/20 text-gray-700 dark:text-gray-300">
                <td className="p-4 text-center font-semibold">{member.order}</td>
                <td className="p-4">
                  <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-100 dark:bg-dark shadow-sm">
                    {member.photo?.url ? (
                      <img src={member.photo.url} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full bg-primary-500/5 flex items-center justify-center font-bold text-[10px]">{member.name.charAt(0)}</div>
                    )}
                  </div>
                </td>
                <td className="p-4 font-semibold uppercase">{member.name}</td>
                <td className="p-4 uppercase">{member.designation}</td>
                <td className="p-4">{member.email || '-'}</td>
                <td className="p-4">
                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase border ${
                    member.isActive
                      ? 'text-green-500 bg-green-500/10 border-green-500/20'
                      : 'text-gray-400 bg-gray-500/10 border-gray-500/10'
                  }`}>
                    {member.isActive ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td className="p-4 text-center space-x-2">
                  <button
                    onClick={() => handleOpenEdit(member)}
                    className="p-1.5 bg-secondary-500/5 text-secondary-500 border border-secondary-500/20 hover:bg-secondary-500 hover:text-white transition-colors"
                  >
                    <HiOutlinePencil className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(member._id)}
                    className="p-1.5 bg-red-500/5 text-red-500 border border-red-500/20 hover:bg-red-50 hover:text-red-655 transition-colors"
                  >
                    <HiOutlineTrash className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
            {team.length === 0 && (
              <tr>
                <td colSpan="7" className="p-8 text-center text-gray-500">No team members found. Click "Add Member" to record one.</td>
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
                {editId ? 'Modify Member details' : 'Add New Member'}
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
                  <label className="input-label">Member Name *</label>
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
                  <label className="input-label">Designation *</label>
                  <input 
                    type="text" 
                    name="designation"
                    value={formData.designation} 
                    onChange={handleInputChange}
                    required
                    placeholder="e.g. Senior Designer"
                    className="input-field" 
                  />
                </div>
              </div>

              {/* Row 2: Photo URL */}
              <div>
                <label className="input-label">Portrait Photo URL</label>
                <input 
                  type="url" 
                  name="photoUrl"
                  value={formData.photo.url} 
                  onChange={handleInputChange}
                  placeholder="https://images.unsplash.com/..."
                  className="input-field" 
                />
              </div>

              {/* Row 3: Edu & Experience */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="input-label">Education / Credentials</label>
                  <input 
                    type="text" 
                    name="education"
                    value={formData.education} 
                    onChange={handleInputChange}
                    placeholder="e.g. B.Arch, Harvard University"
                    className="input-field" 
                  />
                </div>
                <div>
                  <label className="input-label">Career Experience</label>
                  <input 
                    type="text" 
                    name="experience"
                    value={formData.experience} 
                    onChange={handleInputChange}
                    placeholder="e.g. 10+ Years in Interior styling"
                    className="input-field" 
                  />
                </div>
              </div>

              {/* Row 4: Email & Phone & Order */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="input-label">Email</label>
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email} 
                    onChange={handleInputChange}
                    className="input-field" 
                  />
                </div>
                <div>
                  <label className="input-label">Phone</label>
                  <input 
                    type="text" 
                    name="phone"
                    value={formData.phone} 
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

              {/* Row 5: Social profiles */}
              <div className="space-y-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                <h4 className="text-xs uppercase tracking-widest font-semibold text-secondary-500">Social Connections</h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="input-label">LinkedIn profile</label>
                    <input 
                      type="url" 
                      name="linkedin"
                      value={formData.social.linkedin} 
                      onChange={(e) => handleInputChange(e, 'social')}
                      className="input-field" 
                    />
                  </div>
                  <div>
                    <label className="input-label">Instagram profile</label>
                    <input 
                      type="url" 
                      name="instagram"
                      value={formData.social.instagram} 
                      onChange={(e) => handleInputChange(e, 'social')}
                      className="input-field" 
                    />
                  </div>
                </div>
              </div>

              {/* Bio Narrative */}
              <div>
                <label className="input-label">Bio Narrative / Short Description</label>
                <textarea 
                  name="bio" 
                  rows="4"
                  value={formData.bio}
                  onChange={handleInputChange}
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
                  Show Member on Website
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
                {submitting ? 'Saving...' : 'Save Member'}
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default ManageTeam;
