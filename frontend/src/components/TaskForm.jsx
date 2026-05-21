import { Save } from 'lucide-react';
import { useEffect, useState } from 'react';

const emptyTask = { title: '', description: '', completed: false };

export default function TaskForm({ editingTask, loading, onCancel, onSubmit }) {
  const [form, setForm] = useState(emptyTask);

  useEffect(() => {
    setForm(editingTask || emptyTask);
  }, [editingTask]);

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(form);
    setForm(emptyTask);
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h2>{editingTask ? 'Edit task' : 'Create task'}</h2>
      <input
        placeholder="Task title"
        value={form.title}
        onChange={(event) => setForm({ ...form, title: event.target.value })}
        required
      />
      <textarea
        placeholder="Description"
        value={form.description}
        onChange={(event) => setForm({ ...form, description: event.target.value })}
        required
      />
      <label className="checkbox">
        <input
          type="checkbox"
          checked={form.completed}
          onChange={(event) => setForm({ ...form, completed: event.target.checked })}
        />
        Completed
      </label>
      <div className="button-row">
        <button className="primary" disabled={loading}>
          <Save size={18} /> {loading ? 'Saving...' : 'Save task'}
        </button>
        {editingTask && (
          <button type="button" className="secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
