import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import ReminderForm from '../components/ReminderForm.jsx';
import ReminderList from '../components/ReminderList.jsx';
import { logout } from '../app/authSlice.js';
import { addReminder, fetchReminders, removeReminder, toggleReminder } from '../app/reminderSlice.js';

export default function DashboardPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const { items, loading, error } = useSelector((state) => state.reminders);

  useEffect(() => {
    dispatch(fetchReminders());
  }, [dispatch]);

  return (
    <main className="dashboard">
      <header className="top-bar card">
        <div>
          <h1>Reminder Dashboard</h1>
          <p>Hello, {user?.name}</p>
        </div>
        <button
          onClick={() => {
            dispatch(logout());
            navigate('/login');
          }}
        >
          Logout
        </button>
      </header>
      <ReminderForm onSubmit={(payload) => dispatch(addReminder(payload))} />
      {loading && <p>Loading reminders...</p>}
      {error && <p className="error-text">{error}</p>}
      <ReminderList
        reminders={items}
        onToggle={(reminder) => dispatch(toggleReminder(reminder))}
        onDelete={(id) => dispatch(removeReminder(id))}
      />
    </main>
  );
}
