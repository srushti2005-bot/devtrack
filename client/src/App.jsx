import { useEffect, useState } from 'react';
import Auth from './components/Auth.jsx';
import Dashboard from './components/Dashboard.jsx';
import Projects from './components/Projects.jsx';
import Tasks from './components/Tasks.jsx';

const VIEWS = { Dashboard, Projects, Tasks };

export default function App() {
  const [loggedIn, setLoggedIn] = useState(Boolean(localStorage.getItem('token')));
  const [view, setView] = useState('Dashboard');

  const logout = () => { localStorage.removeItem('token'); setLoggedIn(false); setView('Dashboard'); };
  useEffect(() => {
    window.addEventListener('logout', logout);
    return () => window.removeEventListener('logout', logout);
  }, []);

  if (!loggedIn) return <Auth onLogin={(token) => { localStorage.setItem('token', token); setLoggedIn(true); }} />;
  const View = VIEWS[view];
  return (
    <>
      <header>
        <strong>DevTrack</strong>
        <nav>{Object.keys(VIEWS).map((v) => <button key={v} aria-current={v === view} onClick={() => setView(v)}>{v}</button>)}</nav>
        <button onClick={logout}>Log out</button>
      </header>
      <main><h1>{view}</h1><View /></main>
    </>
  );
}
