/**
 * Contact Page — Complete contact form with settings integration and Google Maps embed
 */

import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useSelector } from 'react-redux';
import { 
  FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock, 
  FaPaperPlane, FaWhatsapp, FaUser, FaFileAlt 
} from 'react-icons/fa';
import toast from 'react-hot-toast';
import api from '../../services/api';

const Contact = () => {
  const settings = useSelector((state) => state.settings.data);
  
  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Please fill in all required fields (*).');
      return;
    }

    setSubmitting(true);
    try {
      await api.post('/contact', formData);
      toast.success('Your message was sent successfully! We will get back to you shortly.');
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      });
    } catch (err) {
      console.error('Error sending message:', err);
      toast.error(err.response?.data?.message || 'Failed to send message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  // Resolve mapping location values
  const addressString = settings?.contactInfo
    ? `${settings.contactInfo.address || ''}, ${settings.contactInfo.city || ''}, ${settings.contactInfo.state || ''}, ${settings.contactInfo.country || ''}`
    : '123 Architecture Lane, Mumbai, India';

  // Embed map fallback link
  const defaultMapEmbed = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.803799650393!2d72.8498877148972!3d19.028390687116813!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f131!3m3!1m2!1s0x3be7ced0bdf059d3%3A0xe9ccb242095cc1!2sDadara!5e0!3m2!1sen!2sin!4v1684992920202!5m2!1sen!2sin";

  return (
    <>
      <Helmet>
        <title>Contact Us | {settings?.siteName || 'Groundscape Architects'}</title>
        <meta name="description" content="Get in touch with Groundscape Architects. Contact our principal design studio to schedule a site consultation or request quotes." />
      </Helmet>

      {/* Page Hero Header */}
      <div className="relative h-[45vh] flex items-center justify-center bg-dark overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-25" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1423662055905-ec3d12d8b2d9?auto=format&fit=crop&q=80&w=1200)' }} />
        <div className="absolute inset-0 bg-gradient-to-t from-dark to-transparent" />
        <div className="relative z-10 text-center px-4">
          <p className="font-accent text-secondary-300 italic text-lg md:text-xl mb-2">Connect With Us</p>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold text-white uppercase tracking-tight">Contact</h1>
          <div className="w-16 h-0.5 bg-secondary-500 mx-auto mt-4" />
        </div>
      </div>

      {/* Contact Content Section */}
      <section className="py-20 md:py-28 bg-white dark:bg-dark">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Column: Contact Cards */}
            <div className="lg:col-span-5 space-y-6">
              <span className="font-accent text-lg text-secondary-500 italic">Inquiries</span>
              <h2 className="font-heading text-3xl text-primary-500 dark:text-white uppercase font-bold tracking-tight">Get In Touch</h2>
              <div className="divider-left" />
              <p className="text-gray-500 dark:text-gray-400 font-light text-sm leading-relaxed mb-8">
                Ready to review coordinates for your future project? Drop our studio an email, send us a WhatsApp message, or fill out the form.
              </p>

              {/* Detail Info list */}
              <div className="space-y-4 pt-4">
                
                {/* Address Card */}
                <div className="flex gap-4 p-5 bg-surface-light dark:bg-dark-100 border border-gray-150 dark:border-gray-800">
                  <div className="text-secondary-500 flex-shrink-0 mt-0.5">
                    <FaMapMarkerAlt className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-heading text-xs uppercase tracking-widest text-primary-500 dark:text-white font-bold mb-1">Our Studio</h4>
                    <p className="text-gray-500 dark:text-gray-450 font-light text-xs sm:text-sm leading-relaxed">{addressString}</p>
                  </div>
                </div>

                {/* Email Card */}
                {settings?.contactInfo?.email && (
                  <div className="flex gap-4 p-5 bg-surface-light dark:bg-dark-100 border border-gray-150 dark:border-gray-800">
                    <div className="text-secondary-500 flex-shrink-0 mt-0.5">
                      <FaEnvelope className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-heading text-xs uppercase tracking-widest text-primary-500 dark:text-white font-bold mb-1">Email Inquiry</h4>
                      <a href={`mailto:${settings.contactInfo.email}`} className="text-gray-500 dark:text-gray-450 hover:text-secondary-500 font-light text-xs sm:text-sm break-all">{settings.contactInfo.email}</a>
                    </div>
                  </div>
                )}

                {/* Phone Card */}
                {settings?.contactInfo?.phone && (
                  <div className="flex gap-4 p-5 bg-surface-light dark:bg-dark-100 border border-gray-150 dark:border-gray-800">
                    <div className="text-secondary-500 flex-shrink-0 mt-0.5">
                      <FaPhoneAlt className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-heading text-xs uppercase tracking-widest text-primary-500 dark:text-white font-bold mb-1">Call Us</h4>
                      <a href={`tel:${settings.contactInfo.phone}`} className="text-gray-500 dark:text-gray-450 hover:text-secondary-500 font-light text-xs sm:text-sm">{settings.contactInfo.phone}</a>
                    </div>
                  </div>
                )}

                {/* WhatsApp button */}
                {settings?.contactInfo?.whatsapp && (
                  <div className="flex gap-4 p-5 bg-surface-light dark:bg-dark-100 border border-gray-150 dark:border-gray-800">
                    <div className="text-secondary-500 flex-shrink-0 mt-0.5">
                      <FaWhatsapp className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-heading text-xs uppercase tracking-widest text-primary-500 dark:text-white font-bold mb-1">WhatsApp Chat</h4>
                      <a 
                        href={`https://wa.me/${settings.contactInfo.whatsapp.replace('+', '')}`} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="text-gray-500 dark:text-gray-450 hover:text-secondary-500 font-light text-xs sm:text-sm"
                      >
                        Message Us Directly
                      </a>
                    </div>
                  </div>
                )}

              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="lg:col-span-7 bg-surface-light dark:bg-dark-100 p-8 sm:p-10 border border-gray-150 dark:border-gray-800">
              <span className="text-[10px] uppercase tracking-widest text-secondary-500 font-bold block mb-2">Message Center</span>
              <h3 className="font-heading text-xl uppercase text-primary-500 dark:text-white font-bold mb-6">
                Send a Message
              </h3>

              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="relative">
                    <input
                      type="text"
                      name="name"
                      placeholder="Your Name *"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="input-field pl-10"
                    />
                    <FaUser className="absolute left-3.5 top-3.5 text-gray-400 text-xs" />
                  </div>

                  {/* Email */}
                  <div className="relative">
                    <input
                      type="email"
                      name="email"
                      placeholder="Your Email *"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="input-field pl-10"
                    />
                    <FaEnvelope className="absolute left-3.5 top-3.5 text-gray-400 text-xs" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Phone */}
                  <div className="relative">
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Phone Number"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="input-field pl-10"
                    />
                    <FaPhoneAlt className="absolute left-3.5 top-3.5 text-gray-400 text-xs" />
                  </div>

                  {/* Subject */}
                  <div className="relative">
                    <input
                      type="text"
                      name="subject"
                      placeholder="Subject of message"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="input-field pl-10"
                    />
                    <FaFileAlt className="absolute left-3.5 top-3.5 text-gray-400 text-xs" />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <textarea
                    name="message"
                    rows="6"
                    placeholder="Enter your message details here... *"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    className="input-field"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-primary flex items-center gap-2"
                  >
                    {submitting ? 'Sending...' : 'Send Message'} <FaPaperPlane className="text-[10px]" />
                  </button>
                </div>
              </form>
            </div>

          </div>
        </div>
      </section>

      {/* Google Map Embed Section */}
      <section className="h-[450px] w-full border-t border-gray-150 dark:border-gray-800 bg-gray-100 overflow-hidden relative grayscale dark:invert-[0.9] dark:hue-rotate-180">
        <iframe
          title="Studio Location Coordinates Map"
          src={settings?.contactInfo?.mapEmbed || defaultMapEmbed}
          className="w-full h-full border-none"
          allowFullScreen
          loading="lazy"
        />
      </section>
    </>
  );
};

export default Contact;
