import { verifyToken } from '../utils/jwt.js';
import { User } from '../models/index.js';

export const authenticate = async (req, _res, next) => {
  try {
    const header = req.headers.authorization;
    if (!header?.startsWith('Bearer ')) {
      const err = new Error('Unauthorized');
      err.status = 401;
      throw err;
    }

    const token = header.split(' ')[1];
    const decoded = verifyToken(token);
    const user = await User.findByPk(decoded.userId);

    if (!user) {
      const err = new Error('Unauthorized');
      err.status = 401;
      throw err;
    }

    req.user = user;
    next();
  } catch (error) {
    if (!error.status) {
      error.status = 401;
      error.message = 'Invalid or expired token';
    }
    next(error);
  }
};
