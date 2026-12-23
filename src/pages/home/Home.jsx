import { useState } from 'react'
import { useLoaderData, useNavigate, useRevalidator, useRouteLoaderData } from 'react-router'
import http from '../../utils/http'

const Home = () => {
  const { currentUser } = useRouteLoaderData('root-user')
  const data = useLoaderData()
  const navigate = useNavigate()
  const revalidator = useRevalidator()
  const [notice, setNotice] = useState(null)
  const [deletingId, setDeletingId] = useState(null)

  const fakultasList = data?.items ?? []

  const removeData = async (fakultas) => {
    if (!window.confirm(`Hapus fakultas "${fakultas.name}"?`)) return

    setNotice(null)
    setDeletingId(fakultas._id)

    try {
      const response = await http.delete(`/fakultas/${fakultas._id}`)
      setNotice({
        type: 'success',
        text: response.data?.meta?.message ?? `Fakultas ${fakultas.name} berhasil dihapus.`,
      })
      await revalidator.revalidate()
    } catch (error) {
      if (error.response?.status === 401) {
        localStorage.removeItem('paw2-auth')
        localStorage.removeItem('paw2-user')
        await navigate('/', { replace: true })
        return
      }

      setNotice({
        type: 'error',
        text: error.response?.data?.meta?.message ?? 'Gagal menghapus data fakultas.',
      })
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Selamat datang, {currentUser.name}!</h1>
        <p className="mt-1 text-base-content/70">Daftar data fakultas</p>
      </div>

      {notice && (
        <div
          className={`alert mb-4 ${notice.type === 'success' ? 'alert-success' : 'alert-error'}`}
          role={notice.type === 'success' ? 'status' : 'alert'}
        >
          {notice.text}
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="table table-zebra">
          <thead>
            <tr>
              <th>No.</th>
              <th>Nama Fakultas</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {fakultasList.length === 0 ? (
              <tr><td colSpan={3} className="text-center">Belum ada data fakultas.</td></tr>
            ) : (
              fakultasList.map((fakultas, index) => (
                <tr key={fakultas._id}>
                  <td>{index + 1}</td>
                  <td>{fakultas.name}</td>
                  <td>
                    <button
                      type="button"
                      className="btn btn-error btn-sm"
                      disabled={deletingId !== null || revalidator.state === 'loading'}
                      onClick={() => removeData(fakultas)}
                    >
                      {deletingId === fakultas._id ? 'Menghapus...' : 'Hapus'}
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-sm text-base-content/70">
        Total data: {data?.pagination?.totalData ?? fakultasList.length}
      </p>
    </div>
  )
}

export default Home
