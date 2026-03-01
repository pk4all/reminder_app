import { sequelize } from '../config/database.js';
import { User } from './User.js';
import { Reminder } from './Reminder.js';

User.hasMany(Reminder, { foreignKey: 'userId', as: 'reminders', onDelete: 'CASCADE' });
Reminder.belongsTo(User, { foreignKey: 'userId', as: 'user' });

export { sequelize, User, Reminder };
