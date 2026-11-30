const url = 'http://localhost:3000';

export async function apiFetch(endpoint, options = {}) {
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  const res = await fetch(`${url}${endpoint}`, { ...options, headers });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Error en la petición');
  return data;
}


export const reservaService = {
  listar: () => apiFetch('/reservas'),
  crear: (r) => apiFetch('/reserva', { method: 'POST', body: JSON.stringify(r) })
};