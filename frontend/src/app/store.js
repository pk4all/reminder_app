import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice.js';
import remindersReducer from '../features/reminders/reminderSlice.js';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    reminders: remindersReducer
  }
});
