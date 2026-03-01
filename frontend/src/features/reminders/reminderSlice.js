import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../../services/api.js';

export const fetchReminders = createAsyncThunk('reminders/fetch', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/reminders');
    return data.reminders;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to load reminders');
  }
});

export const addReminder = createAsyncThunk('reminders/add', async (payload, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/reminders', payload);
    return data.reminder;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to add reminder');
  }
});

export const toggleReminder = createAsyncThunk('reminders/toggle', async (reminder, { rejectWithValue }) => {
  try {
    const { data } = await api.put(`/reminders/${reminder.id}`, { completed: !reminder.completed });
    return data.reminder;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to update reminder');
  }
});

export const deleteReminder = createAsyncThunk('reminders/delete', async (id, { rejectWithValue }) => {
  try {
    await api.delete(`/reminders/${id}`);
    return id;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to delete reminder');
  }
});

const reminderSlice = createSlice({
  name: 'reminders',
  initialState: {
    items: [],
    loading: false,
    error: null
  },
  reducers: {
    clearReminderError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchReminders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchReminders.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchReminders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(addReminder.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(toggleReminder.fulfilled, (state, action) => {
        const idx = state.items.findIndex((item) => item.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
      })
      .addCase(deleteReminder.fulfilled, (state, action) => {
        state.items = state.items.filter((item) => item.id !== action.payload);
      })
      .addMatcher(
        (action) => action.type.startsWith('reminders/') && action.type.endsWith('/rejected'),
        (state, action) => {
          state.error = action.payload;
        }
      );
  }
});

export const { clearReminderError } = reminderSlice.actions;
export default reminderSlice.reducer;
