import { Outlet } from "react-router-dom"
import Navbar from "../components/navbar"
import Dashboard from "../components/dashboard"
import { Suspense, useEffect } from "react"
import Loading from "../components/features/loading"
import ErrorBoundary from "../error/errorBoundary"
import BottomNav from "../components/bottomNav"
import { useFavouriteStore } from "../store/FavouriteStore"
import { useAuthStore } from "../store/useAuthStore"

const MainLayout = () => {
    const { user } = useAuthStore()
    const { loadFavourite } = useFavouriteStore()

    useEffect(() => {
        if (user) {
            loadFavourite(user.uid)
        }
    }, [user])
    return (
        <div className=" h-screen relative flex">
            <aside className="">
                <Dashboard />
            </aside>
            <div className="flex flex-col flex-1">
                <Navbar />
                <ErrorBoundary>
                    <main className="flex-1 overflow-auto">
                        <Suspense fallback={<Loading />}>
                            <Outlet />
                        </Suspense>
                    </main>
                </ErrorBoundary>
            </div>
            <BottomNav />
        </div>
    )
}

export default MainLayout