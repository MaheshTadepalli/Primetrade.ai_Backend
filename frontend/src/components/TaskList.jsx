import { CheckCircle2, Circle, Pencil, Trash2 } from 'lucide-react';

export default function TaskList({ tasks, onDelete, onEdit }) {
  if (!tasks.length) {
    return <p className="empty">No tasks yet. Create your first task to test the protected API.</p>;
  }

  return (
    <section className="task-grid">
      {tasks.map((task) => (
        <article className="task-card" key={task.id || task._id}>
          <div>
            <span className={task.completed ? 'status done' : 'status'}>
              {task.completed ? <CheckCircle2 size={16} /> : <Circle size={16} />}
              {task.completed ? 'Completed' : 'Open'}
            </span>
            <h3>{task.title}</h3>
            <p>{task.description}</p>
          </div>
          <div className="actions">
            <button title="Edit task" onClick={() => onEdit(task)}>
              <Pencil size={16} />
            </button>
            <button className="danger" title="Delete task" onClick={() => onDelete(task.id || task._id)}>
              <Trash2 size={16} />
            </button>
          </div>
        </article>
      ))}
    </section>
  );
}
