const { Student, Fee } = require('../models');

async function getFeesByRollNo(req, res, next) {
  try {
    const { rollNo } = req.query;
    if (!rollNo) {
      return res.status(400).json({ message: 'rollNo query parameter is required.' });
    }

    const student = await Student.findOne({ where: { rollNo } });
    if (!student) {
      return res.status(404).json({ message: 'Student not found.' });
    }

    const fee = await Fee.findOne({ where: { studentId: student.id } });
    if (!fee) {
      return res.status(404).json({ message: 'Fee details not found for this student.' });
    }

    return res.json({
      rollNo: student.rollNo,
      fullName: student.fullName,
      totalFee: fee.totalFee,
      paidFee: fee.paidFee,
      balanceFee: fee.balanceFee
    });
  } catch (error) {
    next(error);
  }
}

module.exports = { getFeesByRollNo };
