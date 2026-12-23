import './style/About.css'
import { Link } from 'react-router-dom'

// free photos from Wikimedia Commons
const photo = 'https://commons.wikimedia.org/wiki/Special:FilePath/'

const About = () => {
  return (
    <div className="about">
      {/* 1. Hero */}
      <section className="about-hero" style={{ backgroundImage: `linear-gradient(#04261bcc, #04261bcc), url(${photo}Hyderabad_skyline.jpg?width=1600)` }}>
        <span className="tag">ABOUT CIVICFIX</span>
        <h1>Building Better Cities, Together.</h1>
        <p>CivicFix helps people report local problems, follow their progress and make their neighbourhoods better.</p>
        <a href="#mission" className="btn">Explore Our Mission</a>
      </section>

      {/* 2. Who we are */}
      <section className="who">
        <img src={photo + 'Street_in_Hyderabad,_India.JPG'} alt="City workers cleaning a street in Hyderabad" />
        <div>
          <span className="tag">WHO WE ARE</span>
          <h2>A bridge between citizens and authorities</h2>
          <p>CivicFix is an online platform for reporting civic problems in your area.</p>
          <p>We created it because many issues stay unfixed when people don't know where to report them.</p>
          <p>Citizens share the problem and its location, and authorities can use those details to act on it.</p>
        </div>
      </section>

      {/* 3. Mission and vision */}
      <section id="mission" className="tint">
        <h2>Our Mission & Vision</h2>
        <div className="grid two">
          <div className="card"><h3>Our Mission</h3><p>Make reporting civic problems simple and help communities get heard.</p></div>
          <div className="card"><h3>Our Vision</h3><p>Create cleaner, safer and more responsive communities.</p></div>
        </div>
      </section>

      {/* 4. Problems */}
      <section>
        <h2>Problems We're Trying to Solve</h2>
        <div className="grid four">
          <figure><img src={photo + 'Newport_Whitepit_Lane_pot_hole.jpg?width=600'} alt="Pothole in a road" /><figcaption>Damaged Roads</figcaption></figure>
          <figure><img src={photo + 'Littery_street_in_Jaipur.jpg?width=600'} alt="Litter on a street in Jaipur" /><figcaption>Waste Management</figcaption></figure>
          <figure><img src={photo + "Port_d'Andratx_(Mallorca,_Spain),_Street_light_--_2009_--_1550.jpg?width=600"} alt="Street light" /><figcaption>Streetlight Issues</figcaption></figure>
          <figure><img src={photo + 'Bombay_flooded_street.jpg?width=600'} alt="Flooded street in Mumbai" /><figcaption>Drainage Problems</figcaption></figure>
        </div>
      </section>

      {/* 5. Process */}
      <section className="tint">
        <h2>How CivicFix Makes a Difference</h2>
        <div className="grid four">
          <div className="card"><b>01</b><h3>Report an Issue</h3></div>
          <div className="card"><b>02</b><h3>Connect with Authorities</h3></div>
          <div className="card"><b>03</b><h3>Track the Progress</h3></div>
          <div className="card"><b>04</b><h3>Work Towards Resolution</h3></div>
        </div>
      </section>

      {/* 6. Values */}
      <section>
        <h2>Our Core Values</h2>
        <div className="grid four">
          <div className="card"><h3>Community First</h3><p>Every citizen deserves a voice.</p></div>
          <div className="card"><h3>Transparency</h3><p>Keep people informed about progress.</p></div>
          <div className="card"><h3>Accountability</h3><p>Encourage responsible action.</p></div>
          <div className="card"><h3>Collaboration</h3><p>Citizens and authorities working together.</p></div>
        </div>
      </section>

      {/* 7. Call to action */}
      <section className="cta">
        <h2>Your City Needs Your Voice.</h2>
        <p>Be part of a community that cares, reports and works towards a better tomorrow.</p>
        <Link to="/signup" className="btn">Join CivicFix Today →</Link>
      </section>

      <p className="credit">Photos: <a href="https://commons.wikimedia.org">Wikimedia Commons</a> contributors (Creative Commons licences)</p>
    </div>
  )
}

export default About
