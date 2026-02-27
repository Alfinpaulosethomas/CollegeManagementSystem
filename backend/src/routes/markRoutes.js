const express = require('express');
const { searchMarks } = require('../controllers/markController');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

/**
 * @swagger
 * /api/v1/marks:
 *   get:
 *     summary: Search student marks by roll number
 *     security:
 *       - bearerAuth: []
 */
router.get('/', authenticate, searchMarks);

module.exports = router;
