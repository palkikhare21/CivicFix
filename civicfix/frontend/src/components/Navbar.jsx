import './style/Navbar.css'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">CIVICFIX</Link>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/login">Login</Link>
        <Link to="/signup" className="report-btn">Sign Up</Link>
        <Link to="/report" className="report-btn">Report Issue</Link>
      </div>
    </nav>
  )
}

export default Navbar
