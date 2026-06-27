import { Image, SquarePlay, HeartPlus } from "lucide-react"
import { NavLink } from "react-router-dom"

const BottomNav = () => {
    const LinkNav = [
        { path: "/", label: "Photos", icon: <Image /> },
        { path: "/video", label: "Video", icon: <SquarePlay /> },
        { path: "/favourites", label: "Favourites", icon: <HeartPlus /> }
    ]
    const classLink = ({ isActive }: { isActive: boolean }) => {
        return `text-[16px] font-medium text-white hover:text-(--green) flex flex-col items-center justify-center gap-2 duration-300 ${isActive ? "text-(--green)" : ""}`
    }

    return (
        <div className="bg-black/70 container lg:hidden rounded-xl w-auto px-20 mt-10 fixed left-1/2 -translate-1/2 bottom-0 flex items-center justify-center z-[9999] h-18">
            <div className="flex px-4 py-4 gap-10 ">
                {LinkNav.map((link) => (
                    <NavLink key={link.label} className={classLink} to={link.path}><span>{link.icon}</span> {link.label}</NavLink>
                ))}
            </div>
        </div>
    )
}

export default BottomNav