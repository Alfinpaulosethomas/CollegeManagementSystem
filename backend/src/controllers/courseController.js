const { Course } = require('../models');

async function listCourses(req, res, next) {
  try {
    const courses = await Course.findAll({ order: [['code', 'ASC']] });
    res.json(courses);
  } catch (error) {
    next(error);
  }
}

module.exports = { listCourses };
