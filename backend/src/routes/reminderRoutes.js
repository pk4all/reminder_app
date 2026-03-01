import { Router } from 'express';
import { body } from 'express-validator';
import {
  createReminder,
  deleteReminder,
  getReminders,
  updateReminder
} from '../controllers/reminderController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

router.use(protect);

router.get('/', getReminders);

router.post(
  '/',
  [
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('dueDate').isISO8601().withMessage('Valid due date is required')
  ],
  createReminder
);

router.patch('/:id', updateReminder);
router.delete('/:id', deleteReminder);

export default router;
