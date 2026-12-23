import { Link } from 'react-router-dom'
import './style/register.css'
import loginImage from '../../assets/login.png'

const Register = () => {
  return (
    <div className="register-page">
      {/* left side */}
      <div className="register-left">
        <span className="register-logo">CivicFix</span>
        <div>
          <img src={loginImage} alt="City buildings, trees and a location pin" />
          <h1>Be Part of the Change!</h1>
          <p>Your city deserves better. Join CivicFix and help make your neighbourhood cleaner, safer and smarter.</p>
        </div>
      </div>

      {/* right side */}
      <div className="register-right">
        <div className="register-box">
          <h1>Create Account</h1>
          <p>Join your community and make a difference.</p>

          <form onSubmit={(e) => e.preventDefault()}>
            <div>
              <label htmlFor="name">Full Name</label>
              <input id="name" type="text" placeholder="Enter your full name" />
            </div>
            <div>
              <label htmlFor="username">Username</label>
              <input id="username" type="text" placeholder="Choose a username" />
            </div>
            <div>
              <label htmlFor="email">Email Address</label>
              <input id="email" type="email" placeholder="Enter your email" />
            </div>
            <div>
              <label htmlFor="phone">Phone Number</label>
              <input id="phone" type="tel" placeholder="Enter your phone number" />
            </div>
            <div>
              <label htmlFor="password">Password</label>
              <input id="password" type="password" placeholder="Create a password" />
            </div>
            <div>
              <label htmlFor="confirm">Confirm Password</label>
              <input id="confirm" type="password" placeholder="Re-enter your password" />
            </div>
            <button type="submit">Create Account</button>
            <p className="login-link">Already have an account? <Link to="/login">Login</Link></p>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Register
