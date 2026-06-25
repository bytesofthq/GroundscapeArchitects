/**
 * Manage Contacts — Message Inbox CMS Admin Page
 */

import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { HiOutlinePaperAirplane } from 'react-icons/hi2';
import { 
  HiOutlineMail, HiOutlineMailOpen, HiOutlineUser, HiOutlinePhone, 
  HiOutlineCalendar, HiOutlineTrash, HiOutlineDownload, 
  HiOutlineChevronRight, HiOutlineSearch
} from 'react-icons/hi';
import api from '../../services/api';
import Loader from '../../components/common/Loader';

const ManageContacts = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Active selected message details
  const [selectedMsg, setSelectedMsg] = useState(null);
  
  // Filters & search
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all'); // all, unread, replied

  const [replyText, setReplyText] = useState('');
  const [submittingReply, setSubmittingReply] = useState(false);

  const fetchMessages = async () => {
    try {
      const { data } = await api.get('/contact?limit=200&sort=-createdAt');
      setMessages(data.data || []);
      
      // Auto select first message if available
      if (data.data?.length > 0 && !selectedMsg) {
        setSelectedMsg(data.data[0]);
      }
    } catch (err) {
      console.error('Error fetching admin messages:', err);
      toast.error('Could not load inbox messages.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const handleSelectMessage = async (msg) => {
    setSelectedMsg(msg);
    setReplyText('');
    
    // Auto mark as read in DB if not read
    if (!msg.isRead) {
      try {
        const { data } = await api.put(`/contact/${msg._id}/read`);
        // Update local list status
        setMessages(prev => prev.map(m => m._id === msg._id ? { ...m, isRead: true } : m));
        setSelectedMsg(data.data);
      } catch (err) {
        console.error('Failed to mark message as read:', err);
      }
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this message permanently?')) return;
    try {
      await api.delete(`/contact/${id}`);
      toast.success('Message deleted.');
      setMessages(prev => prev.filter(m => m._id !== id));
      setSelectedMsg(prev => prev?._id === id ? null : prev);
    } catch (err) {
      console.error(err);
      toast.error('Failed to delete message.');
    }
  };

  const handleReplySubmit = async (e) => {
    e.preventDefault();
    if (!replyText.trim()) return;

    setSubmittingReply(true);
    try {
      const { data } = await api.put(`/contact/${selectedMsg._id}/reply`, { reply: replyText });
      toast.success('Reply email sent successfully.');
      
      // Update local state
      setMessages(prev => prev.map(m => m._id === selectedMsg._id ? data.data : m));
      setSelectedMsg(data.data);
      setReplyText('');
    } catch (err) {
      console.error(err);
      toast.error('Failed to send reply email.');
    } finally {
      setSubmittingReply(false);
    }
  };

  const handleExportCSV = () => {
    // Download standard file
    const token = localStorage.getItem('accessToken');
    const url = `${import.meta.env.VITE_API_URL || '/api'}/contact/export?token=${token}`;
    window.open(url, '_blank');
  };

  if (loading) return <Loader />;

  // Filter messages based on status selection and search term
  const filteredMessages = messages.filter((msg) => {
    const matchesSearch = 
      msg.name.toLowerCase().includes(search.toLowerCase()) || 
      (msg.subject && msg.subject.toLowerCase().includes(search.toLowerCase())) ||
      msg.email.toLowerCase().includes(search.toLowerCase());
      
    if (statusFilter === 'unread') return matchesSearch && !msg.isRead;
    if (statusFilter === 'replied') return matchesSearch && msg.isReplied;
    return matchesSearch;
  });

  return (
    <div className="space-y-6">
      
      {/* Top action bar */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 bg-white dark:bg-dark-100 p-4 border border-gray-150 dark:border-gray-800 rounded-sm">
        <div className="flex items-center gap-2">
          <HiOutlineMail className="w-5 h-5 text-secondary-500" />
          <span className="text-sm font-semibold uppercase tracking-wider text-primary-500 dark:text-white">Message Inbox Center</span>
        </div>
        <button
          onClick={handleExportCSV}
          className="btn-primary btn-sm flex items-center gap-1.5 self-start"
        >
          <HiOutlineDownload className="w-4 h-4" /> Export CSV logs
        </button>
      </div>

      {/* Main Inbox Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[60vh] bg-transparent">
        
        {/* Left Column: Inbox List */}
        <div className="lg:col-span-5 bg-white dark:bg-dark-100 border border-gray-150 dark:border-gray-800 flex flex-col justify-between max-h-[70vh]">
          {/* Search bar & filter buttons */}
          <div className="p-4 border-b border-gray-150 dark:border-gray-800 space-y-3">
            <div className="relative">
              <input
                type="text"
                placeholder="Search inbox..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-xs bg-gray-50 dark:bg-dark border border-gray-200 dark:border-gray-700 text-dark dark:text-white focus:outline-none focus:border-primary-500"
              />
              <HiOutlineSearch className="absolute left-3 top-2.5 text-gray-400 w-4 h-4" />
            </div>

            {/* Status Tabs */}
            <div className="flex gap-2">
              {['all', 'unread', 'replied'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setStatusFilter(tab)}
                  className={`flex-1 py-1.5 text-[9px] uppercase tracking-widest font-semibold border transition-all ${
                    statusFilter === tab
                      ? 'bg-primary-500 border-primary-500 text-white'
                      : 'bg-white dark:bg-dark border-gray-200 dark:border-gray-750 text-gray-500 hover:border-primary-500'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Messages list scroller */}
          <div className="flex-1 overflow-y-auto divide-y divide-gray-100 dark:divide-gray-850 scrollbar-hide">
            {filteredMessages.map((msg) => (
              <button
                key={msg._id}
                onClick={() => handleSelectMessage(msg)}
                className={`w-full text-left p-4 flex gap-3 transition-colors ${
                  selectedMsg?._id === msg._id
                    ? 'bg-primary-500/5 border-l-2 border-primary-500'
                    : 'hover:bg-gray-50 dark:hover:bg-dark/10'
                }`}
              >
                {/* Read indicator */}
                <div className="mt-1 flex-shrink-0">
                  {msg.isRead ? (
                    <HiOutlineMailOpen className="w-5 h-5 text-gray-400" />
                  ) : (
                    <HiOutlineMail className="w-5 h-5 text-green-500" />
                  )}
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex justify-between items-baseline">
                    <h4 className={`text-xs uppercase truncate ${!msg.isRead ? 'font-bold text-primary-500 dark:text-white' : 'font-semibold text-gray-700 dark:text-gray-300'}`}>
                      {msg.name}
                    </h4>
                    <span className="text-[9px] text-gray-400 font-light flex-shrink-0">
                      {new Date(msg.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-[11px] font-semibold text-gray-600 dark:text-gray-400 truncate">{msg.subject || 'No Subject'}</p>
                  <p className="text-[11px] text-gray-500 truncate font-light leading-relaxed">{msg.message}</p>
                </div>
              </button>
            ))}
            {filteredMessages.length === 0 && (
              <div className="p-8 text-center text-gray-400 text-xs">No messages in folder matching queries.</div>
            )}
          </div>
        </div>

        {/* Right Column: Message Detail panel */}
        <div className="lg:col-span-7 bg-white dark:bg-dark-100 border border-gray-150 dark:border-gray-800 p-6 sm:p-8 flex flex-col justify-between max-h-[70vh] overflow-y-auto">
          {selectedMsg ? (
            <div className="space-y-6 flex-1 flex flex-col justify-between">
              
              {/* Message Header */}
              <div className="space-y-4">
                <div className="flex justify-between items-start gap-4">
                  <div className="space-y-1">
                    <h3 className="font-heading text-base font-semibold uppercase text-primary-500 dark:text-white flex items-center gap-1.5">
                      <HiOutlineUser className="text-secondary-500" /> {selectedMsg.name}
                    </h3>
                    
                    {/* Contacts info row */}
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-gray-500 font-light pt-0.5">
                      <a href={`mailto:${selectedMsg.email}`} className="flex items-center gap-1 hover:underline text-primary-500 font-medium"><HiOutlineMail /> {selectedMsg.email}</a>
                      {selectedMsg.phone && <span className="flex items-center gap-1"><HiOutlinePhone /> {selectedMsg.phone}</span>}
                      <span className="flex items-center gap-1"><HiOutlineCalendar /> {new Date(selectedMsg.createdAt).toLocaleString()}</span>
                    </div>
                  </div>

                  {/* Delete button */}
                  <button 
                    onClick={() => handleDelete(selectedMsg._id)}
                    className="p-2 bg-red-500/5 text-red-500 border border-red-500/20 hover:bg-red-50 transition-colors"
                  >
                    <HiOutlineTrash className="w-4 h-4" />
                  </button>
                </div>

                <div className="pt-3 border-t border-gray-100 dark:border-gray-800">
                  <span className="text-[10px] uppercase font-bold text-secondary-500">Subject</span>
                  <p className="font-heading font-bold text-primary-500 dark:text-white text-sm uppercase mt-0.5">{selectedMsg.subject || 'Inquiry Request'}</p>
                </div>

                {/* Message Body Content */}
                <div className="bg-surface-light dark:bg-dark p-5 border border-gray-100 dark:border-gray-850 text-gray-600 dark:text-gray-350 text-xs sm:text-sm font-light leading-relaxed whitespace-pre-wrap">
                  {selectedMsg.message}
                </div>
              </div>

              {/* Reply Section */}
              <div className="pt-6 border-t border-gray-100 dark:border-gray-800 space-y-4">
                
                {/* Previous replies if sent */}
                {selectedMsg.isReplied && (
                  <div className="p-4 bg-green-500/5 border-l-2 border-green-500 text-xs text-gray-600 dark:text-gray-400 space-y-1.5">
                    <span className="font-bold text-green-600 dark:text-green-400 block uppercase text-[9px] tracking-wider">Previous reply email sent:</span>
                    <p className="italic font-light">"{selectedMsg.reply}"</p>
                    <span className="block text-[9px] font-mono text-gray-400">{new Date(selectedMsg.repliedAt).toLocaleString()}</span>
                  </div>
                )}

                {/* Reply Form */}
                <form onSubmit={handleReplySubmit} className="space-y-3">
                  <label className="input-label font-bold uppercase tracking-wider text-[10px]">Send email reply</label>
                  <textarea
                    rows="4"
                    placeholder="Type your response email details here..."
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    required
                    className="input-field text-xs sm:text-sm"
                  />
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      disabled={submittingReply || !replyText.trim()}
                      className="btn-primary btn-sm flex items-center gap-1.5"
                    >
                      {submittingReply ? 'Sending Email...' : 'Send Reply'} <HiOutlinePaperAirplane />
                    </button>
                  </div>
                </form>

              </div>

            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center text-gray-400 py-12">
              <HiOutlineMail className="w-12 h-12 text-gray-200 mb-3" />
              <p className="text-sm font-light">Select an email conversation on the left to read and reply.</p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
};

export default ManageContacts;
