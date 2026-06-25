/**
 * Search Controller — Global search across all content
 */

import Project from '../models/Project.js';
import Blog from '../models/Blog.js';
import Service from '../models/Service.js';
import Team from '../models/Team.js';
import FAQ from '../models/FAQ.js';
import { catchAsync } from '../utils/catchAsync.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { ApiError } from '../utils/ApiError.js';

export const globalSearch = catchAsync(async (req, res) => {
  const { q } = req.query;
  if (!q || q.trim().length < 2) {
    throw ApiError.badRequest('Search query must be at least 2 characters');
  }

  const regex = new RegExp(q.trim(), 'i');
  const limit = parseInt(req.query.limit) || 5;

  const [projects, blogs, services, team, faqs] = await Promise.all([
    Project.find({
      $or: [{ title: regex }, { description: regex }, { location: regex }],
      publishStatus: 'published',
    }).select('title slug thumbnail category').populate('category', 'name').limit(limit),

    Blog.find({
      $or: [{ title: regex }, { content: regex }, { tags: regex }],
      status: 'published',
    }).select('title slug featuredImage category').populate('category', 'name').limit(limit),

    Service.find({
      $or: [{ title: regex }, { description: regex }],
      isActive: true,
    }).select('title slug icon image').limit(limit),

    Team.find({
      $or: [{ name: regex }, { designation: regex }],
      isActive: true,
    }).select('name slug designation photo').limit(limit),

    FAQ.find({
      $or: [{ question: regex }, { answer: regex }],
      isActive: true,
    }).select('question answer category').limit(limit),
  ]);

  ApiResponse.success(res, 200, 'Search results', {
    projects,
    blogs,
    services,
    team,
    faqs,
    total: projects.length + blogs.length + services.length + team.length + faqs.length,
  });
});
