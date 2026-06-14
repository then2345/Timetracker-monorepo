const BASE = '/api'

function getHeaders(token) {
  const h = { 'Content-Type': 'application/json' }
  if (token) h.Authorization = `Bearer ${token}`
  return h
}

export async function apiFetch(endpoint, { token, ...options } = {}) {
  const res = await fetch(`${BASE}${endpoint}`, {
    ...options,
    headers: getHeaders(token)
  })
  if (res.status === 401) {
    localStorage.removeItem('token')
    window.location.href = '/login'
    throw new Error('Session expired')
  }
  const data = await res.json()
  if (!res.ok) throw { message: data.error || 'Request failed', status: res.status }
  return data
}
export const auth = {
  register: (body) => apiFetch('/auth/register', { method: 'POST', body: JSON.stringify(body) }),
  login: (body) => apiFetch('/auth/login', { method: 'POST', body: JSON.stringify(body) }),
  me: (token) => apiFetch('/auth/me', { token }),
}

export const task = {
  list: (token) => apiFetch('/tasks', { token }),
  create: (token, body) => apiFetch('/tasks', { token, method: 'POST', body: JSON.stringify(body) }),
  update: (token, id, body) => apiFetch(`/tasks/${id}`, { token, method: 'PUT', body: JSON.stringify(body) }),
  delete: (token, id) => apiFetch(`/tasks/${id}`, { token, method: 'DELETE' }),
}

export const timeEntry = {
  list: (token, date) => apiFetch(`/time-entries?date=${date}`, { token }),
  listRange: (token, from, to) => apiFetch(`/time-entries?from=${from}&to=${to}`, { token }),
  stats: (token, period) => apiFetch(`/time-entries/stats?period=${period}`, { token }),
  create: (token, body) => apiFetch('/time-entries', { token, method: 'POST', body: JSON.stringify(body) }),
  update: (token, id, body) => apiFetch(`/time-entries/${id}`, { token, method: 'PUT', body: JSON.stringify(body) }),
  delete: (token, id) => apiFetch(`/time-entries/${id}`, { token, method: 'DELETE' }),
}
export const scheduledTask = {
  list: (token, date) => apiFetch(`/scheduled-tasks?date=${date}`, { token }),
  listRange: (token, from, to) => apiFetch(`/scheduled-tasks?from=${from}&to=${to}`, { token }),
  create: (token, body) => apiFetch('/scheduled-tasks', { token, method: 'POST', body: JSON.stringify(body) }),
  update: (token, id, body) => apiFetch(`/scheduled-tasks/${id}`, { token, method: 'PUT', body: JSON.stringify(body) }),
  delete: (token, id) => apiFetch(`/scheduled-tasks/${id}`, { token, method: 'DELETE' }),
}