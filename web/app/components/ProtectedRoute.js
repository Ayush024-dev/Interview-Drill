'use client'

import { useUser } from '../contexts/UserContext'
import LoginRequired from './LoginRequired'

export default function ProtectedRoute({ children }) {
  const { user, loading } = useUser()

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="text-lg">Loading...</div>
      </div>
    )
  }

  if (!user) {
    return <LoginRequired />
  }

  return children
}
