const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5050/api';

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export const api = {
  health: () => request('/health'),
  languages: () => request('/languages'),
  translate: (payload) => request('/translate', { method: 'POST', body: JSON.stringify(payload) }),
  history: () => request('/history'),
  clearHistory: () => request('/history', { method: 'DELETE' }),
  deleteHistoryItem: (id) => request(`/history/${id}`, { method: 'DELETE' }),
  favorites: () => request('/favorites'),
  addFavorite: (payload) => request('/favorites', { method: 'POST', body: JSON.stringify(payload) }),
  deleteFavorite: (id) => request(`/favorites/${id}`, { method: 'DELETE' }),
};
