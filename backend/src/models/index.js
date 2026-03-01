import User from './User.js';
import Reminder from './Reminder.js';

User.hasMany(Reminder, {
  foreignKey: 'userId',
  as: 'reminders',
  onDelete: 'CASCADE'
});

Reminder.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user'
});

export { User, Reminder };
