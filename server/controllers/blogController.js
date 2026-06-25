import Blog from '../models/Blog.js';
import { getAll, getOne, getBySlug, createOne, updateOne, deleteOne } from './crudController.js';
import { catchAsync } from '../utils/catchAsync.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { calculateReadingTime } from '../utils/helpers.js';

export const getAllBlogs = getAll(Blog, ['title', 'content', 'tags'], 'category,author');
export const getBlog = getOne(Blog, 'category,author,relatedBlogs');
export const getBlogBySlug = getBySlug(Blog, 'category,author,relatedBlogs');
export const updateBlog = updateOne(Blog, 'title');
export const deleteBlog = deleteOne(Blog);

// Create blog with auto reading time
export const createBlog = catchAsync(async (req, res) => {
  if (req.body.content) {
    req.body.readingTime = calculateReadingTime(req.body.content);
  }
  if (req.user) {
    req.body.author = req.user._id;
  }
  
  const createFn = createOne(Blog, 'title');
  return createFn(req, res);
});

// Get featured blogs
export const getFeaturedBlogs = catchAsync(async (req, res) => {
  const blogs = await Blog.find({ isFeatured: true, status: 'published' })
    .populate('category author').sort({ publishedDate: -1 }).limit(parseInt(req.query.limit) || 3);
  ApiResponse.success(res, 200, 'Featured blogs fetched', blogs);
});
