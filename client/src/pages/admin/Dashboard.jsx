/**
 * Admin Dashboard — Overview with stats and activity
 */

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  HiOutlineOfficeBuilding, HiOutlineDocumentText, HiOutlineBriefcase,
  HiOutlineUserGroup, HiOutlineStar, HiOutlineMail, HiOutlineNewspaper,
  HiOutlineBriefcase as HiOutlineCareer,
} from 'react-icons/hi';
import api from '../../services/api';

const statCards = [
  { key: 'totalProjects', label: 'Projects', icon: HiOutlineOfficeBuilding, color: 'bg-blue-500' },
  { key: 'totalBlogs', label: 'Blog Posts', icon: HiOutlineDocumentText, color: 'bg-emerald-500' },
  { key: 'totalServices', label: 'Services', icon: HiOutlineBriefcase, color: 'bg-purple-500' },
  { key: 'totalTeam', label: 'Team Members', icon: HiOutlineUserGroup, color: 'bg-amber-500' },
  { key: 'totalTestimonials', label: 'Testimonials', icon: HiOutlineStar, color: 'bg-rose-500' },
  { key: 'totalMessages', label: 'Messages', icon: HiOutlineMail, color: 'bg-cyan-500' },
  { key: 'totalSubscribers', label: 'Subscribers', icon: HiOutlineNewspaper, color: 'bg-indigo-500' },
  { key: 'totalCareers', label: 'Open Jobs', icon: HiOutlineCareer, color: 'bg-orange-500' },
];

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const { data: res } = await api.get('/dashboard/stats');
        setData(res.data);
      } catch (err) {
        console.error('Dashboard fetch error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="skeleton h-28 rounded-lg" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div>
        <h2 className="text-2xl font-heading font-bold text-gray-800 dark:text-white">Welcome back!</h2>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
          Here's what's happening with your website today.
        </p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card, index) => {
          const Icon = card.icon;
          const value = data?.stats?.[card.key] || 0;
          return (
            <motion.div
              key={card.key}
              className="bg-white dark:bg-dark-100 border border-gray-100 dark:border-gray-800 
              rounded-lg p-5 hover:shadow-md transition-shadow"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">{card.label}</p>
                  <p className="text-3xl font-heading font-bold text-gray-800 dark:text-white mt-1">{value}</p>
                </div>
                <div className={`w-12 h-12 ${card.color} rounded-lg flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Recent Activity & Messages */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white dark:bg-dark-100 border border-gray-100 dark:border-gray-800 rounded-lg p-6">
          <h3 className="font-heading text-lg font-semibold text-gray-800 dark:text-white mb-4">Recent Activity</h3>
          <div className="space-y-3 max-h-80 overflow-y-auto">
            {data?.recentActivities?.length > 0 ? (
              data.recentActivities.slice(0, 10).map((activity, i) => (
                <div key={i} className="flex items-start gap-3 py-2 border-b border-gray-50 dark:border-gray-800 last:border-0">
                  <div className="w-8 h-8 rounded-full bg-primary-500/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-primary-500 text-xs font-bold">
                      {activity.user?.name?.charAt(0) || 'A'}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                      <span className="font-medium">{activity.user?.name || 'Admin'}</span>{' '}
                      <span className="text-gray-500">{activity.action}</span>{' '}
                      <span className="text-primary-500">{activity.resource}</span>
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {new Date(activity.createdAt).toLocaleString()}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-400">No recent activity</p>
            )}
          </div>
        </div>

        {/* Recent Contacts */}
        <div className="bg-white dark:bg-dark-100 border border-gray-100 dark:border-gray-800 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-heading text-lg font-semibold text-gray-800 dark:text-white">Recent Messages</h3>
            {data?.stats?.unreadMessages > 0 && (
              <span className="px-2 py-0.5 bg-red-500 text-white text-xs rounded-full">
                {data.stats.unreadMessages} new
              </span>
            )}
          </div>
          <div className="space-y-3 max-h-80 overflow-y-auto">
            {data?.recentContacts?.length > 0 ? (
              data.recentContacts.map((contact, i) => (
                <div key={i} className="py-2 border-b border-gray-50 dark:border-gray-800 last:border-0">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{contact.name}</p>
                    <span className={`w-2 h-2 rounded-full ${contact.isRead ? 'bg-gray-300' : 'bg-green-500'}`} />
                  </div>
                  <p className="text-xs text-gray-500 truncate">{contact.message}</p>
                  <p className="text-xs text-gray-400 mt-1">{contact.email}</p>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-400">No messages yet</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
