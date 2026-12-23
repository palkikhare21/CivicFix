import './style/login.css'
import loginImage from '../../assets/login.png'
import { Link } from 'react-router-dom'

const Login = () => {
  return (
    <div className="login-page">
      {/* left side */}
      <div className="login-left">
        <h1>Together, Let's Build a Better City.</h1>
        <span>Your voice can make a difference.</span>
        <p>Report local problems, connect with your community, and help make your neighbourhood cleaner, safer and better.</p>
        <img src={loginImage} alt="City buildings, trees and a location pin" />
        <h2>Your City. Your Voice. Your CivicFix.</h2>
      </div>

      {/* right side */}
      <div className="login-right">
        <div className="login-box">
          <p className="login-logo">CivicFix</p>
          <h1>Welcome Back!</h1>
          <p className="login-sub">Log in to your CivicFix account and stay connected with your community.</p>

          <form onSubmit={(e) => e.preventDefault()}>
            <label htmlFor="email">Email Address</label>
            <input id="email" type="email" placeholder="Enter your email address" />

            <label htmlFor="password">Password</label>
            <input id="password" type="password" placeholder="Enter your password" />

            <div className="login-row">
              <label className="remember"><input type="checkbox" /> Remember me</label>
              <Link to="/forgot-password">Forgot Password?</Link>
            </div>

            <button type="submit">Login</button>
            <p className="signup">Don't have an account? <Link to="/signup">Sign Up</Link></p>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Login