import { NavLink } from "react-router-dom"
import logo from "../assets/favicon/logo.png"
import { Bot, Clock, HeartPlus, Image, SquarePlay} from "lucide-react"
import DashboardLink from "./features/dashboard/dashboardLink"
import { useAuthStore } from "../store/useAuthStore"
const Dashboard = () => {
    const LinkNav = [
        { path: "/", label: "Photos", icon: <Image /> },
        { path: "/video", label: "Video", icon: <SquarePlay /> },
        { path: "/favourites", label: "Favourites", icon: <HeartPlus /> }
    ]
    const linkClassName = ({ isActive }: { isActive: boolean }) => {
        return `text-[18px] flex items-center gap-3 w-full px-3 py-2 rounded-xs hover:bg-(--light-green) font-medium text-(--black) hover:text-(--green) duration-300 ${isActive ? "bg-(--light-green) text-(--green)" : ""}`
    }
    const { user} = useAuthStore()

    return (
        <div className="px-2 relative">
            <aside className="border-2 border-(--dark-gray)/10 hidden lg:flex lg:flex-col  lg:max-w-55 shadow-xl h-screen px-4">
                <div className="flex lg lg:flex-col items-center">
                    <a href="# " className="flex items-center justify-center gap-3 mt-5">
                        <img className="w-40 h-auto  rounded-xl" src={logo} alt="" />
                    </a>
                    <nav className="mt-8 w-full">
                        <ul className="flex flex-row lg:flex-col gap-4 ">
                            {LinkNav.map((link) => (
                                <NavLink className={linkClassName} to={link.path}><span>{link.icon}</span> {link.label} </NavLink>
                            ))}
                        </ul>
                    </nav>
                </div>
                <div className="mt-20 flex flex-col gap-3">
                    <h3 className="text-(--black) text-[14px] font-medium ">Tools</h3>
                    <DashboardLink link="Ai Code palette" icon={<Bot />} />
                    <DashboardLink link="Dowload History" icon={<Clock />} />
                </div>
                <div className="flex items-center gap-2 border-2 border-(--black) mt-50 w-full h-auto shadow-2xl py-2 px-2 rounded-xl">
                    <img className="w-10 text-(--black) rounded-full" src={user?.photoURL ?? ""} alt={user?.displayName ?? "user"} />
                    <div className="flex flex-col gap-1">
                        <h3 className="text-[14px]  font-medium text-(--black) ">{user?.displayName ?? "user"}</h3>
                        <p className="text-xs font-medium text-(--black)/50 capitalize">Premimum user</p>
                    </div>
                </div>
            </aside>
        </div>
    )
}

export default Dashboard