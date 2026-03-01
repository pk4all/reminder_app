import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addReminder, deleteReminder, fetchReminders, toggleReminder } from '../features/reminders/reminderSlice.js';

export default function DashboardPage() {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.reminders);
  const [form, setForm] = useState({ title: '', dueDate: '', description: '' });
  const [validationError, setValidationError] = useState('');

  useEffect(() => {
    dispatch(fetchReminders());
  }, [dispatch]);

  const handleCreate = (e) => {
    e.preventDefault();
    setValidationError('');

    if (!form.title.trim()) {
      setValidationError('Title is required.');
      return;
    }

    if (!form.dueDate) {
      setValidationError('Please select a due date.');
      return;
    }

    dispatch(
      addReminder({
        title: form.title,
        dueDate: new Date(form.dueDate).toISOString(),
        description: form.description
      })
    );
    setForm({ title: '', dueDate: '', description: '' });
  };

  return (
    <main className="container">
      <section className="card">
        <h2>New reminder</h2>
        <form onSubmit={handleCreate} className="stack">
          <input
            type="text"
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
          />
          <input
            type="datetime-local"
            value={form.dueDate}
            onChange={(e) => setForm((prev) => ({ ...prev, dueDate: e.target.value }))}
          />
          <textarea
            rows="3"
            placeholder="Description (optional)"
            value={form.description}
            onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
          />
          {(validationError || error) && <p className="error-msg">{validationError || error}</p>}
          <button className="btn">Add Reminder</button>
        </form>
      </section>

      <section className="card">
        <h2>Your reminders</h2>
        {loading && <p>Loading reminders...</p>}
        {!loading && items.length === 0 && <p>No reminders yet.</p>}

        <ul className="reminder-list">
          {items.map((item) => (
            <li key={item.id} className={`reminder-item ${item.completed ? 'completed' : ''}`}>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <small>{new Date(item.dueDate).toLocaleString()}</small>
              </div>
              <div className="actions">
                <button className="btn btn-outline" onClick={() => dispatch(toggleReminder(item))}>
                  {item.completed ? 'Mark Pending' : 'Mark Done'}
                </button>
                <button className="btn btn-danger" onClick={() => dispatch(deleteReminder(item.id))}>
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
