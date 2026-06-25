/**
 * Manage Careers — Careers & Applications CMS Admin Page
 */

import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { 
  HiOutlinePencil, HiOutlineTrash, HiOutlinePlus, HiOutlineBriefcase, 
  HiOutlineX, HiOutlineUser, HiOutlineMail, HiOutlineCalendar, HiOutlineLink,
  HiOutlineCheckCircle, HiOutlineExclamationCircle 
} from 'react-icons/hi';
import api from '../../services/api';
import Loader from '../../components/common/Loader';

const ManageCareers = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('positions');

  // Selected Job for Applications View
  const [selectedJobId, setSelectedJobId] = useState('');
  const [applications, setApplications] = useState([]);
  const [loadingApps, setLoadingApps] = useState(false);

  // Form Drawer States for Job Editor
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  
  const [formData, setFormData] = useState({
    title: '',
    department: 'architecture',
    type: 'full-time',
    location: '',
    experience: '',
    salary: '',
    description: '',
    requirements: '',
    responsibilities: '',
    benefits: '',
    isActive: true,
  });

  const [submitting, setSubmitting] = useState(false);

  const fetchJobs = async () => {
    try {
      const { data } = await api.get('/careers');
      setJobs(data.data || []);
      if (data.data?.length > 0 && !selectedJobId) {
        setSelectedJobId(data.data[0]._id);
      }
    } catch (err) {
      console.error('Error fetching admin jobs:', err);
      toast.error('Could not load career positions.');
    } finally {
      setLoading(false);
    }
  };

  const fetchApplications = async (jobId) => {
    if (!jobId) return;
    setLoadingApps(true);
    try {
      const { data } = await api.get(`/careers/${jobId}/applications`);
      setApplications(data.data || []);
    } catch (err) {
      console.error('Error fetching job applications:', err);
      toast.error('Could not load job candidate applications.');
    } finally {
      setLoadingApps(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  // Fetch applications when selectedJobId or activeTab changes
  useEffect(() => {
    if (activeTab === 'applications' && selectedJobId) {
      fetchApplications(selectedJobId);
    }
  }, [selectedJobId, activeTab]);

  const handleOpenNew = () => {
    setEditId(null);
    setFormData({
      title: '',
      department: 'architecture',
      type: 'full-time',
      location: '',
      experience: '',
      salary: '',
      description: '',
      requirements: '',
      responsibilities: '',
      benefits: '',
      isActive: true,
    });
    setDrawerOpen(true);
  };

  const handleOpenEdit = (job) => {
    setEditId(job._id);
    setFormData({
      title: job.title || '',
      department: job.department || 'architecture',
      type: job.type || 'full-time',
      location: job.location || '',
      experience: job.experience || '',
      salary: job.salary || '',
      description: job.description || '',
      requirements: job.requirements ? job.requirements.join('\n') : '',
      responsibilities: job.responsibilities ? job.responsibilities.join('\n') : '',
      benefits: job.benefits ? job.benefits.join('\n') : '',
      isActive: job.isActive !== false,
    });
    setDrawerOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this job vacancy listing?')) return;
    try {
      await api.delete(`/careers/${id}`);
      toast.success('Job listing deleted successfully.');
      setJobs(prev => prev.filter(item => item._id !== id));
      if (selectedJobId === id) setSelectedJobId('');
    } catch (err) {
      console.error(err);
      toast.error('Failed to delete job listing.');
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
    if (!formData.title || !formData.description) {
      toast.error('Title and Description are required.');
      return;
    }

    setSubmitting(true);
    try {
      // Split newline descriptions to arrays
      const payload = {
        ...formData,
        requirements: formData.requirements.split('\n').map(t => t.trim()).filter(Boolean),
        responsibilities: formData.responsibilities.split('\n').map(t => t.trim()).filter(Boolean),
        benefits: formData.benefits.split('\n').map(t => t.trim()).filter(Boolean),
      };

      if (editId) {
        await api.put(`/careers/${editId}`, payload);
        toast.success('Job position updated successfully.');
      } else {
        await api.post('/careers', payload);
        toast.success('New job position created.');
      }
      setDrawerOpen(false);
      fetchJobs();
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || 'Failed to save job position.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="space-y-6">
      
      {/* Navigation Tabs */}
      <div className="flex border-b border-gray-250 dark:border-gray-800">
        <button
          onClick={() => setActiveTab('positions')}
          className={`px-5 py-3 border-b-2 text-xs uppercase tracking-wider font-semibold transition-colors ${
            activeTab === 'positions'
              ? 'border-primary-500 text-primary-500 font-bold'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Job Positions
        </button>
        <button
          onClick={() => setActiveTab('applications')}
          className={`px-5 py-3 border-b-2 text-xs uppercase tracking-wider font-semibold transition-colors ${
            activeTab === 'applications'
              ? 'border-primary-500 text-primary-500 font-bold'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Candidate Applications
        </button>
      </div>

      {activeTab === 'positions' ? (
        <>
          {/* Header Controls */}
          <div className="flex justify-between items-center bg-white dark:bg-dark-100 p-4 border border-gray-150 dark:border-gray-800 rounded-sm">
            <div className="flex items-center gap-2">
              <HiOutlineBriefcase className="w-5 h-5 text-secondary-500" />
              <span className="text-sm font-semibold uppercase tracking-wider text-primary-500 dark:text-white">Active Vacancies ({jobs.length})</span>
            </div>
            <button
              onClick={handleOpenNew}
              className="btn-primary btn-sm flex items-center gap-1.5"
            >
              <HiOutlinePlus /> Add Position
            </button>
          </div>

          {/* Job Positions Table */}
          <div className="bg-white dark:bg-dark-100 border border-gray-150 dark:border-gray-800 overflow-x-auto rounded-sm">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-surface-light dark:bg-dark border-b border-gray-150 dark:border-gray-800 text-[10px] uppercase tracking-wider text-gray-500 font-bold">
                  <th className="p-4">Title</th>
                  <th className="p-4">Department</th>
                  <th className="p-4">Type</th>
                  <th className="p-4">Location</th>
                  <th className="p-4">Submissions</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {jobs.map((job) => (
                  <tr key={job._id} className="border-b border-gray-100 dark:border-gray-855 hover:bg-gray-50/50 dark:hover:bg-dark/20 text-gray-700 dark:text-gray-300">
                    <td className="p-4 font-semibold uppercase">{job.title}</td>
                    <td className="p-4 uppercase text-secondary-500">{job.department}</td>
                    <td className="p-4 uppercase">{job.type}</td>
                    <td className="p-4">{job.location || '-'}</td>
                    <td className="p-4 font-semibold font-mono text-primary-500">{job.applications?.length || 0} apps</td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase border ${
                        job.isActive
                          ? 'text-green-500 bg-green-500/10 border-green-500/20'
                          : 'text-gray-400 bg-gray-500/10 border-gray-500/10'
                      }`}>
                        {job.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="p-4 text-center space-x-2">
                      <button
                        onClick={() => handleOpenEdit(job)}
                        className="p-1.5 bg-secondary-500/5 text-secondary-500 border border-secondary-500/20 hover:bg-secondary-500 hover:text-white transition-colors"
                      >
                        <HiOutlinePencil className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(job._id)}
                        className="p-1.5 bg-red-500/5 text-red-500 border border-red-500/20 hover:bg-red-50 hover:text-red-655 transition-colors"
                      >
                        <HiOutlineTrash className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
                {jobs.length === 0 && (
                  <tr>
                    <td colSpan="7" className="p-8 text-center text-gray-500">No job openings found. Click "Add Position" to draft one.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        /* Applications Tab */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* List of positions for selecting */}
          <div className="lg:col-span-4 bg-white dark:bg-dark-100 border border-gray-150 dark:border-gray-800 p-5 space-y-3">
            <h4 className="text-xs uppercase font-bold text-primary-500 dark:text-white mb-3">Select Job Opening</h4>
            {jobs.map((job) => (
              <button
                key={job._id}
                onClick={() => setSelectedJobId(job._id)}
                className={`w-full p-3.5 text-left border flex flex-col transition-colors ${
                  selectedJobId === job._id
                    ? 'border-primary-500 bg-primary-500/5'
                    : 'border-gray-150 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-dark/10'
                }`}
              >
                <span className="text-xs font-semibold uppercase tracking-wide text-gray-700 dark:text-gray-300">{job.title}</span>
                <span className="text-[10px] uppercase text-secondary-500 mt-1">{job.applications?.length || 0} Applications</span>
              </button>
            ))}
          </div>

          {/* Applications list */}
          <div className="lg:col-span-8 space-y-4">
            {loadingApps ? (
              <Loader />
            ) : applications.length === 0 ? (
              <div className="p-10 border border-gray-150 dark:border-gray-800 bg-white dark:bg-dark-100 text-center text-gray-400">
                No job applications received yet for this position.
              </div>
            ) : (
              <div className="space-y-4">
                {applications.map((app, index) => (
                  <div key={app._id || index} className="bg-white dark:bg-dark-100 border border-gray-150 dark:border-gray-800 p-6 flex flex-col gap-4 shadow-sm">
                    {/* Candidate Identity */}
                    <div className="flex justify-between items-start">
                      <div className="space-y-1">
                        <h4 className="font-heading text-sm font-semibold uppercase text-primary-500 dark:text-white flex items-center gap-1.5">
                          <HiOutlineUser className="text-secondary-500" /> {app.name}
                        </h4>
                        <div className="flex flex-wrap gap-x-4 text-[10px] text-gray-500 font-light pt-0.5">
                          <span className="flex items-center gap-1"><HiOutlineMail /> {app.email}</span>
                          {app.phone && <span className="flex items-center gap-1">Tel: {app.phone}</span>}
                          <span className="flex items-center gap-1"><HiOutlineCalendar /> {new Date(app.appliedAt).toLocaleDateString()}</span>
                        </div>
                      </div>

                      {/* Status indicator */}
                      <span className="px-2.5 py-0.5 border border-secondary-500/20 bg-secondary-500/5 text-secondary-500 text-[9px] font-bold uppercase rounded">
                        {app.status || 'pending'}
                      </span>
                    </div>

                    {/* Cover Letter */}
                    {app.coverLetter && (
                      <div className="text-[11px] text-gray-600 dark:text-gray-450 leading-relaxed italic bg-surface-light dark:bg-dark/20 p-3.5 border-l border-secondary-400 whitespace-pre-line">
                        "{app.coverLetter}"
                      </div>
                    )}

                    {/* Resume link */}
                    {app.resume?.url && (
                      <div className="pt-2 flex justify-between items-center text-xs border-t border-gray-100 dark:border-gray-800/80">
                        <a 
                          href={app.resume.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 text-primary-500 font-bold uppercase hover:underline"
                        >
                          <HiOutlineLink className="w-3.5 h-3.5" /> View Resume Document
                        </a>
                      </div>
                    )}

                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Drawer Editor Form */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex justify-end" onClick={() => setDrawerOpen(false)}>
          <div className="w-full max-w-2xl bg-white dark:bg-dark h-full shadow-2xl overflow-y-auto flex flex-col justify-between" onClick={(e) => e.stopPropagation()}>
            
            {/* Drawer Header */}
            <div className="p-6 border-b border-gray-150 dark:border-gray-800 bg-surface-light dark:bg-dark-100 flex justify-between items-center">
              <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-primary-500 dark:text-white">
                {editId ? 'Modify Job Opening' : 'Draft Job Vacancy'}
              </h3>
              <button onClick={() => setDrawerOpen(false)} className="p-2 text-gray-400 hover:text-white">
                <HiOutlineX className="w-5 h-5" />
              </button>
            </div>

            {/* Drawer Form Body */}
            <form onSubmit={handleSubmit} className="flex-1 p-8 space-y-6">
              
              {/* Row 1: Title & Department */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="input-label">Job Title *</label>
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
                  <label className="input-label">Department</label>
                  <select 
                    name="department"
                    value={formData.department}
                    onChange={handleInputChange}
                    className="input-field uppercase"
                  >
                    <option value="architecture">Architecture</option>
                    <option value="planning">Urban Planning</option>
                    <option value="interior">Interior Styling</option>
                    <option value="landscape">Landscape Design</option>
                    <option value="construction">Project Management</option>
                  </select>
                </div>
              </div>

              {/* Row 2: Type, Location, Experience */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="input-label">Job Type</label>
                  <select 
                    name="type"
                    value={formData.type}
                    onChange={handleInputChange}
                    className="input-field"
                  >
                    <option value="full-time">Full-Time</option>
                    <option value="part-time">Part-Time</option>
                    <option value="contract">Contract</option>
                    <option value="internship">Internship</option>
                  </select>
                </div>
                <div>
                  <label className="input-label">Office Location</label>
                  <input 
                    type="text" 
                    name="location"
                    value={formData.location} 
                    onChange={handleInputChange}
                    placeholder="e.g. Mumbai Studio"
                    className="input-field" 
                  />
                </div>
                <div>
                  <label className="input-label">Experience Required</label>
                  <input 
                    type="text" 
                    name="experience"
                    value={formData.experience} 
                    onChange={handleInputChange}
                    placeholder="e.g. 3-5 Years"
                    className="input-field" 
                  />
                </div>
              </div>

              {/* Row 3: Salary */}
              <div>
                <label className="input-label">Salary Range / Package</label>
                <input 
                  type="text" 
                  name="salary"
                  value={formData.salary} 
                  onChange={handleInputChange}
                  placeholder="e.g. Competitive / Depend on Exp"
                  className="input-field" 
                />
              </div>

              {/* Narratives */}
              <div className="space-y-4">
                <div>
                  <label className="input-label">Job Description / Scope *</label>
                  <textarea 
                    name="description" 
                    rows="5"
                    value={formData.description}
                    onChange={handleInputChange}
                    required
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="input-label">Job Requirements (Enter each on a new line)</label>
                  <textarea 
                    name="requirements" 
                    rows="4"
                    value={formData.requirements}
                    onChange={handleInputChange}
                    placeholder="Must hold a Bachelor of Architecture degree..."
                    className="input-field text-xs leading-relaxed"
                  />
                </div>
                <div>
                  <label className="input-label">Job Responsibilities (Enter each on a new line)</label>
                  <textarea 
                    name="responsibilities" 
                    rows="4"
                    value={formData.responsibilities}
                    onChange={handleInputChange}
                    placeholder="Lead design layouts on residential projects..."
                    className="input-field text-xs leading-relaxed"
                  />
                </div>
                <div>
                  <label className="input-label">Benefits (Enter each on a new line)</label>
                  <textarea 
                    name="benefits" 
                    rows="4"
                    value={formData.benefits}
                    onChange={handleInputChange}
                    placeholder="Health insurance packages..."
                    className="input-field text-xs leading-relaxed"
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
                  Accepting Candidates (Show vacancy)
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
                {submitting ? 'Saving...' : 'Save Job'}
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default ManageCareers;
