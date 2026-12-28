
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './style/Navbar.css'

const Navbar = () => {
  const navigate = useNavigate()

  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem('access')
  )

  useEffect(() => {
    const updateLoginStatus = () => {
      setIsLoggedIn(!!localStorage.getItem('access'))
    }

    window.addEventListener('authChanged', updateLoginStatus)

    return () => {
      window.removeEventListener('authChanged', updateLoginStatus)
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('access')
    localStorage.removeItem('refresh')
    setIsLoggedIn(false)
    navigate('/login')
  }

  return (
    <nav className="navbar">
      <Link to="/" className="logo">CIVICFIX</Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>

        {!isLoggedIn ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup" className="report-btn">Sign Up</Link>
          </>
        ) : (
          <button onClick={handleLogout} className="report-btn">
            Logout
          </button>
        )}

        <Link to="/report" className="report-btn">Report Issue</Link>
      </div>
    </nav>
  )
}

export default Navbar

