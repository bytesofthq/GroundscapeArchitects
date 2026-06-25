/**
 * Generic CRUD Controller Factory
 * 
 * Creates reusable CRUD operations for any Mongoose model.
 * Reduces code duplication across controllers.
 */

import { ApiResponse } from '../utils/ApiResponse.js';
import { ApiError } from '../utils/ApiError.js';
import { catchAsync } from '../utils/catchAsync.js';
import { getPagination, buildSort, buildSearchFilter, generateSlug } from '../utils/helpers.js';
import ActivityLog from '../models/ActivityLog.js';

/**
 * Get all documents with pagination, search, sort, and filter
 */
export const getAll = (Model, searchFields = [], populateFields = '') => {
  return catchAsync(async (req, res) => {
    const { page, limit, skip } = getPagination(req.query);
    const sort = buildSort(req.query.sort);
    const searchFilter = buildSearchFilter(req.query.search, searchFields);

    // Build additional filters
    const filters = { ...searchFilter };
    if (req.query.status) filters.status = req.query.status;
    if (req.query.publishStatus) filters.publishStatus = req.query.publishStatus;
    if (req.query.category) filters.category = req.query.category;
    if (req.query.isActive !== undefined) filters.isActive = req.query.isActive === 'true';
    if (req.query.isFeatured !== undefined) filters.isFeatured = req.query.isFeatured === 'true';
    if (req.query.type) filters.type = req.query.type;

    let query = Model.find(filters).sort(sort).skip(skip).limit(limit);
    if (populateFields) {
      const fields = populateFields.split(',');
      fields.forEach(field => { query = query.populate(field.trim()); });
    }

    const [data, total] = await Promise.all([
      query.exec(),
      Model.countDocuments(filters),
    ]);

    ApiResponse.paginated(res, `${Model.modelName}s fetched successfully`, data, { page, limit, total });
  });
};

/**
 * Get single document by ID
 */
export const getOne = (Model, populateFields = '') => {
  return catchAsync(async (req, res) => {
    let query = Model.findById(req.params.id);
    if (populateFields) {
      const fields = populateFields.split(',');
      fields.forEach(field => { query = query.populate(field.trim()); });
    }

    const doc = await query.exec();
    if (!doc) throw ApiError.notFound(`${Model.modelName} not found`);

    ApiResponse.success(res, 200, `${Model.modelName} fetched`, doc);
  });
};

/**
 * Get document by slug
 */
export const getBySlug = (Model, populateFields = '') => {
  return catchAsync(async (req, res) => {
    let query = Model.findOne({ slug: req.params.slug });
    if (populateFields) {
      const fields = populateFields.split(',');
      fields.forEach(field => { query = query.populate(field.trim()); });
    }

    const doc = await query.exec();
    if (!doc) throw ApiError.notFound(`${Model.modelName} not found`);

    // Increment views if applicable
    if (doc.views !== undefined) {
      doc.views += 1;
      await doc.save({ validateBeforeSave: false });
    }

    ApiResponse.success(res, 200, `${Model.modelName} fetched`, doc);
  });
};

/**
 * Create new document
 */
export const createOne = (Model, slugField = 'title') => {
  return catchAsync(async (req, res) => {
    // Auto-generate slug if model has slug field and title/name is provided
    if (req.body[slugField] && Model.schema.path('slug')) {
      req.body.slug = generateSlug(req.body[slugField]);
      
      // Ensure slug uniqueness
      const existingSlug = await Model.findOne({ slug: req.body.slug });
      if (existingSlug) {
        req.body.slug = `${req.body.slug}-${Date.now()}`;
      }
    }

    const doc = await Model.create(req.body);

    // Log activity
    if (req.user) {
      await ActivityLog.create({
        user: req.user._id,
        action: 'create',
        resource: Model.modelName,
        resourceId: doc._id.toString(),
        description: `Created ${Model.modelName}: ${req.body[slugField] || doc._id}`,
      });
    }

    ApiResponse.created(res, `${Model.modelName} created successfully`, doc);
  });
};

/**
 * Update document by ID
 */
export const updateOne = (Model, slugField = 'title') => {
  return catchAsync(async (req, res) => {
    // Regenerate slug if title changed
    if (req.body[slugField] && Model.schema.path('slug')) {
      req.body.slug = generateSlug(req.body[slugField]);
      const existingSlug = await Model.findOne({ slug: req.body.slug, _id: { $ne: req.params.id } });
      if (existingSlug) {
        req.body.slug = `${req.body.slug}-${Date.now()}`;
      }
    }

    const doc = await Model.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!doc) throw ApiError.notFound(`${Model.modelName} not found`);

    // Log activity
    if (req.user) {
      await ActivityLog.create({
        user: req.user._id,
        action: 'update',
        resource: Model.modelName,
        resourceId: doc._id.toString(),
        description: `Updated ${Model.modelName}: ${doc[slugField] || doc._id}`,
      });
    }

    ApiResponse.success(res, 200, `${Model.modelName} updated successfully`, doc);
  });
};

/**
 * Delete document by ID
 */
export const deleteOne = (Model) => {
  return catchAsync(async (req, res) => {
    const doc = await Model.findByIdAndDelete(req.params.id);
    if (!doc) throw ApiError.notFound(`${Model.modelName} not found`);

    // Log activity
    if (req.user) {
      await ActivityLog.create({
        user: req.user._id,
        action: 'delete',
        resource: Model.modelName,
        resourceId: doc._id.toString(),
        description: `Deleted ${Model.modelName}`,
      });
    }

    ApiResponse.success(res, 200, `${Model.modelName} deleted successfully`);
  });
};

/**
 * Get or create singleton document (Settings, About, etc.)
 */
export const getSingleton = (Model) => {
  return catchAsync(async (req, res) => {
    let doc = await Model.findOne();
    if (!doc) {
      doc = await Model.create({});
    }
    ApiResponse.success(res, 200, `${Model.modelName} fetched`, doc);
  });
};

/**
 * Update singleton document
 */
export const updateSingleton = (Model) => {
  return catchAsync(async (req, res) => {
    let doc = await Model.findOne();
    if (!doc) {
      doc = await Model.create(req.body);
    } else {
      Object.assign(doc, req.body);
      await doc.save();
    }

    if (req.user) {
      await ActivityLog.create({
        user: req.user._id,
        action: 'update',
        resource: Model.modelName,
        description: `Updated ${Model.modelName}`,
      });
    }

    ApiResponse.success(res, 200, `${Model.modelName} updated successfully`, doc);
  });
};
