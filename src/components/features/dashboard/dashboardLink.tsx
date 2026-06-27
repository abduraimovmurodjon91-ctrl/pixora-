import type { ReactNode } from "react"

const DashboardLink = ({ icon, link }: { icon: ReactNode, link: string }) => {
    return (
        <div className="flex gap-3 group items-center w-full duration-300 py-2 px-2  hover:bg-(--light-green)">
            <span className="group-hover:text-(--green) text-(--black) duration-300">{icon}</span>
            <h3 className="text-[14px] duration-300 group-hover:text-(--green)  capitalize font-medium text-(--black)">{link}</h3>
        </div>
    )
}

export default DashboardLink