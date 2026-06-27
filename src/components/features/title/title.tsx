
const Title = ({title,subtitle}: {title:string,subtitle:string}) => {
  return (
    <div className="flex flex-col gap-2">
      <h1 className="text-(--black) font-semibold text-4xl">{title}</h1>
      <p className="text-[14px] font-medium text-(--black)">{subtitle}</p>
    </div>
  )
}

export default Title