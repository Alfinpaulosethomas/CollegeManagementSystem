const express = require('express');
const authRoutes = require('./authRoutes');
const courseRoutes = require('./courseRoutes');
const markRoutes = require('./markRoutes');
const feeRoutes = require('./feeRoutes');

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/courses', courseRoutes);
router.use('/marks', markRoutes);
router.use('/fees', feeRoutes);

module.exports = router;
