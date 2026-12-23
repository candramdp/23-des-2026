import { createBrowserRouter, redirect } from 'react-router'
import PublicLayout from '../layouts/PublicLayout'
import ProtectedLayout from '../layouts/ProtectedLayout'
import http from '../utils/http'

function clearSession() {
  localStorage.removeItem('paw2-auth')
  localStorage.removeItem('paw2-user')
}

const router = createBrowserRouter([
  {
    id: 'root-user',
    path: '/',
    loader: () => {
      const token = localStorage.getItem('paw2-auth')
      const user = localStorage.getItem('paw2-user')

      if (!token || !user) {
        clearSession()
        throw redirect('/')
      }

      try {
        const currentUser = JSON.parse(user)
        if (!currentUser) throw new Error('Sesi tidak valid')
        return { token, currentUser }
      } catch {
        clearSession()
        throw redirect('/')
      }
    },
    Component: ProtectedLayout,
    children: [
      {
        path: '/home',
        loader: async () => {
          try {
            const response = await http.get('/fakultas')
            return response.data.data
          } catch (error) {
            if (error.response?.status === 401) {
              clearSession()
              throw redirect('/')
            }
            throw error
          }
        },
        lazy: async () => ({ Component: (await import('../pages/home/Home')).default }),
      },
    ],
  },
  {
    path: '/',
    Component: PublicLayout,
    children: [
      {
        index: true,
        lazy: async () => ({ Component: (await import('../pages/login/Login')).default }),
      },
      {
        path: '/about',
        lazy: async () => ({ Component: (await import('../pages/about/About')).default }),
      },
      {
        path: '/register',
        lazy: async () => ({ Component: (await import('../pages/register/Register')).default }),
      },
    ],
  },
])

export default router
