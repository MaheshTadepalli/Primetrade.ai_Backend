import { LogOut, ShieldCheck } from 'lucide-react';
import { useEffect, useState } from 'react';
import Notice from '../components/Notice';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import { useAuth } from '../context/AuthContext';
import { useNotice } from '../hooks/useNotice';
import { getErrorMessage } from '../services/api';
import { createTask, deleteTask, fetchTasks, updateTask } from '../services/taskService';

export default function Dashboard() {
  const { logout, user } = useAuth();
  const { notice, setNotice } = useNotice();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const loadTasks = async () => {
    try {
      const { data } = await fetchTasks();
      setTasks(data.data.tasks);
    } catch (error) {
      setNotice(getErrorMessage(error));
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const saveTask = async (payload) => {
    setLoading(true);
    try {
      const { data } = editingTask ? await updateTask(editingTask.id, payload) : await createTask(payload);
      setNotice(data.message);
      setEditingTask(null);
      await loadTasks();
    } catch (error) {
      setNotice(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  const removeTask = async (id) => {
    try {
      const { data } = await deleteTask(id);
      setNotice(data.message);
      await loadTasks();
    } catch (error) {
      setNotice(getErrorMessage(error));
    }
  };

  return (
    <main className="dashboard">
      <header className="topbar">
        <div>
          <p className="eyebrow">Protected Dashboard</p>
          <h1>Task Manager</h1>
        </div>
        <div className="profile">
          <span>
            <ShieldCheck size={16} /> {user?.name} · {user?.role}
          </span>
          <button className="icon-button" title="Logout" onClick={logout}>
            <LogOut size={18} />
          </button>
        </div>
      </header>
      <Notice message={notice} />
      <TaskForm editingTask={editingTask} loading={loading} onCancel={() => setEditingTask(null)} onSubmit={saveTask} />
      <TaskList tasks={tasks} onDelete={removeTask} onEdit={setEditingTask} />
    </main>
  );
}
