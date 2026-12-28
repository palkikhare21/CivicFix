
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './style/login.css'
import loginImage from '../../assets/login.png'
import apiRequest from '../../services/api'

const Login = () => {
  const navigate = useNavigate()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e) => {
    
    e.preventDefault()

    setError('')
    setLoading(true)

    try {
      const data = await apiRequest('/users/login/', {
        method: 'POST',
        body: JSON.stringify({
          username,
          password
        })
      })

      // Save JWT tokens
      // Save JWT tokens
localStorage.setItem('access', data.access)
localStorage.setItem('refresh', data.refresh)

// Update Navbar login status
window.dispatchEvent(new Event('authChanged'))

// Open Citizen Dashboard
navigate('/dashboard')

      // Login successful
      navigate('/')

    } catch (err) {
      setError(err.message || 'Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">

      {/* left side */}
      <div className="login-left">
        <h1>Together, Let's Build a Better City.</h1>
        <span>Your voice can make a difference.</span>

        <p>
          Report local problems, connect with your community,
          and help make your neighbourhood cleaner, safer and better.
        </p>

        <img
          src={loginImage}
          alt="City buildings, trees and a location pin"
        />

        <h2>Your City. Your Voice. Your CivicFix.</h2>
      </div>

      {/* right side */}
      <div className="login-right">
        <div className="login-box">

          <p className="login-logo">CivicFix</p>

          <h1>Welcome Back!</h1>

          <p className="login-sub">
            Log in to your CivicFix account and stay connected with your community.
          </p>

          <form onSubmit={handleLogin}>

            <label htmlFor="username">Username</label>

            <input
              id="username"
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />

            <label htmlFor="password">Password</label>

            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <div className="login-row">
              <label className="remember">
                <input type="checkbox" />
                Remember me
              </label>

              <Link to="/forgot-password">
                Forgot Password?
              </Link>
            </div>

            {error && (
              <p style={{ color: 'red' }}>
                {error}
              </p>
            )}

            <button type="submit" disabled={loading}>
              {loading ? 'Logging in...' : 'Login'}
            </button>

            <p className="signup">
              Don't have an account? <Link to="/signup">Sign Up</Link>
            </p>

          </form>
        </div>
      </div>
    </div>
  )
}

export default Login

















// import './style/login.css'
// import loginImage from '../../assets/login.png'
// import { Link } from 'react-router-dom'

// const Login = () => {
//   return (
//     <div className="login-page">
//       {/* left side */}
//       <div className="login-left">
//         <h1>Together, Let's Build a Better City.</h1>
//         <span>Your voice can make a difference.</span>
//         <p>Report local problems, connect with your community, and help make your neighbourhood cleaner, safer and better.</p>
//         <img src={loginImage} alt="City buildings, trees and a location pin" />
//         <h2>Your City. Your Voice. Your CivicFix.</h2>
//       </div>

//       {/* right side */}
//       <div className="login-right">
//         <div className="login-box">
//           <p className="login-logo">CivicFix</p>
//           <h1>Welcome Back!</h1>
//           <p className="login-sub">Log in to your CivicFix account and stay connected with your community.</p>

//           <form onSubmit={(e) => e.preventDefault()}>
//             <label htmlFor="email">Email Address</label>
//             <input id="email" type="email" placeholder="Enter your email address" />

//             <label htmlFor="password">Password</label>
//             <input id="password" type="password" placeholder="Enter your password" />

//             <div className="login-row">
//               <label className="remember"><input type="checkbox" /> Remember me</label>
//               <Link to="/forgot-password">Forgot Password?</Link>
//             </div>

//             <button type="submit">Login</button>
//             <p className="signup">Don't have an account? <Link to="/signup">Sign Up</Link></p>
//           </form>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Login