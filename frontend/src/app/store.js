import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice.js';
import reminderReducer from './reminderSlice.js';

const store = configureStore({
  reducer: {
    auth: authReducer,
    reminders: reminderReducer
  }
});

export default store;
