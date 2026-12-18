import './App.css'
import { NavLink, Outlet } from 'react-router-dom'  

function App() {
 
  return (
    <>
    <nav>
      <NavLink to = "/" className="a">Harry Potter</NavLink>
      <NavLink to = "/about" className="a">Naruto</NavLink>
      <NavLink to = "/contact" className="a">Dragon Ball</NavLink>
    </nav>
     
    <Outlet/>
    
    </>
  )
}

export default App
