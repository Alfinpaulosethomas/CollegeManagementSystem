const User = require('./User');
const Student = require('./Student');
const Course = require('./Course');
const Mark = require('./Mark');
const Fee = require('./Fee');

Student.hasMany(Mark, { foreignKey: 'studentId' });
Mark.belongsTo(Student, { foreignKey: 'studentId' });

Course.hasMany(Mark, { foreignKey: 'courseId' });
Mark.belongsTo(Course, { foreignKey: 'courseId' });

Student.hasOne(Fee, { foreignKey: 'studentId' });
Fee.belongsTo(Student, { foreignKey: 'studentId' });

module.exports = {
  User,
  Student,
  Course,
  Mark,
  Fee
};
