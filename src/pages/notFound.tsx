import { useRouteError } from "react-router-dom"

const NotFound = () => {
  const error = useRouteError()
  return (
    <div>
      <h1>something went wrong</h1>
      <p>{error instanceof Error ? error.message : "unknown error"}</p>
    </div>
  )
}

export default NotFound