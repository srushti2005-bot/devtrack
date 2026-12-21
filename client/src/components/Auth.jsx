import { useState } from 'react';
import { api } from '../api.js';

export default function Auth({ onLogin }) {
  const [isNew, setIsNew] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const body = Object.fromEntries(new FormData(e.target));
      const { token } = await api(`/auth/${isNew ? 'register' : 'login'}`, { method: 'POST', body });
      onLogin(token);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <main className="auth">
      <h1>DevTrack</h1>
      <form onSubmit={submit}>
        {isNew && <label>Name<input name="name" required maxLength={60} /></label>}
        <label>Email<input name="email" type="email" required /></label>
        <label>Password<input name="password" type="password" required minLength={isNew ? 8 : undefined} /></label>
        {error && <p role="alert">{error}</p>}
        <button className="primary" disabled={busy}>{isNew ? 'Create account' : 'Log in'}</button>
      </form>
      <button onClick={() => { setIsNew(!isNew); setError(''); }}>{isNew ? 'I already have an account' : 'Create a new account'}</button>
    </main>
  );
}
