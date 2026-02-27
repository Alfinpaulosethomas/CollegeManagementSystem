const express = require('express');
const { getFeesByRollNo } = require('../controllers/feeController');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

/**
 * @swagger
 * /api/v1/fees:
 *   get:
 *     summary: Get student fee details by roll number
 *     security:
 *       - bearerAuth: []
 */
router.get('/', authenticate, getFeesByRollNo);

module.exports = router;
