import './style/Home.css'
import { Link } from 'react-router-dom'
import heroImage from '../../assets/landingpage/hero.png'
import roadImage from '../../assets/landingpage/road.png'
import garbageImage from '../../assets/landingpage/garbage.png'
import streetImage from '../../assets/landingpage/street.png'
import drainageImage from '../../assets/landingpage/drainage.png'
import communityImage from '../../assets/landingpage/civiv.png'
import repairImage from '../../assets/landingpage/repair.png'
import collectionImage from '../../assets/landingpage/collection.png'

const Home = () => {
  return (
    <div className="home">

      {/* SECTION 1 - HERO */}

      <section className="hero-section">

        <div className="hero-content">

          <span className="eyebrow">
            ✦ A BETTER CITY STARTS WITH YOU
          </span>

          <h1>
            Fix Your City,
            <br />
            One Click at a Time.
          </h1>

          <p className="hero-para">
            Report civic problems. Connect with authorities.
            Track real progress. Together, let's build cleaner,
            safer and better neighbourhoods.
          </p>

          <div className="buttons">
            <Link to="/report" className="primary-btn">
              Report an Issue →
            </Link>

            <Link to="/about" className="secondary-btn">
              Explore CivicFix
            </Link>
            <Link to="/contact" className="secondary-btn">
              Contact Us
            </Link>
          </div>

          <div className="hero-stats">
            <div>
              <h3>24/7</h3>
              <p>Reporting Access</p>
            </div>

            <div>
              <h3>3 Steps</h3>
              <p>Simple Process</p>
            </div>

            <div>
              <h3>1 Goal</h3>
              <p>Better Cities</p>
            </div>
          </div>

        </div>

        <div className="hero-image">
          <img
            src={heroImage}
            alt="City maintenance and urban development"
          />
        </div>

      </section>


      {/* SECTION 2 - PROBLEMS WE SOLVE */}

      <section className="problems-section">

        <div className="section-heading">

          <span className="eyebrow">
            02 — THE PROBLEMS WE SOLVE
          </span>

          <h2>Small Problems. Big Impact.</h2>

          <p>
            Broken roads, overflowing garbage and damaged
            streetlights affect our everyday lives.
            CivicFix gives you a simple way to report them.
          </p>

        </div>

        <div className="problems-grid">

          <div className="problem-card issue-card">
            <img
              src={roadImage}
              alt="Damaged road with potholes"
            />
            <div className="problem-info">
              <h3>Road Damage</h3>
              <p>Report potholes and unsafe roads.</p>
            </div>
          </div>

          <div className="problem-card issue-card">
            <img
              src={garbageImage}
              alt="Overflowing garbage bins"
            />
            <div className="problem-info">
              <h3>Garbage Issues</h3>
              <p>Help keep your neighbourhood clean.</p>
            </div>
          </div>

          <div className="problem-card issue-card">
            <img
              src={streetImage}
              alt="Broken streetlight"
            />
            <div className="problem-info">
              <h3>Broken Streetlights</h3>
              <p>Report dark and unsafe streets.</p>
            </div>
          </div>

          <div className="problem-card issue-card">
            <img
              src={drainageImage}
              alt="Waterlogging and drainage issue"
            />
            <div className="problem-info">
              <h3>Drainage Problems</h3>
              <p>Report blocked drains and waterlogging.</p>
            </div>
          </div>

        </div>

      </section>


      {/* SECTION 3 - HOW IT WORKS */}

      <section className="how-section">

        <div className="section-heading">

          <span className="eyebrow">
            03 — HOW IT WORKS
          </span>

          <h2>Making Your City Better Is Simple.</h2>

          <p>
            Three simple steps can make a real difference
            in your neighbourhood.
          </p>

        </div>

        <div className="steps-grid">

          <div className="step-card">

            <div className="step-icon">📸</div>

            <span className="step-number">01</span>

            <h3>Report an Issue</h3>

            <p>
              Take a picture, select the issue category
              and describe the problem.
            </p>

          </div>

          <div className="step-card">

            <div className="step-icon">📋</div>

            <span className="step-number">02</span>

            <h3>Authorities Take Action</h3>

            <p>
              Your complaint is reviewed and assigned
              to the responsible department.
            </p>

          </div>

          <div className="step-card">

            <div className="step-icon">✅</div>

            <span className="step-number">03</span>

            <h3>Track the Resolution</h3>

            <p>
              Follow your complaint status and stay
              updated until the issue is resolved.
            </p>

          </div>

        </div>

      </section>


      {/* SECTION 4 - WHY CIVICFIX */}

      <section className="why-section">

        <div className="why-image">
          <img
            src={communityImage}
            alt="Community members working together"
          />
        </div>

        <div className="why-content">

          <span className="eyebrow">
            04 — WHY CIVICFIX?
          </span>

          <h2>
            Your Voice Can
            <br />
            Change Your City.
          </h2>

          <p>
            CivicFix connects citizens and municipal
            authorities through one simple platform.
            No more ignoring problems. Report them,
            track them and make a difference.
          </p>

          <ul>
            <li>✓ Easy complaint reporting</li>
            <li>✓ Transparent complaint tracking</li>
            <li>✓ Direct connection with departments</li>
            <li>✓ Community participation</li>
          </ul>

          <Link to="/about" className="primary-btn">
            Discover CivicFix →
          </Link>

        </div>

      </section>


      {/* SECTION 5 - COMMUNITY UPDATES */}

      <section className="updates-section">

        <div className="section-heading">

          <span className="eyebrow">
            05 — COMMUNITY UPDATES
          </span>

          <h2>See The Change Happening Around You.</h2>

          <p>
            Stay informed about reported issues and
            their progress in the community.
          </p>

        </div>

        <div className="updates-grid">

          <div className="update-card">

            <img
              src={repairImage}
              alt="Road repair work"
            />

            <div className="update-info">

              <span className="status resolved">
                Resolved
              </span>

              <h3>Road Repair</h3>

              <p>
                A reported road damage issue has
                been successfully repaired.
              </p>

            </div>

          </div>

          <div className="update-card">

            <img
              src={collectionImage}
              alt="Municipal garbage collection"
            />

            <div className="update-info">

              <span className="status progress">
                In Progress
              </span>

              <h3>Garbage Collection</h3>

              <p>
                The sanitation department is working
                on the reported garbage issue.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* SECTION 6 - COMMUNITY IMPACT */}

      <section className="impact-section">

        <span className="eyebrow">
          06 — COMMUNITY IMPACT
        </span>

        <h2>
          Together, We Can Make
          <br />
          A Difference.
        </h2>

        <p>
          Every report matters. Every action counts.
          Let's work together for better neighbourhoods.
        </p>

        <div className="impact-grid">

          <div>
            <h3>24/7</h3>
            <span>Report Anytime</span>
          </div>

          <div>
            <h3>3 Steps</h3>
            <span>Simple Process</span>
          </div>

          <div>
            <h3>100%</h3>
            <span>Community Focused</span>
          </div>

        </div>

      </section>


      {/* SECTION 7 - FINAL CTA */}

      <section className="cta-section">

        <span className="eyebrow">
          BE THE CHANGE
        </span>

        <h2>
          Your City. Your Voice. Your Responsibility.
        </h2>

        <p>
          See a problem in your neighbourhood?
          Don't ignore it. Report it and help make
          your city a better place to live.
        </p>

        <Link to="/report" className="primary-btn">
          Report an Issue →
        </Link>

      </section>

    </div>
  );
};

export default Home;

