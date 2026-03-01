import { Router } from 'express';
import { body } from 'express-validator';
import { createReminder, deleteReminder, listReminders, updateReminder } from '../controllers/reminderController.js';
import { authenticate } from '../middleware/authMiddleware.js';
import { validateRequest } from '../middleware/validateMiddleware.js';

const router = Router();

router.use(authenticate);

router.get('/', listReminders);

router.post(
  '/',
  [
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('dueDate').isISO8601().withMessage('Due date must be a valid date')
  ],
  validateRequest,
  createReminder
);

router.put(
  '/:id',
  [
    body('title').optional().trim().notEmpty().withMessage('Title cannot be empty'),
    body('dueDate').optional().isISO8601().withMessage('Due date must be a valid date'),
    body('completed').optional().isBoolean().withMessage('Completed must be boolean')
  ],
  validateRequest,
  updateReminder
);

router.delete('/:id', deleteReminder);

export default router;
