import { Navigate, Outlet } from "react-router-dom"
import { useAuthStore } from "../store/useAuthStore"

const ProtectedRoute = () => {
    const { user, loading } = useAuthStore()

    if (loading) return <h1>loading</h1>
    if (!user) return <Navigate to="/login" replace />

    return <Outlet />
}

export default ProtectedRoute