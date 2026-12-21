import { useState } from 'react';
import { useData } from '../useData.js';

export default function Projects() {
  const { data, error, run } = useData('/projects');
  const [editing, setEditing] = useState(null);

  async function save(e) {
    e.preventDefault();
    const form = e.target;
    const body = Object.fromEntries(new FormData(form));
    const ok = await run(editing ? `/projects/${editing._id}` : '/projects', { method: editing ? 'PATCH' : 'POST', body });
    if (ok) { form.reset(); setEditing(null); }
  }

  return (
    <>
      <form className="row" key={editing?._id || 'new'} onSubmit={save}>
        <input name="name" aria-label="Project name" placeholder="Project name" defaultValue={editing?.name} required maxLength={80} />
        <input name="description" aria-label="Description" placeholder="Description" defaultValue={editing?.description} maxLength={500} />
        <button className="primary">{editing ? 'Save changes' : 'Create project'}</button>
        {editing && <button type="button" onClick={() => setEditing(null)}>Cancel</button>}
      </form>
      {error && <p role="alert">{error}</p>}
      {!data && !error && <p>Loading…</p>}
      {data?.length === 0 && <p>No projects yet. Create one to start adding tasks.</p>}
      <ul>{data?.map((p) => (
        <li key={p._id}>
          <div><b>{p.name}</b><small>{p.description}</small></div>
          <button onClick={() => setEditing(p)}>Edit</button>
          <button onClick={() => window.confirm(`Delete “${p.name}” and its tasks?`) && run(`/projects/${p._id}`, { method: 'DELETE' })}>Delete</button>
        </li>
      ))}</ul>
    </>
  );
}
