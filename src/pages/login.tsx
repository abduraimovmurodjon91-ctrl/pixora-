import { Navigate } from "react-router-dom"
import { useAuthStore } from "../store/useAuthStore"

const Login = () => {
    const { user, signInwithGoogle } = useAuthStore()

    if(user) return <Navigate to="/" replace/>
    return (
        <div className="h-screen flex items-center justify-center bg-(--black)">
            <button
                onClick={signInwithGoogle}
                className="bg-white text-black px-6 py-3 rounded-xl shadow-lg flex items-center gap-3 font-medium"
            >
                Google bilan kirish
            </button>
        </div>
    )
}

export default Login