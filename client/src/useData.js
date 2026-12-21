import { useCallback, useEffect, useState } from 'react';
import { api } from './api.js';

// Loads a GET endpoint and runs changes, keeping one error message for the screen.
export function useData(path) {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  const reload = useCallback(() => api(path).then(setData), [path]);

  useEffect(() => {
    let stale = false; // ignore slow responses from an older search
    api(path)
      .then((d) => { if (!stale) { setData(d); setError(''); } })
      .catch((e) => { if (!stale) setError(e.message); });
    return () => { stale = true; };
  }, [path]);

  const run = async (url, options) => {
    try {
      setError('');
      await api(url, options);
      await reload();
      return true;
    } catch (e) {
      setError(e.message);
      return false;
    }
  };
  return { data, error, run };
}
