import './style/Footer.css'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <div>
      {/*  ·  · Contact ·  · · Social links */}
      <div id='links'>
        <Link to="/">CivicFix</Link>
        <span>·</span>
        <Link to="/about">About</Link>
        <span>·</span>

        <Link to="/contact">Contact</Link>
        <span>·</span>

        <a href="">Privacy Policy</a>
        <span>·</span>

        <a href="">Terms </a>
        <span>·</span>

        <a href="">Social links</a>

      </div>
    </div>
  )
}

export default Footer
