import { useState } from 'react';
import { useData } from '../useData.js';

const STATUSES = ['pending', 'in-progress', 'completed'];
const PRIORITIES = ['low', 'medium', 'high'];

const label = (v) =>
  (v[0].toUpperCase() + v.slice(1)).replace('-', ' ');

const options = (list) =>
  list.map((v) => (
    <option key={v} value={v}>
      {label(v)}
    </option>
  ));

export default function Tasks() {
  const [filters, setFilters] = useState({
    search: '',
    status: '',
    priority: ''
  });

  const [editing, setEditing] = useState(null);

  const { data, error, run } = useData(
    `/tasks?${new URLSearchParams(filters)}`
  );

  const projects = useData('/projects');

  const filter = (e) =>
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });

  async function create(e) {
    e.preventDefault();

    const form = e.target;
    const body = Object.fromEntries(new FormData(form));

    if (await run('/tasks', { method: 'POST', body })) {
      form.reset();
    }
  }

  function startEdit(task) {
    setEditing({
      _id: task._id,
      title: task.title,
      project: task.project?._id || task.project,
      priority: task.priority,
      deadline: task.deadline
        ? task.deadline.slice(0, 10)
        : ''
    });
  }

  async function saveEdit(e) {
    e.preventDefault();

    const { _id, ...body } = editing;

    const success = await run(`/tasks/${_id}`, {
      method: 'PATCH',
      body
    });

    if (success) {
      setEditing(null);
    }
  }

  return (
    <>
      <form className="row" onSubmit={create}>
        <input
          name="title"
          aria-label="Task name"
          placeholder="Task name"
          required
          maxLength={120}
        />

        <select name="project" aria-label="Project" required>
          <option value="">Choose project</option>
          {projects.data?.map((p) => (
            <option key={p._id} value={p._id}>
              {p.name}
            </option>
          ))}
        </select>

        <select
          name="priority"
          aria-label="Priority"
          defaultValue="medium"
        >
          {options(PRIORITIES)}
        </select>

        <input
          name="deadline"
          aria-label="Deadline"
          type="date"
        />

        <button className="primary">Create task</button>
      </form>

      <div className="row">
        <input
          name="search"
          aria-label="Search tasks"
          placeholder="Search by name"
          value={filters.search}
          onChange={filter}
        />

        <select
          name="status"
          aria-label="Filter by status"
          value={filters.status}
          onChange={filter}
        >
          <option value="">All statuses</option>
          {options(STATUSES)}
        </select>

        <select
          name="priority"
          aria-label="Filter by priority"
          value={filters.priority}
          onChange={filter}
        >
          <option value="">All priorities</option>
          {options(PRIORITIES)}
        </select>
      </div>

      {(error || projects.error) && (
        <p role="alert">{error || projects.error}</p>
      )}

      {!data && !error && <p>Loading…</p>}

      {data?.length === 0 && (
        <p>No tasks match. Create one or clear the filters.</p>
      )}

      <ul>
        {data?.map((t) => (
          <li key={t._id} className={`task ${t.priority}`}>
            <div>
              <b>{t.title}</b>
              <small>
                {t.project?.name}, {t.priority} priority
                {t.deadline && `, due ${t.deadline.slice(0, 10)}`}
              </small>
            </div>

            <select
              aria-label="Status"
              value={t.status}
              onChange={(e) =>
                run(`/tasks/${t._id}`, {
                  method: 'PATCH',
                  body: { status: e.target.value }
                })
              }
            >
              {options(STATUSES)}
            </select>

            <button onClick={() => startEdit(t)}>
              Edit
            </button>

            <button
              onClick={() =>
                window.confirm('Delete this task?') &&
                run(`/tasks/${t._id}`, {
                  method: 'DELETE'
                })
              }
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      {editing && (
        <form className="row" onSubmit={saveEdit}>
          <h3>Edit Task</h3>

          <input
            aria-label="Edit task name"
            value={editing.title}
            onChange={(e) =>
              setEditing({
                ...editing,
                title: e.target.value
              })
            }
            required
            maxLength={120}
          />

          <select
            aria-label="Edit project"
            value={editing.project}
            onChange={(e) =>
              setEditing({
                ...editing,
                project: e.target.value
              })
            }
            required
          >
            {projects.data?.map((p) => (
              <option key={p._id} value={p._id}>
                {p.name}
              </option>
            ))}
          </select>

          <select
            aria-label="Edit priority"
            value={editing.priority}
            onChange={(e) =>
              setEditing({
                ...editing,
                priority: e.target.value
              })
            }
          >
            {options(PRIORITIES)}
          </select>

          <input
            aria-label="Edit deadline"
            type="date"
            value={editing.deadline}
            onChange={(e) =>
              setEditing({
                ...editing,
                deadline: e.target.value
              })
            }
          />

          <button className="primary" type="submit">
            Save Changes
          </button>

          <button
            type="button"
            onClick={() => setEditing(null)}
          >
            Cancel
          </button>
        </form>
      )}
    </>
  );
}