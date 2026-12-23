import { Outlet } from 'react-router'

// Sesi diperiksa di loader route root-user sebelum halaman Home dirender.
const ProtectedLayout = () => (
  <main>
    <Outlet />
  </main>
)

export default ProtectedLayout
