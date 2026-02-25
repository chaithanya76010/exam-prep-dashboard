const API_BASE = 'http://localhost:5000/api'

const getAuthHeaders = () => {
  const token = localStorage.getItem('token')
  return token ? { Authorization: `Bearer ${token}` } : {}
}

export const api = {
  // Auth
  login: async (email, password) => {
    const res = await fetch(`${API_BASE}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    })
    return res.json()
  },

  register: async (name, email, password) => {
    const res = await fetch(`${API_BASE}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password })
    })
    return res.json()
  },

  // Mock Tests
  getMockTests: async () => {
    const res = await fetch(`${API_BASE}/mocktests`, {
      headers: getAuthHeaders()
    })
    const data = await res.json()
    if (!res.ok) {
      throw new Error(data.error || 'Failed to fetch mock tests')
    }
    return data
  },

  getMockTest: async (id) => {
    const res = await fetch(`${API_BASE}/mocktests/${id}`, {
      headers: getAuthHeaders()
    })
    return res.json()
  },

  createMockTest: async (mockTest) => {
    const res = await fetch(`${API_BASE}/mocktests`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeaders()
      },
      body: JSON.stringify(mockTest)
    })
    return res.json()
  },

  updateMockTest: async (id, mockTest) => {
    const res = await fetch(`${API_BASE}/mocktests/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeaders()
      },
      body: JSON.stringify(mockTest)
    })
    return res.json()
  },

  deleteMockTest: async (id) => {
    const res = await fetch(`${API_BASE}/mocktests/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    })
    return res.json()
  },

  // Results
  submitResult: async (result) => {
    const res = await fetch(`${API_BASE}/results`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeaders()
      },
      body: JSON.stringify(result)
    })
    return res.json()
  },

  getUserResults: async (userId) => {
    const res = await fetch(`${API_BASE}/results/${userId}`, {
      headers: getAuthHeaders()
    })
    return res.json()
  }
}