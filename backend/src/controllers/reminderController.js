import { validationResult } from 'express-validator';
import { Reminder } from '../models/index.js';
import asyncHandler from '../utils/asyncHandler.js';
import ApiError from '../utils/ApiError.js';

export const getReminders = asyncHandler(async (req, res) => {
  const reminders = await Reminder.findAll({
    where: { userId: req.user.id },
    order: [['dueDate', 'ASC']]
  });

  res.json({ reminders });
});

export const createReminder = asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    throw new ApiError(400, errors.array()[0].msg);
  }

  const { title, notes, dueDate } = req.body;
  const reminder = await Reminder.create({
    title,
    notes,
    dueDate,
    userId: req.user.id
  });

  res.status(201).json({ reminder });
});

export const updateReminder = asyncHandler(async (req, res) => {
  const reminder = await Reminder.findOne({
    where: {
      id: req.params.id,
      userId: req.user.id
    }
  });

  if (!reminder) {
    throw new ApiError(404, 'Reminder not found');
  }

  const { title, notes, dueDate, completed } = req.body;

  if (title !== undefined) reminder.title = title;
  if (notes !== undefined) reminder.notes = notes;
  if (dueDate !== undefined) reminder.dueDate = dueDate;
  if (completed !== undefined) reminder.completed = completed;

  await reminder.save();

  res.json({ reminder });
});

export const deleteReminder = asyncHandler(async (req, res) => {
  const reminder = await Reminder.findOne({
    where: {
      id: req.params.id,
      userId: req.user.id
    }
  });

  if (!reminder) {
    throw new ApiError(404, 'Reminder not found');
  }

  await reminder.destroy();

  res.status(204).send();
});
