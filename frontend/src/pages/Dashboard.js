import React, { useState, useEffect, useCallback } from 'react';
import api from '../api/axios';
import TaskForm from '../components/TaskForm';
import TaskItem from '../components/TaskItem';
import TaskFilters from '../components/TaskFilters';
import { useAuth } from '../context/AuthContext';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function Dashboard() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [filters, setFilters] = useState({ search: '', status: '', priority: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [stats, setStats] = useState({ completed: 0, pending: 0, overdue: 0, trend: [] });
  const [statsError, setStatsError] = useState('');

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = {};
      if (filters.search) params.search = filters.search;
      if (filters.status) params.status = filters.status;
      if (filters.priority) params.priority = filters.priority;

      const res = await api.get('/tasks', { params });
      setTasks(res.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          (err.request
            ? 'Could not load your tasks. Check that the backend is available.'
            : err.message || 'Could not load your tasks.')
      );
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const fetchStats = useCallback(async () => {
    setStatsError('');
    try {
      const res = await api.get('/tasks/stats/summary');
      setStats(res.data);
    } catch (err) {
      console.error('Could not load stats', err);
      setStatsError(err.response?.data?.message || 'Could not load task statistics.');
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  const handleCreate = async (data) => {
    await api.post('/tasks', data);
    fetchTasks();
    fetchStats();
  };

  const handleUpdate = async (data) => {
    await api.put(`/tasks/${editingTask._id}`, data);
    setEditingTask(null);
    fetchTasks();
    fetchStats();
  };

  const handleToggle = async (task) => {
    await api.put(`/tasks/${task._id}`, { completed: !task.completed });
    fetchTasks();
    fetchStats();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    await api.delete(`/tasks/${id}`);
    fetchTasks();
    fetchStats();
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div>
          <p className="eyebrow">YOUR PERSONAL SPACE</p>
          <h1>A little more focus,<br />{user?.name ? ` ${user.name.split(' ')[0]}.` : ' every day.'}</h1>
          <p>Keep the important things moving, one task at a time.</p>
        </div>
      </header>

      <div className="summary">
        <div className="summary-card pending-stat">
          <span className="stat-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="21" height="21" fill="none">
              <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.8" />
              <path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </span>
          <span className="stat-label">In progress</span>
          <span className="stat-value">{statsError ? '—' : stats.pending}</span>
        </div>
        <div className="summary-card completed-stat">
          <span className="stat-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="21" height="21" fill="none">
              <path d="m5 12.5 4.5 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="stat-label">Completed</span>
          <span className="stat-value">{statsError ? '—' : stats.completed}</span>
        </div>
        <div className="summary-card overdue-stat">
          <span className="stat-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="21" height="21" fill="none">
              <path d="M12 8v4l2.5 1.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.8" />
            </svg>
          </span>
          <span className="stat-label">Past due</span>
          <span className="stat-value">{statsError ? '—' : stats.overdue}</span>
        </div>
      </div>

      <div className="trend-chart">
        <p className="eyebrow">LAST 7 DAYS</p>
        {statsError ? (
          <p className="error" role="alert">{statsError}</p>
        ) : (
          <ResponsiveContainer width="100%" height={120}>
            <LineChart data={stats.trend}>
              <XAxis dataKey="date" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Line type="monotone" dataKey="completed" stroke="#22c55e" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>

      <TaskForm
        onSubmit={editingTask ? handleUpdate : handleCreate}
        editingTask={editingTask}
        onCancel={() => setEditingTask(null)}
      />

      <section className="tasks-section">
        <div className="tasks-toolbar">
          <div>
            <p className="eyebrow">STAY ON TRACK</p>
            <h2>Tasks</h2>
          </div>
          <TaskFilters filters={filters} setFilters={setFilters} />
        </div>

        {error && <p className="error" role="alert">{error}</p>}
        {loading ? (
          <p className="loading-state" aria-live="polite">Loading your tasks...</p>
        ) : tasks.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
                <path d="M8 5.5h11v14H5v-14h1.5M9 3.5h6v4H9zM8.5 12h7M8.5 16h5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <h3>{filters.search || filters.status || filters.priority ? 'No matching tasks' : 'A clear space to start'}</h3>
            <p>{filters.search || filters.status || filters.priority ? 'Try adjusting your search or filters.' : 'Add your first task above and make today count.'}</p>
          </div>
        ) : (
          <div className="task-list" aria-live="polite">
            {tasks.map((task) => (
              <TaskItem
                key={task._id}
                task={task}
                onToggle={handleToggle}
                onEdit={setEditingTask}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
