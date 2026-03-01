import { User } from '../models/index.js';
import { createToken } from '../utils/jwt.js';

const toAuthResponse = (user) => ({
  user: {
    id: user.id,
    name: user.name,
    email: user.email
  },
  token: createToken({ userId: user.id })
});

export const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    const existing = await User.findOne({ where: { email } });
    if (existing) {
      const error = new Error('Email already in use');
      error.status = 409;
      throw error;
    }

    const user = await User.create({ name, email, passwordHash: password });

    res.status(201).json({ success: true, ...toAuthResponse(user) });
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });

    if (!user || !(await user.validatePassword(password))) {
      const error = new Error('Invalid credentials');
      error.status = 401;
      throw error;
    }

    res.json({ success: true, ...toAuthResponse(user) });
  } catch (error) {
    next(error);
  }
};

export const me = async (req, res) => {
  res.json({
    success: true,
    user: {
      id: req.user.id,
      name: req.user.name,
      email: req.user.email
    }
  });
};
