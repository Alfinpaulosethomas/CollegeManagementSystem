const { Student, Mark, Course } = require('../models');

async function searchMarks(req, res, next) {
  try {
    const { rollNo } = req.query;
    if (!rollNo) {
      return res.status(400).json({ message: 'rollNo query parameter is required.' });
    }

    const student = await Student.findOne({ where: { rollNo } });
    if (!student) {
      return res.status(404).json({ message: 'Student not found.' });
    }

    const marks = await Mark.findAll({
      where: { studentId: student.id },
      include: [{ model: Course, attributes: ['code', 'title'] }]
    });

    return res.json({
      student: {
        rollNo: student.rollNo,
        fullName: student.fullName,
        department: student.department
      },
      marks: marks.map((m) => ({
        courseCode: m.Course.code,
        courseTitle: m.Course.title,
        internalMarks: m.internalMarks,
        externalMarks: m.externalMarks,
        totalMarks: m.totalMarks
      }))
    });
  } catch (error) {
    next(error);
  }
}

module.exports = { searchMarks };
