import { useState } from 'react';

export default function ReminderForm({ onSubmit }) {
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!title.trim()) {
      setError('Title is required');
      return;
    }

    if (!dueDate) {
      setError('Due date is required');
      return;
    }

    setError('');
    onSubmit({ title, notes, dueDate });
    setTitle('');
    setNotes('');
    setDueDate('');
  };

  return (
    <form className="card reminder-form" onSubmit={handleSubmit}>
      <h2>Add Reminder</h2>
      <label>
        Title
        <input value={title} onChange={(event) => setTitle(event.target.value)} />
      </label>
      <label>
        Notes
        <textarea value={notes} onChange={(event) => setNotes(event.target.value)} rows={3} />
      </label>
      <label>
        Due Date
        <input type="datetime-local" value={dueDate} onChange={(event) => setDueDate(event.target.value)} />
      </label>
      {error && <p className="error-text">{error}</p>}
      <button type="submit">Add</button>
    </form>
  );
}
