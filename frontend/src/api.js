const apiBase = '/api';

async function request(path, options = {}) {
  const response = await fetch(`${apiBase}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  });
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(data?.error || 'API error');
  }
  return data;
}

export async function fetchItems(type, search) {
  const query = search ? `?search=${encodeURIComponent(search)}` : '';
  return request(`/${type}${query}`);
}

export async function fetchItem(type, id) {
  return request(`/${type}/${id}`);
}

export async function rateItem(type, id, score) {
  return request(`/${type}/${id}/rate`, {
    method: 'POST',
    body: JSON.stringify({ score })
  });
}

export async function createItem(type, payload) {
  return request(`/${type}`, {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}

export async function updateItem(type, id, payload) {
  return request(`/${type}/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload)
  });
}

export async function deleteItem(type, id) {
  return request(`/${type}/${id}`, { method: 'DELETE' });
}
