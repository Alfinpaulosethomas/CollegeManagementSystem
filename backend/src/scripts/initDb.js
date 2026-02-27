const bcrypt = require('bcryptjs');
const sequelize = require('../config/db');
const { User, Student, Course, Mark, Fee } = require('../models');

async function init() {
  await sequelize.sync({ force: true });

  const adminHash = await bcrypt.hash('Admin@123', 10);
  await User.create({ email: 'admin@college.edu', passwordHash: adminHash, role: 'admin' });

  const students = await Student.bulkCreate([
    { rollNo: 'CSE001', fullName: 'aaron', email: 'aaron@student.edu', department: 'CSE' },
    { rollNo: 'ECE002', fullName: 'alfin', email: 'alfin@student.edu', department: 'ECE' },
    { rollNo: 'CSE003', fullName: 'adhil', email: 'adhil@student.edu', department: 'CSE' },
    { rollNo: 'ME004', fullName: 'sohan', email: 'sohan@student.edu', department: 'ME' }
  ]);

  const courses = await Course.bulkCreate([
    { code: 'CS101', title: 'Data Structures', department: 'CSE', credits: 4 },
    { code: 'MA101', title: 'Engineering Mathematics', department: 'COMMON', credits: 4 },
    { code: 'EC201', title: 'Digital Electronics', department: 'ECE', credits: 3 },
    { code: 'CS202', title: 'Database Management Systems', department: 'CSE', credits: 4 },
    { code: 'ME101', title: 'Engineering Mechanics', department: 'ME', credits: 3 }
  ]);

  await Mark.bulkCreate([
    { studentId: students[0].id, courseId: courses[0].id, internalMarks: 25, externalMarks: 60 },
    { studentId: students[0].id, courseId: courses[1].id, internalMarks: 22, externalMarks: 58 },
    { studentId: students[1].id, courseId: courses[2].id, internalMarks: 24, externalMarks: 61 },
    { studentId: students[1].id, courseId: courses[1].id, internalMarks: 21, externalMarks: 55 },
    { studentId: students[2].id, courseId: courses[0].id, internalMarks: 26, externalMarks: 64 },
    { studentId: students[2].id, courseId: courses[3].id, internalMarks: 27, externalMarks: 62 },
    { studentId: students[3].id, courseId: courses[4].id, internalMarks: 23, externalMarks: 57 }
  ]);

  await Fee.bulkCreate([
    { studentId: students[0].id, totalFee: 120000, paidFee: 80000 },
    { studentId: students[1].id, totalFee: 115000, paidFee: 115000 },
    { studentId: students[2].id, totalFee: 130000, paidFee: 90000 },
    { studentId: students[3].id, totalFee: 110000, paidFee: 60000 }
  ]);

  console.log('Database initialized with sample data.');
  process.exit(0);
}

init().catch((err) => {
  console.error(err);
  process.exit(1);
});
