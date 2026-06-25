import HomeSection from '../models/HomeSection.js';
import { getAll, getOne, updateOne } from './crudController.js';
import { catchAsync } from '../utils/catchAsync.js';
import { ApiResponse } from '../utils/ApiResponse.js';

export const getAllHomeSections = getAll(HomeSection, ['sectionKey', 'title']);
export const getHomeSection = getOne(HomeSection);
export const updateHomeSection = updateOne(HomeSection, 'sectionKey');

// Get all visible home sections (public)
export const getVisibleHomeSections = catchAsync(async (req, res) => {
  const sections = await HomeSection.find({ isVisible: true }).sort({ order: 1 });
  ApiResponse.success(res, 200, 'Home sections fetched', sections);
});

// Initialize default home sections
export const initializeHomeSections = catchAsync(async (req, res) => {
  const defaults = [
    { sectionKey: 'featured_projects', title: 'Featured Projects', subtitle: 'Our Best Work', order: 1 },
    { sectionKey: 'latest_projects', title: 'Latest Projects', subtitle: 'Recent Completions', order: 2 },
    { sectionKey: 'project_categories', title: 'Project Categories', subtitle: 'Explore by Type', order: 3 },
    { sectionKey: 'why_choose_us', title: 'Why Choose Us', subtitle: 'Our Advantages', order: 4 },
    { sectionKey: 'statistics', title: 'Our Numbers', subtitle: 'Achievements', order: 5 },
    { sectionKey: 'services', title: 'Our Services', subtitle: 'What We Offer', order: 6 },
    { sectionKey: 'working_process', title: 'Our Process', subtitle: 'How We Work', order: 7 },
    { sectionKey: 'team', title: 'Our Team', subtitle: 'Meet the Experts', order: 8 },
    { sectionKey: 'testimonials', title: 'Testimonials', subtitle: 'Client Reviews', order: 9 },
    { sectionKey: 'awards', title: 'Awards', subtitle: 'Recognition', order: 10 },
    { sectionKey: 'latest_blogs', title: 'Latest Insights', subtitle: 'From Our Blog', order: 11 },
    { sectionKey: 'instagram_gallery', title: 'Gallery', subtitle: 'Follow Our Journey', order: 12 },
    { sectionKey: 'client_logos', title: 'Our Clients', subtitle: 'Trusted By', order: 13 },
    { sectionKey: 'cta', title: 'Ready to Start?', subtitle: 'Get in Touch', order: 14 },
  ];

  for (const section of defaults) {
    await HomeSection.findOneAndUpdate(
      { sectionKey: section.sectionKey },
      { $setOnInsert: section },
      { upsert: true, new: true }
    );
  }

  const sections = await HomeSection.find().sort({ order: 1 });
  ApiResponse.success(res, 200, 'Home sections initialized', sections);
});
