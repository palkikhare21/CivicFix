import './style/Contact.css'
import { Link } from 'react-router-dom'

// put your real email here
const EMAIL = 'your-email@example.com'

const Contact = () => {
  const sendMessage = (e) => {
    e.preventDefault()
    const data = new FormData(e.target)
    const body = `${data.get('message')}\n\nFrom: ${data.get('name')} (${data.get('email')})`
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(data.get('subject'))}&body=${encodeURIComponent(body)}`
  }

  return (
    <div className="contact">
      <section className="contact-hero">
        <span>CONTACT</span>
        <h1>Let's make things better, together.</h1>
        <p>Questions, feedback or ideas? We're listening.</p>
      </section>

      <section className="contact-main">
        <div>
          <h2>Get in touch</h2>
          <p>CivicFix helps people report local problems and follow their progress.</p>
          <div className="info"><h3>Email support</h3><p>For questions about CivicFix.</p><a href={`mailto:${EMAIL}`}>{EMAIL}</a></div>
          <div className="info"><h3>Feedback</h3><p>Help us improve the platform.</p></div>
          <div className="info"><h3>Response time</h3><p>We'll aim to respond as soon as possible.</p></div>
        </div>

        <form onSubmit={sendMessage}>
          <h2>Send a message</h2>
          <p>Tell us how we can help.</p>
          <label>Your name<input name="name" required /></label>
          <label>Email address<input name="email" type="email" required /></label>
          <label>What is this about?<input name="subject" required /></label>
          <label>Write your message<textarea name="message" rows="5" required /></label>
          <button type="submit">Send message ↗</button>
          <small>This opens your email app with the message ready. Press send there.</small>
        </form>
      </section>

      <section className="faq">
        <h2>Questions people ask</h2>
        <details><summary>How do I report a problem?</summary><p>Use the Report Issue button at the top of the page.</p></details>
        <details><summary>Is this form for reporting issues?</summary><p>No, it is for questions and feedback about CivicFix.</p></details>
        <details><summary>What happens after I send a message?</summary><p>It reaches us by email, and we reply to your email address.</p></details>
      </section>

      <section className="contact-cta">
        <h2>Your neighbourhood needs you.</h2>
        <Link to="/signup">Join the community</Link>
      </section>
    </div>
  )
}

export default Contact