import { memo } from "react"
const AppButton = ({ btnText, onClick, className, value }: { btnText: string, onClick: (value: string) => void, className?: string, value: string }) => {
  return (
    <button onClick={() => onClick(value)} className={`w-auto rounded-2xl h-auto px-3 py-2 capitalize ${className} text-(--black) hover:text-(--white) hover:bg-(--green) duration-300 font-medium text-[14px]`}>{btnText}</button>
  )
}

export default memo(AppButton)