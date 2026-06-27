import { useEffect, useState } from "react"

const useTheme = () => {
    const [theme, setTheme] = useState<string>(
        localStorage.getItem("theme") || "light"
    )
    useEffect(() => {
        localStorage.setItem("theme", theme)

        if (theme === "dark") {
            document.documentElement.classList.add("dark")
        }
        else {
            document.documentElement.classList.remove("dark")
        }
    }, [theme])

    const toggleTheme = () => {
        setTheme(theme === "light" ? "dark" : "light")
    }


    return { theme, toggleTheme }
}

export default useTheme