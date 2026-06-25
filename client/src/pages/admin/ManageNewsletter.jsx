/**
 * Manage Newsletter — Newsletter Subscribers CMS Admin Page
 */

import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { 
  HiOutlineNewspaper, HiOutlineTrash, HiOutlineSearch, HiOutlineUserGroup 
} from 'react-icons/hi';
import api from '../../services/api';
import Loader from '../../components/common/Loader';

const ManageNewsletter = () => {
  const [subscribers, setSubscribers] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Search state
  const [search, setSearch] = useState('');

  const fetchSubscribers = async () => {
    try {
      const { data } = await api.get('/newsletter?limit=300');
      setSubscribers(data.data || []);
    } catch (err) {
      console.error('Error fetching subscribers list:', err);
      toast.error('Could not load newsletter subscribers.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubscribers();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this subscriber permanently?')) return;
    try {
      await api.delete(`/newsletter/${id}`);
      toast.success('Subscriber deleted successfully.');
      setSubscribers(prev => prev.filter(item => item._id !== id));
    } catch (err) {
      console.error(err);
      toast.error('Failed to delete subscriber.');
    }
  };

  if (loading) return <Loader />;

  // Filter list based on search term
  const filteredSubscribers = subscribers.filter((sub) => 
    sub.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      
      {/* Header Controls */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 bg-white dark:bg-dark-100 p-4 border border-gray-150 dark:border-gray-800 rounded-sm">
        <div className="flex items-center gap-2">
          <HiOutlineNewspaper className="w-5 h-5 text-secondary-500" />
          <span className="text-sm font-semibold uppercase tracking-wider text-primary-500 dark:text-white">Newsletter CMS ({subscribers.length})</span>
        </div>
        
        <div className="relative w-full sm:w-64">
          <input
            type="text"
            placeholder="Search email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs bg-gray-50 dark:bg-dark border border-gray-200 dark:border-gray-700 text-dark dark:text-white focus:outline-none focus:border-primary-500"
          />
          <HiOutlineSearch className="absolute left-3 top-2.5 text-gray-400 w-4 h-4" />
        </div>
      </div>

      {/* Main Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Metric summary */}
        <div className="lg:col-span-4 bg-white dark:bg-dark-100 border border-gray-150 dark:border-gray-800 p-6 flex flex-col items-center justify-center text-center shadow-sm">
          <HiOutlineUserGroup className="w-12 h-12 text-secondary-500 mb-3" />
          <h3 className="font-heading text-lg font-bold text-primary-500 dark:text-white uppercase">Subscription Metrics</h3>
          <p className="text-3xl font-heading font-extrabold text-primary-500 dark:text-white mt-4">{subscribers.length}</p>
          <p className="text-gray-400 text-xs font-light mt-1">Total Active Email Subscribers</p>
        </div>

        {/* Table list */}
        <div className="lg:col-span-8 bg-white dark:bg-dark-100 border border-gray-150 dark:border-gray-800 overflow-x-auto rounded-sm">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-surface-light dark:bg-dark border-b border-gray-150 dark:border-gray-800 text-[10px] uppercase tracking-wider text-gray-500 font-bold">
                <th className="p-4">Email Address</th>
                <th className="p-4">Subscription Date</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredSubscribers.map((item) => (
                <tr key={item._id} className="border-b border-gray-100 dark:border-gray-855 hover:bg-gray-50/50 dark:hover:bg-dark/20 text-gray-700 dark:text-gray-300">
                  <td className="p-4 font-mono font-bold text-primary-500 dark:text-white lowercase">{item.email}</td>
                  <td className="p-4">{new Date(item.subscribedAt).toLocaleString()}</td>
                  <td className="p-4">
                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase border ${
                      item.isActive
                        ? 'text-green-500 bg-green-500/10 border-green-500/20'
                        : 'text-gray-400 bg-gray-500/10 border-gray-500/10'
                    }`}>
                      {item.isActive ? 'Active' : 'Unsubscribed'}
                    </span>
                  </td>
                  <td className="p-4 text-center">
                    <button
                      onClick={() => handleDelete(item._id)}
                      className="p-1.5 bg-red-500/5 text-red-500 border border-red-500/20 hover:bg-red-50 hover:text-red-655 transition-colors"
                    >
                      <HiOutlineTrash className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredSubscribers.length === 0 && (
                <tr>
                  <td colSpan="4" className="p-8 text-center text-gray-500">No active subscribers found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </div>

    </div>
  );
};

export default ManageNewsletter;
