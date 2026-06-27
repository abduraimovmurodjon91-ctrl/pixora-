import { createBrowserRouter, RouterProvider } from "react-router-dom"
import MainLayout from "./layout/mainLayout"
import ProtectedRoute from "./pages/protectedRoute"
import { lazy } from "react"
const NotFound = lazy(() => import("./pages/notFound"))
const Videos = lazy(() => import("./pages/videos"))
const  Login = lazy(() => import("./pages/login")) 
const  Favouriites =  lazy(() => import("./pages/favourites")) 
const Photos = lazy(() => import("./pages/photos"))



const routes = createBrowserRouter([
  { path: "/login", element: <Login /> },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/",
        element: <MainLayout />,
        errorElement: <NotFound />,
        children: [
          {
            index: true,
            element: <Photos />
          },
          {
            path: "/video",
            element: <Videos />
          },
          {
            path: "/favourites",
            element: <Favouriites />
          },
        ]
      }
    ]
  }
])

const App = () => {
  return (
    <>
      <RouterProvider router={routes} />
    </>
  )
}

export default App