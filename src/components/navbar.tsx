import { Moon, Search, Sun, X } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { useSearchStore } from "../store/searchStore"
import { useAuthStore } from "../store/useAuthStore"
import useTheme from "../hook/useTheme"



const Navbar = () => {
    const [input, setInput] = useState<string>("")
    const { setQuery } = useSearchStore()
    const { user, signOut } = useAuthStore()
    const [openModal, setOpenModal] = useState<boolean>(false)

    const handleSubmit = () => {
        if (!input.trim()) return
        setQuery(input)
        setInput("")
    }
    const { theme, toggleTheme } = useTheme()

    const menuRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
                setOpenModal(false)
            }
        }
        document.addEventListener("mousedown", handleClickOutside)
        return () => document.removeEventListener("mousedown", handleClickOutside)
    }, [])

    return (
        <header className="relative sticky top-0 h-20">
            <div className="container flex gap-5 lg:justify-between items-center">
                <div className="flex gap-1 overflow-hidden relative cursor-pointer items-center bg-(--white) border-2 border-gray-400/20 rounded-xl px-2 py-2 w-auto lg:w-100">
                    <span onKeyDown={(e) => { if (e.key === "Enter") { handleSubmit() } }} onClick={handleSubmit}><Search className="text-(--black)" /></span>
                    <input value={input} onChange={(e) => setInput(e.target.value)} className="outline-none  text-[14px] font-medium text-(--dark-gray)" type="text" placeholder="Search photos, ....." />
                    <button onClick={() => setInput("")} className="absolute text-(--black) right-3 top-1/2 -translate-y-1/2"><X /></button>
                </div>
                <div ref={menuRef} className="flex items-center gap-3">
                    <button className="lg:absolute lg:right-40 top-6" onClick={toggleTheme}>{theme === "light" ? <Moon className="bg-gray-500 text-(--white) w-10 h-10 px-2 py-2 rounded-full " /> : <Sun className="bg-gray-400 text-(--white) h-10 px-2 py-2 w-10 rounded-full" />}</button>
                    <img onClick={() => setOpenModal(!openModal)} className="w-8 lg:w-10 rounded-full " src={user?.photoURL ?? ""} alt={user?.displayName ?? ""} />
                    {openModal && (
                        <div className="absolute right-0 rounded-xs top-full bg-(--black) flex flex-col mt-5">
                            <span className="text-[14px] text-center font-normal text-black">{user?.displayName ?? "user"}</span>
                            <button className="text-black" onClick={signOut}>LogOut</button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    )
}

export default Navbar