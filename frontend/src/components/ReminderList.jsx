export default function ReminderList({ reminders, onToggle, onDelete }) {
  if (!reminders.length) {
    return <p className="card">No reminders yet. Add your first one!</p>;
  }

  return (
    <section className="reminder-list">
      {reminders.map((reminder) => (
        <article key={reminder.id} className="card reminder-item">
          <div>
            <h3 className={reminder.completed ? 'completed' : ''}>{reminder.title}</h3>
            <p>{reminder.notes || 'No notes'}</p>
            <small>Due: {new Date(reminder.dueDate).toLocaleString()}</small>
          </div>
          <div className="actions">
            <button onClick={() => onToggle(reminder)}>
              {reminder.completed ? 'Mark Incomplete' : 'Mark Done'}
            </button>
            <button className="danger" onClick={() => onDelete(reminder.id)}>
              Delete
            </button>
          </div>
        </article>
      ))}
    </section>
  );
}
