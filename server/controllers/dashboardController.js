/**
 * Dashboard Controller — Admin analytics and stats
 */

import Project from '../models/Project.js';
import Blog from '../models/Blog.js';
import Service from '../models/Service.js';
import Team from '../models/Team.js';
import Testimonial from '../models/Testimonial.js';
import Contact from '../models/Contact.js';
import Newsletter from '../models/Newsletter.js';
import Career from '../models/Career.js';
import ActivityLog from '../models/ActivityLog.js';
import { catchAsync } from '../utils/catchAsync.js';
import { ApiResponse } from '../utils/ApiResponse.js';

// Get dashboard overview
export const getDashboardStats = catchAsync(async (req, res) => {
  const [
    totalProjects, totalBlogs, totalServices, totalTeam,
    totalTestimonials, totalMessages, unreadMessages,
    totalSubscribers, totalCareers,
  ] = await Promise.all([
    Project.countDocuments(),
    Blog.countDocuments(),
    Service.countDocuments(),
    Team.countDocuments(),
    Testimonial.countDocuments(),
    Contact.countDocuments(),
    Contact.countDocuments({ isRead: false }),
    Newsletter.countDocuments({ isActive: true }),
    Career.countDocuments({ isActive: true }),
  ]);

  // Recent activities
  const recentActivities = await ActivityLog.find()
    .populate('user', 'name email avatar')
    .sort({ createdAt: -1 })
    .limit(20);

  // Recent contacts
  const recentContacts = await Contact.find()
    .sort({ createdAt: -1 })
    .limit(5);

  // Monthly project counts (last 6 months)
  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

  const monthlyProjects = await Project.aggregate([
    { $match: { createdAt: { $gte: sixMonthsAgo } } },
    {
      $group: {
        _id: { $month: '$createdAt' },
        count: { $sum: 1 },
      },
    },
    { $sort: { _id: 1 } },
  ]);

  ApiResponse.success(res, 200, 'Dashboard stats fetched', {
    stats: {
      totalProjects,
      totalBlogs,
      totalServices,
      totalTeam,
      totalTestimonials,
      totalMessages,
      unreadMessages,
      totalSubscribers,
      totalCareers,
    },
    recentActivities,
    recentContacts,
    monthlyProjects,
  });
});

// Get activity logs
export const getActivityLogs = catchAsync(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const skip = (page - 1) * limit;

  const [logs, total] = await Promise.all([
    ActivityLog.find()
      .populate('user', 'name email avatar')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    ActivityLog.countDocuments(),
  ]);

  ApiResponse.paginated(res, 'Activity logs fetched', logs, { page, limit, total });
});
