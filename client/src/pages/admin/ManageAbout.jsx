/**
 * Manage About Page — CMS Panel for editing the dynamic About page components
 */

import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { HiOutlineInformationCircle } from 'react-icons/hi';
import api from '../../services/api';
import Loader from '../../components/common/Loader';

const ManageAbout = () => {
  const [aboutData, setAboutData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchAboutData = async () => {
      try {
        const { data } = await api.get('/about');
        setAboutData(data.data || {});
      } catch (err) {
        console.error('Failed to load about settings:', err);
        toast.error('Could not load About page content.');
      } finally {
        setLoading(false);
      }
    };
    fetchAboutData();
  }, []);

  const handleInputChange = (e, section) => {
    const { name, value } = e.target;
    if (section === 'coverImage') {
      setAboutData(prev => ({
        ...prev,
        coverImage: { ...prev.coverImage, url: value }
      }));
    } else if (section === 'founderImage') {
      setAboutData(prev => ({
        ...prev,
        founderImage: { ...prev.founderImage, url: value }
      }));
    } else {
      setAboutData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.put('/about', aboutData);
      toast.success('About page content updated successfully!');
    } catch (err) {
      console.error('Error saving about details:', err);
      toast.error('Failed to save about details.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="max-w-4xl space-y-6">
      
      {/* Header Panel */}
      <div className="bg-white dark:bg-dark-100 p-4 border border-gray-150 dark:border-gray-800 rounded-sm flex items-center gap-2">
        <HiOutlineInformationCircle className="w-5 h-5 text-secondary-500" />
        <span className="text-sm font-semibold uppercase tracking-wider text-primary-500 dark:text-white">About Page narrative CMS</span>
      </div>

      <form onSubmit={handleSubmit} className="bg-white dark:bg-dark-100 border border-gray-150 dark:border-gray-800 p-6 sm:p-8 space-y-6 shadow-sm">
        
        {/* Core narratives */}
        <div className="space-y-4">
          <h3 className="font-heading text-base font-semibold uppercase text-primary-500 dark:text-white border-b border-gray-100 dark:border-gray-800 pb-2">Firm History & Narrative</h3>
          
          <div>
            <label className="input-label">Company Story Brief</label>
            <textarea 
              name="companyStory"
              rows="5"
              value={aboutData.companyStory || ''}
              onChange={(e) => handleInputChange(e)}
              className="input-field" 
            />
          </div>

          <div>
            <label className="input-label">Historical Journey Timeline Description</label>
            <textarea 
              name="history"
              rows="3"
              value={aboutData.history || ''}
              onChange={(e) => handleInputChange(e)}
              className="input-field" 
            />
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="space-y-4 pt-4 border-t border-gray-100 dark:border-gray-800">
          <h3 className="font-heading text-base font-semibold uppercase text-primary-500 dark:text-white border-b border-gray-100 dark:border-gray-800 pb-2">Mission & Vision</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="input-label">Our Mission Statement</label>
              <textarea 
                name="mission"
                rows="4"
                value={aboutData.mission || ''}
                onChange={(e) => handleInputChange(e)}
                className="input-field text-xs sm:text-sm" 
              />
            </div>
            <div>
              <label className="input-label">Our Vision Statement</label>
              <textarea 
                name="vision"
                rows="4"
                value={aboutData.vision || ''}
                onChange={(e) => handleInputChange(e)}
                className="input-field text-xs sm:text-sm" 
              />
            </div>
          </div>
        </div>

        {/* Founder details */}
        <div className="space-y-4 pt-4 border-t border-gray-100 dark:border-gray-800">
          <h3 className="font-heading text-base font-semibold uppercase text-primary-500 dark:text-white border-b border-gray-100 dark:border-gray-800 pb-2">Founder Statement Profile</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="input-label">Founder / Principal Name</label>
              <input 
                type="text" 
                name="founderName"
                value={aboutData.founderName || ''}
                onChange={(e) => handleInputChange(e)}
                className="input-field" 
              />
            </div>
            <div>
              <label className="input-label">Founder Designation</label>
              <input 
                type="text" 
                name="founderDesignation"
                value={aboutData.founderDesignation || ''}
                onChange={(e) => handleInputChange(e)}
                className="input-field" 
              />
            </div>
          </div>

          <div>
            <label className="input-label">Founder Statement Message</label>
            <textarea 
              name="founderMessage"
              rows="4"
              value={aboutData.founderMessage || ''}
              onChange={(e) => handleInputChange(e)}
              className="input-field" 
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="input-label">Founder Portrait Photo URL</label>
              <input 
                type="url" 
                name="founderImageUrl"
                value={aboutData.founderImage?.url || ''}
                onChange={(e) => handleInputChange(e, 'founderImage')}
                placeholder="https://images.unsplash.com/..."
                className="input-field" 
              />
            </div>
            <div>
              <label className="input-label">Main About Page Banner Cover URL</label>
              <input 
                type="url" 
                name="coverImageUrl"
                value={aboutData.coverImage?.url || ''}
                onChange={(e) => handleInputChange(e, 'coverImage')}
                placeholder="https://images.unsplash.com/..."
                className="input-field" 
              />
            </div>
          </div>
        </div>

        {/* Submit Actions */}
        <div className="pt-6 border-t border-gray-150 dark:border-gray-800 flex justify-end">
          <button
            type="submit"
            disabled={submitting}
            className="btn-primary flex items-center justify-center font-bold px-8 py-3 bg-primary-500 hover:bg-primary-600 border-none text-white text-xs uppercase"
          >
            {submitting ? 'Saving narratives...' : 'Save About Data'}
          </button>
        </div>

      </form>
    </div>
  );
};

export default ManageAbout;
