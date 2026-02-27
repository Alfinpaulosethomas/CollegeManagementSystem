const express = require('express');
const { listCourses } = require('../controllers/courseController');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

/**
 * @swagger
 * /api/v1/courses:
 *   get:
 *     summary: List all courses
 *     security:
 *       - bearerAuth: []
 */
router.get('/', authenticate, listCourses);

module.exports = router;
