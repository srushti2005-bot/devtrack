import { useData } from '../useData.js';

export default function Dashboard() {
  const { data, error } = useData('/stats');
  if (error) return <p role="alert">{error}</p>;
  if (!data) return <p>Loading…</p>;
  const parts = [['Completed', data.completed, 'completed'], ['In progress', data.inProgress, 'in-progress'], ['Pending', data.pending, 'pending']];
  return (
    <>
      <p>Projects: {data.projects}, tasks: {data.tasks}</p>
      {data.tasks === 0 && <p>No tasks yet. Create a project, then add a task.</p>}
      <div className="bar" aria-hidden="true">{parts.map(([label, n, key]) => <span key={key} className={key} style={{ flexGrow: n }} />)}</div>
      <dl>{parts.map(([label, n, key]) => <div key={key}><dt><i className={key} />{label}</dt><dd>{n}</dd></div>)}</dl>
    </>
  );
}
