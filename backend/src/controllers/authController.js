const authService = require('../services/authService');

async function register(req, res, next) {
  try {
    const { email, password, confirmPassword, role } = req.body;
    if (!email || !password || !confirmPassword) {
      return res.status(400).json({ message: 'Email, password, and confirm password are required.' });
    }
    if (password !== confirmPassword) {
      return res.status(400).json({ message: 'Password and confirm password must match.' });
    }

    const user = await authService.register(email, password, role || 'student');
    return res.status(201).json({ message: 'Registration successful.', user });
  } catch (error) {
    return next(error);
  }
}

async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const payload = await authService.login(email, password);
    return res.status(200).json(payload);
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  register,
  login
};
