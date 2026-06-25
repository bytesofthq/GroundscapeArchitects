/**
 * Team Page — Lists all active team members with portrait photos, social links, and bio modals
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { useSelector } from 'react-redux';
import { 
  FaLinkedinIn, FaInstagram, FaTwitter, FaEnvelope, 
  FaGraduationCap, FaBriefcase, FaTimes, FaPhoneAlt
} from 'react-icons/fa';
import api from '../../services/api';
import Loader from '../../components/common/Loader';

const Team = () => {
  const settings = useSelector((state) => state.settings.data);
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Selected Member State for Details Modal/Drawer
  const [selectedMember, setSelectedMember] = useState(null);

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const { data } = await api.get('/team?isActive=true&sort=order');
        setTeam(data.data || []);
      } catch (err) {
        console.error('Error fetching team members:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchTeam();
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <>
      <Helmet>
        <title>Our Team | {settings?.siteName || 'Groundscape Architects'}</title>
        <meta name="description" content="Meet the principal architects, senior designers, planners, and construction specialists at Groundscape Architects." />
      </Helmet>

      {/* Page Hero Header */}
      <div className="relative h-[45vh] flex items-center justify-center bg-dark overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-25" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1606857521015-7f9fcf423740?auto=format&fit=crop&q=80&w=1200)' }} />
        <div className="absolute inset-0 bg-gradient-to-t from-dark to-transparent" />
        <div className="relative z-10 text-center px-4">
          <p className="font-accent text-secondary-300 italic text-lg md:text-xl mb-2">Architects & Planners</p>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold text-white uppercase tracking-tight">Our Team</h1>
          <div className="w-16 h-0.5 bg-secondary-500 mx-auto mt-4" />
        </div>
      </div>

      {/* Team Section */}
      <section className="py-20 md:py-28 bg-white dark:bg-dark">
        <div className="container-custom">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <span className="font-accent text-lg text-secondary-500 italic">Creative Minds</span>
            <h2 className="font-heading text-3xl md:text-4xl text-primary-500 dark:text-white uppercase font-bold mt-2">Meet the Visionaries</h2>
            <div className="divider mx-auto" />
            <p className="text-gray-500 dark:text-gray-400 font-light text-sm">
              Our studio combines engineering precision, aesthetic creativity, and sustainable practices. Guided by senior builders and interior designers.
            </p>
          </div>

          {/* Members Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, idx) => (
              <motion.div
                key={member._id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.05 }}
                className="group flex flex-col cursor-pointer"
                onClick={() => setSelectedMember(member)}
              >
                {/* Photo frame */}
                <div className="relative overflow-hidden aspect-[3/4] bg-gray-100 dark:bg-dark-100 shadow-sm mb-4">
                  {member.photo?.url ? (
                    <img 
                      src={member.photo.url} 
                      alt={member.name} 
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-103" 
                    />
                  ) : (
                    <div className="w-full h-full bg-primary-500/5 flex items-center justify-center font-heading text-primary-500/20 text-5xl font-extrabold uppercase">
                      {member.name.charAt(0)}
                    </div>
                  )}

                  {/* Details Overlay on hover */}
                  <div className="absolute inset-0 bg-dark/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 z-10">
                    <p className="text-white text-xs font-light leading-relaxed mb-4 line-clamp-3">
                      {member.bio || 'Principal professional driving architectural excellence at Groundscape.'}
                    </p>
                    <span className="text-[10px] text-secondary-300 font-semibold uppercase tracking-widest block">
                      Read Complete Bio &rarr;
                    </span>
                  </div>
                </div>

                {/* Info Text */}
                <div className="space-y-1">
                  <h3 className="font-heading text-lg font-bold text-primary-500 dark:text-white uppercase transition-colors group-hover:text-secondary-500">
                    {member.name}
                  </h3>
                  <p className="text-xs uppercase tracking-widest text-secondary-500 font-semibold">
                    {member.designation}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Drawer / Modal Side Panel for Member Bio Details */}
      <AnimatePresence>
        {selectedMember && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex justify-end"
            onClick={() => setSelectedMember(null)}
          >
            {/* Sliding Panel */}
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.4 }}
              className="w-full max-w-xl bg-white dark:bg-dark h-full shadow-2xl overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header Close */}
              <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center bg-surface-light dark:bg-dark-100">
                <span className="text-[10px] uppercase tracking-widest text-secondary-500 font-bold">Team Member Profile</span>
                <button 
                  onClick={() => setSelectedMember(null)}
                  className="p-2 hover:bg-gray-250 dark:hover:bg-dark-50 transition-colors"
                >
                  <FaTimes className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                </button>
              </div>

              {/* Profile Details */}
              <div className="p-8 space-y-8">
                {/* Photo & Identity */}
                <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start text-center sm:text-left">
                  <div className="w-32 h-40 bg-gray-100 dark:bg-dark-100 overflow-hidden shadow-sm flex-shrink-0">
                    {selectedMember.photo?.url ? (
                      <img src={selectedMember.photo.url} alt={selectedMember.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full bg-primary-500/5 flex items-center justify-center font-heading text-lg font-bold text-primary-500/30 uppercase">{selectedMember.name.charAt(0)}</div>
                    )}
                  </div>
                  
                  <div className="space-y-2 py-2">
                    <h3 className="font-heading text-2xl font-bold text-primary-500 dark:text-white uppercase leading-tight">
                      {selectedMember.name}
                    </h3>
                    <p className="text-xs uppercase tracking-widest text-secondary-500 font-bold">
                      {selectedMember.designation}
                    </p>

                    {/* Social links */}
                    <div className="flex gap-3 justify-center sm:justify-start pt-4 text-gray-500 dark:text-gray-400">
                      {selectedMember.social?.linkedin && (
                        <a href={selectedMember.social.linkedin} target="_blank" rel="noopener noreferrer" className="p-2 bg-gray-100 dark:bg-dark-100 hover:text-primary-500 dark:hover:text-white transition-colors">
                          <FaLinkedinIn className="w-4 h-4" />
                        </a>
                      )}
                      {selectedMember.social?.instagram && (
                        <a href={selectedMember.social.instagram} target="_blank" rel="noopener noreferrer" className="p-2 bg-gray-100 dark:bg-dark-100 hover:text-primary-500 dark:hover:text-white transition-colors">
                          <FaInstagram className="w-4 h-4" />
                        </a>
                      )}
                      {selectedMember.social?.twitter && (
                        <a href={selectedMember.social.twitter} target="_blank" rel="noopener noreferrer" className="p-2 bg-gray-100 dark:bg-dark-100 hover:text-primary-500 dark:hover:text-white transition-colors">
                          <FaTwitter className="w-4 h-4" />
                        </a>
                      )}
                      {selectedMember.email && (
                        <a href={`mailto:${selectedMember.email}`} className="p-2 bg-gray-100 dark:bg-dark-100 hover:text-primary-500 dark:hover:text-white transition-colors">
                          <FaEnvelope className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {/* About Bio Narrative */}
                <div className="space-y-3 pt-6 border-t border-gray-100 dark:border-gray-800">
                  <h4 className="text-xs uppercase tracking-widest text-primary-500 dark:text-secondary-400 font-bold">Bio Narrative</h4>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed font-light text-sm whitespace-pre-line">
                    {selectedMember.bio || 'Information regarding this team member is currently being completed by the firm administration.'}
                  </p>
                </div>

                {/* Edu & Experience Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-gray-100 dark:border-gray-800">
                  {selectedMember.education && (
                    <div className="space-y-2">
                      <h4 className="text-xs uppercase tracking-widest text-primary-500 dark:text-secondary-400 font-bold flex items-center gap-1.5">
                        <FaGraduationCap className="text-secondary-500" /> Education
                      </h4>
                      <p className="text-gray-500 dark:text-gray-400 font-light text-xs leading-relaxed">
                        {selectedMember.education}
                      </p>
                    </div>
                  )}

                  {selectedMember.experience && (
                    <div className="space-y-2">
                      <h4 className="text-xs uppercase tracking-widest text-primary-500 dark:text-secondary-400 font-bold flex items-center gap-1.5">
                        <FaBriefcase className="text-secondary-500" /> Career History
                      </h4>
                      <p className="text-gray-500 dark:text-gray-400 font-light text-xs leading-relaxed">
                        {selectedMember.experience}
                      </p>
                    </div>
                  )}
                </div>

                {/* Contact Footer detail inside sliding drawer */}
                {(selectedMember.email || selectedMember.phone) && (
                  <div className="pt-6 border-t border-gray-100 dark:border-gray-800 space-y-1.5 text-xs text-gray-500 dark:text-gray-400">
                    {selectedMember.email && (
                      <div className="flex items-center gap-2">
                        <FaEnvelope className="text-secondary-500" />
                        <span>{selectedMember.email}</span>
                      </div>
                    )}
                    {selectedMember.phone && (
                      <div className="flex items-center gap-2">
                        <FaPhoneAlt className="text-secondary-500" />
                        <span>{selectedMember.phone}</span>
                      </div>
                    )}
                  </div>
                )}

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Team;
