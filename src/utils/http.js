import axios from 'axios'

const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001/api',
})

http.interceptors.request.use((config) => {
  const token = localStorage.getItem('paw2-auth')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export default http
