import { type FormEvent, useEffect, useState } from 'react'
import { CheckCircle2, Plus } from 'lucide-react'
import LoadingState from '../components/LoadingState'
import { useToast } from '../context/ToastContext'
import api from '../services/api'
import type { Task, TaskStatus } from '../types'

const initialTask = {
  title: '',
  description: '',
  status: 'Pending' as TaskStatus,
  priority: 'Medium' as Task['priority'],
  dueDate: '',
  assignedTo: '',
}

export default function Tasks() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [form, setForm] = useState(initialTask)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const { notify } = useToast()

  const loadTasks = () => {
    setLoading(true)
    api
      .get<Task[]>('/tasks')
      .then((response) => setTasks(response.data))
      .finally(() => setLoading(false))
  }

  useEffect(loadTasks, [])

  const createTask = async (event: FormEvent) => {
    event.preventDefault()
    setSaving(true)
    try {
      await api.post('/tasks', form)
      notify('Task created')
      setForm(initialTask)
      loadTasks()
    } catch {
      notify('Could not create task', 'error')
    } finally {
      setSaving(false)
    }
  }

  const updateStatus = async (task: Task, status: TaskStatus) => {
    try {
      await api.put(`/tasks/${task._id}`, { status })
      notify('Task updated')
      loadTasks()
    } catch {
      notify('Could not update task', 'error')
    }
  }

  const completeTask = async (task: Task) => {
    try {
      await api.patch(`/tasks/${task._id}/complete`)
      notify('Task completed')
      loadTasks()
    } catch {
      notify('Could not complete task', 'error')
    }
  }

  return (
    <div className="page-stack">
      <section className="panel">
        <div className="panel-heading">
          <h2>Create Task</h2>
          <span>Follow-ups and employee work</span>
        </div>
        <form className="lead-form task-form" onSubmit={createTask}>
          <input placeholder="Task title" value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} required />
          <input placeholder="Description" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} />
          <select value={form.priority} onChange={(event) => setForm({ ...form, priority: event.target.value as Task['priority'] })}>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
          <input type="date" value={form.dueDate} onChange={(event) => setForm({ ...form, dueDate: event.target.value })} />
          <input placeholder="Assigned to" value={form.assignedTo} onChange={(event) => setForm({ ...form, assignedTo: event.target.value })} required />
          <button type="submit" disabled={saving}>{saving ? 'Saving...' : <><Plus size={18} /> Add task</>}</button>
        </form>
      </section>

      <section className="task-grid">
        {loading ? <LoadingState label="Loading tasks" /> : tasks.length === 0 ? (
          <section className="panel empty-panel">
            <h3>No tasks yet</h3>
            <p>Create follow-up work for employees and track completion here.</p>
          </section>
        ) : tasks.map((task) => (
          <article className="task-card" key={task._id}>
            <div>
              <span className={`priority priority-${task.priority.toLowerCase()}`}>{task.priority}</span>
              <h3>{task.title}</h3>
              <p>{task.description || 'No description added.'}</p>
            </div>
            <div className="task-meta">
              <small>Owner: {task.assignedTo}</small>
              <small>{task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No due date'}</small>
            </div>
            <div className="task-actions">
              <select value={task.status} onChange={(event) => updateStatus(task, event.target.value as TaskStatus)}>
                <option>Pending</option>
                <option>In Progress</option>
                <option>Completed</option>
              </select>
              <button type="button" onClick={() => completeTask(task)} disabled={task.status === 'Completed'}>
                <CheckCircle2 size={18} />
                Complete
              </button>
            </div>
          </article>
        ))}
      </section>
    </div>
  )
}
