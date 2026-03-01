import { Reminder } from '../models/index.js';

export const listReminders = async (req, res, next) => {
  try {
    const reminders = await Reminder.findAll({
      where: { userId: req.user.id },
      order: [['dueDate', 'ASC']]
    });

    res.json({ success: true, reminders });
  } catch (error) {
    next(error);
  }
};

export const createReminder = async (req, res, next) => {
  try {
    const reminder = await Reminder.create({ ...req.body, userId: req.user.id });
    res.status(201).json({ success: true, reminder });
  } catch (error) {
    next(error);
  }
};

export const updateReminder = async (req, res, next) => {
  try {
    const reminder = await Reminder.findOne({ where: { id: req.params.id, userId: req.user.id } });
    if (!reminder) {
      const error = new Error('Reminder not found');
      error.status = 404;
      throw error;
    }

    await reminder.update(req.body);
    res.json({ success: true, reminder });
  } catch (error) {
    next(error);
  }
};

export const deleteReminder = async (req, res, next) => {
  try {
    const deleted = await Reminder.destroy({ where: { id: req.params.id, userId: req.user.id } });
    if (!deleted) {
      const error = new Error('Reminder not found');
      error.status = 404;
      throw error;
    }

    res.json({ success: true, message: 'Reminder deleted' });
  } catch (error) {
    next(error);
  }
};
