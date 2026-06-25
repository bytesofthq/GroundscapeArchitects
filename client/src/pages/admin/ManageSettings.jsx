/**
 * Manage Settings Page — Comprehensive Settings Panel for Site metadata, Contact details, SEO, and Mail parameters
 */

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { 
  HiOutlineAdjustments, HiOutlineMail, HiOutlineGlobe, 
  HiOutlineClock, HiOutlineShare, HiOutlineServer 
} from 'react-icons/hi';
import api from '../../services/api';
import Loader from '../../components/common/Loader';

const ManageSettings = () => {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [activeTab, setActiveTab] = useState('general');

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const { data } = await api.get('/settings');
        setSettings(data.data || {});
      } catch (err) {
        console.error('Failed to load settings:', err);
        toast.error('Could not load site configuration.');
      } finally {
        setLoading(false);
      }
    };
    fetchSettings();
  }, []);

  const handleInputChange = (e, section) => {
    const { name, value } = e.target;
    if (section) {
      setSettings(prev => ({
        ...prev,
        [section]: {
          ...prev[section],
          [name]: value
        }
      }));
    } else {
      setSettings(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.put('/settings', settings);
      toast.success('Site settings updated successfully!');
    } catch (err) {
      console.error('Error saving settings:', err);
      toast.error('Failed to save settings configurations.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loader />;

  const tabs = [
    { id: 'general', label: 'General', icon: HiOutlineAdjustments },
    { id: 'contact', label: 'Contact Details', icon: HiOutlineMail },
    { id: 'social', label: 'Socials', icon: HiOutlineShare },
    { id: 'seo', label: 'SEO & Analytics', icon: HiOutlineGlobe },
    { id: 'smtp', label: 'SMTP Mail', icon: HiOutlineServer },
  ];

  return (
    <div className="max-w-4xl space-y-6">
      {/* Tabs list */}
      <div className="flex border-b border-gray-250 dark:border-gray-800 overflow-x-auto scrollbar-hide">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-3 border-b-2 text-xs uppercase tracking-wider font-semibold transition-colors ${
                activeTab === tab.id
                  ? 'border-primary-500 text-primary-500 font-bold'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      <form onSubmit={handleSubmit} className="bg-white dark:bg-dark-100 border border-gray-150 dark:border-gray-800 p-6 sm:p-8 space-y-6 shadow-sm">
        
        {/* Tab 1: General settings */}
        {activeTab === 'general' && (
          <div className="space-y-4">
            <h3 className="font-heading text-base font-semibold uppercase text-primary-500 dark:text-white border-b border-gray-100 dark:border-gray-800 pb-2">General Configurations</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="input-label">Site Name</label>
                <input 
                  type="text" 
                  name="siteName"
                  value={settings.siteName || ''}
                  onChange={(e) => handleInputChange(e)}
                  className="input-field" 
                />
              </div>
              <div>
                <label className="input-label">Tagline</label>
                <input 
                  type="text" 
                  name="tagline"
                  value={settings.tagline || ''}
                  onChange={(e) => handleInputChange(e)}
                  className="input-field" 
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="input-label">Primary Color Theme</label>
                <input 
                  type="color" 
                  name="primaryColor"
                  value={settings.primaryColor || '#2C3E2D'}
                  onChange={(e) => handleInputChange(e)}
                  className="w-full h-10 p-0 border border-gray-250 cursor-pointer" 
                />
              </div>
              <div>
                <label className="input-label">Secondary Color Theme</label>
                <input 
                  type="color" 
                  name="secondaryColor"
                  value={settings.secondaryColor || '#8B7E66'}
                  onChange={(e) => handleInputChange(e)}
                  className="w-full h-10 p-0 border border-gray-250 cursor-pointer" 
                />
              </div>
              <div>
                <label className="input-label">Accent Color Theme</label>
                <input 
                  type="color" 
                  name="accentColor"
                  value={settings.accentColor || '#A69578'}
                  onChange={(e) => handleInputChange(e)}
                  className="w-full h-10 p-0 border border-gray-250 cursor-pointer" 
                />
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Contact configurations */}
        {activeTab === 'contact' && (
          <div className="space-y-4">
            <h3 className="font-heading text-base font-semibold uppercase text-primary-500 dark:text-white border-b border-gray-100 dark:border-gray-800 pb-2">Contact Details</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="input-label">Office Address</label>
                <input 
                  type="text" 
                  name="address"
                  value={settings.contactInfo?.address || ''}
                  onChange={(e) => handleInputChange(e, 'contactInfo')}
                  className="input-field" 
                />
              </div>
              <div>
                <label className="input-label">Inquiry Email</label>
                <input 
                  type="email" 
                  name="email"
                  value={settings.contactInfo?.email || ''}
                  onChange={(e) => handleInputChange(e, 'contactInfo')}
                  className="input-field" 
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="input-label">Phone Line</label>
                <input 
                  type="text" 
                  name="phone"
                  value={settings.contactInfo?.phone || ''}
                  onChange={(e) => handleInputChange(e, 'contactInfo')}
                  className="input-field" 
                />
              </div>
              <div>
                <label className="input-label">WhatsApp Number</label>
                <input 
                  type="text" 
                  name="whatsapp"
                  value={settings.contactInfo?.whatsapp || ''}
                  onChange={(e) => handleInputChange(e, 'contactInfo')}
                  className="input-field" 
                />
              </div>
              <div>
                <label className="input-label">Office City</label>
                <input 
                  type="text" 
                  name="city"
                  value={settings.contactInfo?.city || ''}
                  onChange={(e) => handleInputChange(e, 'contactInfo')}
                  className="input-field" 
                />
              </div>
            </div>

            <div>
              <label className="input-label">Google Map Embed iframe Link (src url)</label>
              <textarea 
                name="mapEmbed"
                rows="3"
                value={settings.contactInfo?.mapEmbed || ''}
                onChange={(e) => handleInputChange(e, 'contactInfo')}
                className="input-field" 
              />
            </div>
          </div>
        )}

        {/* Tab 3: Social channels */}
        {activeTab === 'social' && (
          <div className="space-y-4">
            <h3 className="font-heading text-base font-semibold uppercase text-primary-500 dark:text-white border-b border-gray-100 dark:border-gray-800 pb-2">Social Channels</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="input-label">LinkedIn profile</label>
                <input 
                  type="url" 
                  name="linkedin"
                  value={settings.socialLinks?.linkedin || ''}
                  onChange={(e) => handleInputChange(e, 'socialLinks')}
                  className="input-field" 
                />
              </div>
              <div>
                <label className="input-label">Instagram feed URL</label>
                <input 
                  type="url" 
                  name="instagram"
                  value={settings.socialLinks?.instagram || ''}
                  onChange={(e) => handleInputChange(e, 'socialLinks')}
                  className="input-field" 
                />
              </div>
              <div>
                <label className="input-label">Facebook Profile</label>
                <input 
                  type="url" 
                  name="facebook"
                  value={settings.socialLinks?.facebook || ''}
                  onChange={(e) => handleInputChange(e, 'socialLinks')}
                  className="input-field" 
                />
              </div>
              <div>
                <label className="input-label">Twitter / X Profile</label>
                <input 
                  type="url" 
                  name="twitter"
                  value={settings.socialLinks?.twitter || ''}
                  onChange={(e) => handleInputChange(e, 'socialLinks')}
                  className="input-field" 
                />
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: SEO and Analytics */}
        {activeTab === 'seo' && (
          <div className="space-y-4">
            <h3 className="font-heading text-base font-semibold uppercase text-primary-500 dark:text-white border-b border-gray-100 dark:border-gray-800 pb-2">SEO & Analytics Configurations</h3>
            
            <div>
              <label className="input-label">Default SEO Page Title</label>
              <input 
                type="text" 
                name="defaultTitle"
                value={settings.seo?.defaultTitle || ''}
                onChange={(e) => handleInputChange(e, 'seo')}
                className="input-field" 
              />
            </div>

            <div>
              <label className="input-label">Default SEO Description</label>
              <textarea 
                name="defaultDescription"
                rows="3"
                value={settings.seo?.defaultDescription || ''}
                onChange={(e) => handleInputChange(e, 'seo')}
                className="input-field" 
              />
            </div>

            <div>
              <label className="input-label">Meta Keywords (comma separated)</label>
              <input 
                type="text" 
                name="keywords"
                value={settings.seo?.keywords || ''}
                onChange={(e) => handleInputChange(e, 'seo')}
                className="input-field" 
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="input-label">Google Analytics measurement ID</label>
                <input 
                  type="text" 
                  name="googleAnalytics"
                  value={settings.googleAnalytics || ''}
                  onChange={(e) => handleInputChange(e)}
                  className="input-field" 
                />
              </div>
              <div>
                <label className="input-label">Facebook Pixel ID</label>
                <input 
                  type="text" 
                  name="facebookPixel"
                  value={settings.facebookPixel || ''}
                  onChange={(e) => handleInputChange(e)}
                  className="input-field" 
                />
              </div>
            </div>
          </div>
        )}

        {/* Tab 5: SMTP Mail Configurations */}
        {activeTab === 'smtp' && (
          <div className="space-y-4">
            <h3 className="font-heading text-base font-semibold uppercase text-primary-500 dark:text-white border-b border-gray-100 dark:border-gray-800 pb-2">SMTP Mail Server Configurations</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2">
                <label className="input-label">SMTP Mail Host</label>
                <input 
                  type="text" 
                  name="host"
                  value={settings.smtp?.host || ''}
                  onChange={(e) => handleInputChange(e, 'smtp')}
                  className="input-field" 
                />
              </div>
              <div>
                <label className="input-label">SMTP Port</label>
                <input 
                  type="number" 
                  name="port"
                  value={settings.smtp?.port || ''}
                  onChange={(e) => handleInputChange(e, 'smtp')}
                  className="input-field" 
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="input-label">SMTP User</label>
                <input 
                  type="text" 
                  name="user"
                  value={settings.smtp?.user || ''}
                  onChange={(e) => handleInputChange(e, 'smtp')}
                  className="input-field" 
                />
              </div>
              <div>
                <label className="input-label">SMTP Password</label>
                <input 
                  type="password" 
                  name="pass"
                  value={settings.smtp?.pass || ''}
                  onChange={(e) => handleInputChange(e, 'smtp')}
                  className="input-field" 
                />
              </div>
            </div>
          </div>
        )}

        {/* Submit Bar */}
        <div className="pt-6 border-t border-gray-100 dark:border-gray-800 flex justify-end">
          <button
            type="submit"
            disabled={submitting}
            className="btn-primary flex items-center justify-center font-bold px-8 py-3 bg-primary-500 hover:bg-primary-600 border-none text-white text-xs uppercase"
          >
            {submitting ? 'Saving Configurations...' : 'Save Settings'}
          </button>
        </div>

      </form>
    </div>
  );
};

export default ManageSettings;
