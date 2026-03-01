import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../api/axiosClient.js';

const initialState = {
  items: [],
  loading: false,
  error: null
};

export const fetchReminders = createAsyncThunk('reminders/fetch', async (_, thunkAPI) => {
  try {
    const { data } = await api.get('/reminders');
    return data.reminders;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || 'Could not fetch reminders');
  }
});

export const addReminder = createAsyncThunk('reminders/add', async (payload, thunkAPI) => {
  try {
    const { data } = await api.post('/reminders', payload);
    return data.reminder;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || 'Could not create reminder');
  }
});

export const toggleReminder = createAsyncThunk('reminders/toggle', async (reminder, thunkAPI) => {
  try {
    const { data } = await api.patch(`/reminders/${reminder.id}`, {
      completed: !reminder.completed
    });
    return data.reminder;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || 'Could not update reminder');
  }
});

export const removeReminder = createAsyncThunk('reminders/remove', async (id, thunkAPI) => {
  try {
    await api.delete(`/reminders/${id}`);
    return id;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || 'Could not delete reminder');
  }
});

const reminderSlice = createSlice({
  name: 'reminders',
  initialState,
  reducers: {
    clearReminderError(state) {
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
      .addCase(addReminder.rejected, (state, action) => {
        state.error = action.payload;
      })
      .addCase(toggleReminder.fulfilled, (state, action) => {
        const index = state.items.findIndex((item) => item.id === action.payload.id);
        if (index >= 0) state.items[index] = action.payload;
      })
      .addCase(toggleReminder.rejected, (state, action) => {
        state.error = action.payload;
      })
      .addCase(removeReminder.fulfilled, (state, action) => {
        state.items = state.items.filter((item) => item.id !== action.payload);
      })
      .addCase(removeReminder.rejected, (state, action) => {
        state.error = action.payload;
      });
  }
});

export const { clearReminderError } = reminderSlice.actions;
export default reminderSlice.reducer;
