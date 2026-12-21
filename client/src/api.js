export async function api(path, { method = 'GET', body } = {}) {
  const token = localStorage.getItem('token');
  const res = await fetch(`/api${path}`, {
    method,
    headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
    body: body && JSON.stringify(body),
  }).catch(() => { throw new Error('Cannot reach the server. Check that the API is running.'); });
  if (res.status === 204) return null;
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && token) window.dispatchEvent(new Event('logout'));
  if (!res.ok) throw new Error(data.message || (res.status >= 500 ? 'Cannot reach the server. Check that the API is running.' : 'Request failed. Try again.'));
  return data;
}
