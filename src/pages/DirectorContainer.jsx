import NavBar from '../components/NavBar'
import { Outlet } from "react-router-dom"

const DirectorContainer = () => {
  return (
    <>
      <NavBar />
      <main>
        <h1>Welcome to the Director's Directory!</h1>
        <Outlet />
      </main>
    </>
  )
}

export default DirectorContainer
