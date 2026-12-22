import './style/Navbar.css'

const Navbar = () => {
  return (
    <nav className="navbar">
      <a href="/" className="logo">CIVICFIX</a>
      <div className="nav-links">
        <a href="/">Home</a>
        <a href="/about">About</a>
        <a href="/contact">Contact</a>
        <a href="/report" className="report-btn">Report Issue</a>
      </div>
    </nav>
  )
}

export default Navbar
