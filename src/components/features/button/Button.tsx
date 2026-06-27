import type { ReactNode } from "react"

const Button = ({ btnText,icon,onClick }: { btnText: string,icon?:ReactNode,onClick?: () => void }) => {
    return (
        <button onClick={onClick} className='w-auto flex items-center justify-center rounded-2xl h-auto px-3 py-2 bg-(--green) text-(--black) gap-2 font-medium text-[14px]'><span className="text-(--white)">{icon}</span>{btnText}</button>
    )
}

export default Button
