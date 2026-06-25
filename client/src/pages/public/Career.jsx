/**
 * Careers Page — Displays job openings with description, details, requirements and direct apply form
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { useSelector } from 'react-redux';
import { 
  FaBriefcase, FaMapMarkerAlt, FaClock, FaCalendarTimes, 
  FaDollarSign, FaChevronDown, FaPaperPlane, FaUser, FaEnvelope, FaPhoneAlt, FaLink 
} from 'react-icons/fa';
import toast from 'react-hot-toast';
import api from '../../services/api';
import Loader from '../../components/common/Loader';

const Career = () => {
  const settings = useSelector((state) => state.settings.data);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Accordion state for active job ID
  const [expandedJobId, setExpandedJobId] = useState(null);

  // Application Form State
  const [applyForm, setApplyForm] = useState({
    name: '',
    email: '',
    phone: '',
    coverLetter: '',
    resumeUrl: '',
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const { data } = await api.get('/careers?isActive=true');
        setJobs(data.data || []);
      } catch (err) {
        console.error('Error fetching job positions:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  const handleApplySubmit = async (e, jobId) => {
    e.preventDefault();
    if (!applyForm.name || !applyForm.email) {
      toast.error('Name and Email are required.');
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        name: applyForm.name,
        email: applyForm.email,
        phone: applyForm.phone,
        coverLetter: applyForm.coverLetter,
        resume: {
          url: applyForm.resumeUrl,
          public_id: 'link', // standard identifier for external link
        }
      };

      await api.post(`/careers/${jobId}/apply`, payload);
      toast.success('Your job application was submitted successfully!');
      
      // Reset form
      setApplyForm({
        name: '',
        email: '',
        phone: '',
        coverLetter: '',
        resumeUrl: '',
      });
      setExpandedJobId(null);
    } catch (err) {
      console.error('Error submitting application:', err);
      toast.error(err.response?.data?.message || 'Failed to submit application.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setApplyForm(prev => ({ ...prev, [name]: value }));
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <>
      <Helmet>
        <title>Careers & Openings | {settings?.siteName || 'Groundscape Architects'}</title>
        <meta name="description" content="Join our architectural studio. View current vacancies and submit applications for senior architect, planner, and intern roles." />
      </Helmet>

      {/* Page Hero Header */}
      <div className="relative h-[45vh] flex items-center justify-center bg-dark overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-25" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=1200)' }} />
        <div className="absolute inset-0 bg-gradient-to-t from-dark to-transparent" />
        <div className="relative z-10 text-center px-4">
          <p className="font-accent text-secondary-300 italic text-lg md:text-xl mb-2">Build Your Career</p>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold text-white uppercase tracking-tight">Work With Us</h1>
          <div className="w-16 h-0.5 bg-secondary-500 mx-auto mt-4" />
        </div>
      </div>

      {/* Careers Content */}
      <section className="py-20 md:py-28 bg-white dark:bg-dark">
        <div className="container-custom">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <span className="font-accent text-lg text-secondary-500 italic">Join Our Studio</span>
            <h2 className="font-heading text-3xl md:text-4xl text-primary-500 dark:text-white uppercase font-bold mt-2">Open Positions</h2>
            <div className="divider mx-auto" />
            <p className="text-gray-500 dark:text-gray-400 font-light text-sm">
              We are constantly seeking passionate architects, interior designers, landscape specialists, and structural engineers to push the bounds of building design.
            </p>
          </div>

          {jobs.length === 0 ? (
            <div className="text-center py-12 bg-surface-light dark:bg-dark-100 p-8 border border-gray-150 dark:border-gray-800 max-w-xl mx-auto">
              <FaBriefcase className="w-12 h-12 mx-auto text-secondary-400 mb-4 opacity-55" />
              <h3 className="font-heading text-lg font-bold text-primary-500 dark:text-white uppercase">No Vacancies Currently</h3>
              <p className="text-gray-500 dark:text-gray-400 font-light text-xs mt-2 leading-relaxed">
                We do not have any open roles at this moment. You can check back later or send your portfolio directly to our general inquiry inbox.
              </p>
            </div>
          ) : (
            <div className="space-y-6 max-w-4xl mx-auto">
              {jobs.map((job) => {
                const isExpanded = expandedJobId === job._id;
                return (
                  <div key={job._id} className="border border-gray-150 dark:border-gray-800">
                    
                    {/* Collapsed Job Header */}
                    <button
                      onClick={() => setExpandedJobId(isExpanded ? null : job._id)}
                      className="w-full p-6 text-left flex flex-col md:flex-row md:items-center justify-between gap-4 bg-surface-light dark:bg-dark-100 hover:bg-gray-100 dark:hover:bg-dark-50 transition-colors"
                    >
                      <div className="space-y-2">
                        <span className="text-[10px] uppercase tracking-widest font-semibold text-secondary-500 px-2 py-0.5 border border-secondary-500/30 bg-secondary-500/5">
                          {job.department || 'Studio'}
                        </span>
                        <h3 className="font-heading text-lg font-bold text-primary-500 dark:text-white uppercase mt-2">
                          {job.title}
                        </h3>
                        
                        {/* Meta Specifications */}
                        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-gray-500 dark:text-gray-400 pt-1 font-light">
                          <span className="flex items-center gap-1.5"><FaMapMarkerAlt /> {job.location || 'HQ Studio'}</span>
                          <span className="flex items-center gap-1.5"><FaClock /> {job.type}</span>
                          {job.experience && <span className="flex items-center gap-1.5">Exp: {job.experience}</span>}
                          {job.salary && <span className="flex items-center gap-1.5"><FaDollarSign className="text-[10px]" /> {job.salary}</span>}
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <span className="text-xs uppercase tracking-widest text-primary-500 font-bold hidden sm:inline">
                          {isExpanded ? 'Collapse Details' : 'View Position'}
                        </span>
                        <FaChevronDown className={`w-3.5 h-3.5 text-secondary-500 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
                      </div>
                    </button>

                    {/* Expanded Job Details & Apply Form */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="p-6 md:p-8 border-t border-gray-100 dark:border-gray-800 space-y-8 bg-white dark:bg-dark">
                            
                            {/* Narrative Job description */}
                            <div className="space-y-3">
                              <h4 className="text-xs uppercase tracking-widest text-primary-500 dark:text-secondary-400 font-bold">Role Description</h4>
                              <p className="text-gray-600 dark:text-gray-300 font-light text-sm leading-relaxed whitespace-pre-line">
                                {job.description}
                              </p>
                            </div>

                            {/* Requirements, Responsibilities & Benefits */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                              {job.requirements && job.requirements.length > 0 && (
                                <div className="space-y-3">
                                  <h4 className="text-xs uppercase tracking-widest text-primary-500 dark:text-secondary-400 font-bold">Requirements</h4>
                                  <ul className="list-disc pl-5 text-gray-500 dark:text-gray-400 font-light text-xs space-y-1.5">
                                    {job.requirements.map((req, i) => <li key={i}>{req}</li>)}
                                  </ul>
                                </div>
                              )}
                              
                              {job.responsibilities && job.responsibilities.length > 0 && (
                                <div className="space-y-3">
                                  <h4 className="text-xs uppercase tracking-widest text-primary-500 dark:text-secondary-400 font-bold">Responsibilities</h4>
                                  <ul className="list-disc pl-5 text-gray-500 dark:text-gray-400 font-light text-xs space-y-1.5">
                                    {job.responsibilities.map((resp, i) => <li key={i}>{resp}</li>)}
                                  </ul>
                                </div>
                              )}
                            </div>

                            {job.benefits && job.benefits.length > 0 && (
                              <div className="space-y-3">
                                <h4 className="text-xs uppercase tracking-widest text-primary-500 dark:text-secondary-400 font-bold">Role Benefits</h4>
                                <ul className="list-disc pl-5 text-gray-500 dark:text-gray-400 font-light text-xs space-y-1.5">
                                  {job.benefits.map((ben, i) => <li key={i}>{ben}</li>)}
                                </ul>
                              </div>
                            )}

                            {job.deadline && (
                              <div className="text-xs text-red-500 flex items-center gap-1.5 font-semibold">
                                <FaCalendarTimes /> Application Deadline: {new Date(job.deadline).toLocaleDateString(undefined, {month: 'long', day: 'numeric', year: 'numeric'})}
                              </div>
                            )}

                            {/* Apply Form Panel */}
                            <div className="pt-8 border-t border-gray-100 dark:border-gray-800 space-y-6">
                              <h4 className="text-xs uppercase tracking-[0.15em] text-primary-500 dark:text-secondary-400 font-bold">
                                Apply for this position
                              </h4>

                              <form onSubmit={(e) => handleApplySubmit(e, job._id)} className="space-y-4">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                  <div className="relative">
                                    <input
                                      type="text"
                                      name="name"
                                      placeholder="Your Full Name *"
                                      value={applyForm.name}
                                      onChange={handleInputChange}
                                      required
                                      className="input-field pl-10"
                                    />
                                    <FaUser className="absolute left-3.5 top-3.5 text-gray-400 text-xs" />
                                  </div>

                                  <div className="relative">
                                    <input
                                      type="email"
                                      name="email"
                                      placeholder="Your Email Address *"
                                      value={applyForm.email}
                                      onChange={handleInputChange}
                                      required
                                      className="input-field pl-10"
                                    />
                                    <FaEnvelope className="absolute left-3.5 top-3.5 text-gray-400 text-xs" />
                                  </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                  <div className="relative">
                                    <input
                                      type="tel"
                                      name="phone"
                                      placeholder="Your Phone Number"
                                      value={applyForm.phone}
                                      onChange={handleInputChange}
                                      className="input-field pl-10"
                                    />
                                    <FaPhoneAlt className="absolute left-3.5 top-3.5 text-gray-400 text-xs" />
                                  </div>

                                  <div className="relative">
                                    <input
                                      type="url"
                                      name="resumeUrl"
                                      placeholder="Resume/Portfolio Link (Google Drive, LinkedIn, etc.)"
                                      value={applyForm.resumeUrl}
                                      onChange={handleInputChange}
                                      className="input-field pl-10"
                                    />
                                    <FaLink className="absolute left-3.5 top-3.5 text-gray-400 text-xs" />
                                  </div>
                                </div>

                                <div>
                                  <textarea
                                    name="coverLetter"
                                    rows="4"
                                    placeholder="Brief Cover Letter / Introduction..."
                                    value={applyForm.coverLetter}
                                    onChange={handleInputChange}
                                    className="input-field"
                                  />
                                </div>

                                <div className="pt-2">
                                  <button
                                    type="submit"
                                    disabled={submitting}
                                    className="btn-primary btn-sm flex items-center gap-2"
                                  >
                                    {submitting ? 'Submitting...' : 'Submit Application'} <FaPaperPlane className="text-[10px]" />
                                  </button>
                                </div>
                              </form>
                            </div>

                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Career;
