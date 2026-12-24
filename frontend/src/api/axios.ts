import axios from 'axios'

export const TOKEN_KEY = 'fittrack_token'
const REQUEST_TIMEOUT_MS = 10_000

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:5000/api',
  timeout: REQUEST_TIMEOUT_MS,
  headers: { 'Content-Type': 'application/json' },
  // Note: For HttpOnly + Secure + SameSite cookies with CSRF protection,
  // set withCredentials: true here, attach the CSRF header (e.g. X-CSRF-Token),
  // and update the backend auth routes/middleware to use cookies instead of Bearer tokens.
})

// Attach the JWT to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY)
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// An expired or invalid token logs the user out (except on the login request itself)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const isLogin = error.config?.url === '/auth/login'
    if (axios.isAxiosError(error) && error.response?.status === 401 && !isLogin) {
      localStorage.removeItem(TOKEN_KEY)
      window.dispatchEvent(new Event('auth:logout'))
    }
    return Promise.reject(error)
  },
)