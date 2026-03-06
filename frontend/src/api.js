const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api'

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  })

  const payload = await response.json().catch(() => ({}))
  if (!response.ok) {
    throw new Error(payload.error || 'Request failed.')
  }
  return payload
}

export function getProducts(category) {
  const query = category ? `?category=${encodeURIComponent(category)}` : ''
  return request(`/products${query}`)
}

export function getCategories() {
  return request('/categories')
}

export function createOrder(body) {
  return request('/orders', {
    method: 'POST',
    body: JSON.stringify(body),
  })
}
