const express = require('express');
const router = express.Router();
const {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} = require('../controllers/adminCategoryController');
const { protectAdmin } = require('../middleware/adminAuth');
const { validate, categorySchema } = require('../middleware/validate');

router.use(protectAdmin);

router.route('/').get(getCategories).post(validate(categorySchema), createCategory);
router.route('/:id').put(validate(categorySchema), updateCategory).delete(deleteCategory);

module.exports = router;
