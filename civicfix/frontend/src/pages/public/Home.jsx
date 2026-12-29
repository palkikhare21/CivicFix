import './style/Home.css'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import IssueCard from '../../components/IssueCard'
import StepCard from '../../components/StepCard'
import heroImage from '../../assets/landingpage/hero.png'
import roadImage from '../../assets/landingpage/road.png'
import garbageImage from '../../assets/landingpage/garbage.png'
import streetImage from '../../assets/landingpage/street.png'
import drainageImage from '../../assets/landingpage/drainage.png'
import communityImage from '../../assets/landingpage/civiv.png'
import repairImage from '../../assets/landingpage/repair.png'
import collectionImage from '../../assets/landingpage/collection.png'

const MotionLink = motion.create(Link)

const EASE_OUT = [0.22, 1, 0.36, 1]

const revealProps = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.55, ease: EASE_OUT },
}

const buttonInteraction = {
  whileHover: { y: -2, scale: 1.02 },
  whileTap: { scale: 0.97 },
  transition: { type: 'spring', stiffness: 400, damping: 24 },
}

const HERO_STATS = [
  { value: '24/7', label: 'Reporting Access' },
  { value: '3 Steps', label: 'Simple Process' },
  { value: '1 Goal', label: 'Better Cities' },
]

const ISSUES = [
  {
    image: roadImage,
    alt: 'Damaged road with potholes',
    title: 'Road Damage',
    description: 'Report potholes and unsafe roads.',
  },
  {
    image: garbageImage,
    alt: 'Overflowing garbage bins',
    title: 'Garbage Issues',
    description: 'Help keep your neighbourhood clean.',
  },
  {
    image: streetImage,
    alt: 'Broken streetlight',
    title: 'Broken Streetlights',
    description: 'Report dark and unsafe streets.',
  },
  {
    image: drainageImage,
    alt: 'Waterlogging and drainage issue',
    title: 'Drainage Problems',
    description: 'Report blocked drains and waterlogging.',
  },
]

const STEPS = [
  {
    icon: '📸',
    number: '01',
    title: 'Report an Issue',
    description:
      'Take a picture, select the issue category and describe the problem.',
  },
  {
    icon: '📋',
    number: '02',
    title: 'Authorities Take Action',
    description:
      'Your complaint is reviewed and assigned to the responsible department.',
  },
  {
    icon: '✅',
    number: '03',
    title: 'Track the Resolution',
    description:
      'Follow your complaint status and stay updated until the issue is resolved.',
  },
]

const WHY_POINTS = [
  '✓ Easy complaint reporting',
  '✓ Transparent complaint tracking',
  '✓ Direct connection with departments',
  '✓ Community participation',
]

const UPDATES = [
  {
    image: repairImage,
    alt: 'Road repair work',
    status: 'Resolved',
    statusClass: 'resolved',
    title: 'Road Repair',
    description: 'A reported road damage issue has been successfully repaired.',
  },
  {
    image: collectionImage,
    alt: 'Municipal garbage collection',
    status: 'In Progress',
    statusClass: 'progress',
    title: 'Garbage Collection',
    description:
      'The sanitation department is working on the reported garbage issue.',
  },
]

const IMPACT_STATS = [
  { value: '24/7', label: 'Report Anytime' },
  { value: '3 Steps', label: 'Simple Process' },
  { value: '100%', label: 'Community Focused' },
]

const Home = () => {
  return (
    <div className="home">

      {/* SECTION 1 - HERO */}

      <section className="hero-section">

        <div className="hero-content">

          <motion.span
            className="eyebrow"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
          >
            ✦ A BETTER CITY STARTS WITH YOU
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT }}
          >
            Fix Your City,
            <br />
            One Click at a Time.
          </motion.h1>

          <motion.p
            className="hero-para"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: EASE_OUT }}
          >
            Report civic problems. Connect with authorities.
            Track real progress. Together, let's build cleaner,
            safer and better neighbourhoods.
          </motion.p>

          <motion.div
            className="buttons"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: EASE_OUT }}
          >
            <MotionLink to="/report" className="primary-btn" {...buttonInteraction}>
              Report an Issue →
            </MotionLink>

            <MotionLink to="/about" className="secondary-btn" {...buttonInteraction}>
              Explore CivicFix
            </MotionLink>
            <MotionLink to="/contact" className="secondary-btn" {...buttonInteraction}>
              Contact Us
            </MotionLink>
          </motion.div>

          <motion.div
            className="hero-stats"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32, ease: EASE_OUT }}
          >
            {HERO_STATS.map((stat) => (
              <div key={stat.label}>
                <h3>{stat.value}</h3>
                <p>{stat.label}</p>
              </div>
            ))}
          </motion.div>

        </div>

        <motion.div
          className="hero-image"
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.15, ease: EASE_OUT }}
        >
          <img
            src={heroImage}
            alt="City maintenance and urban development"
          />
        </motion.div>

      </section>


      {/* SECTION 2 - PROBLEMS WE SOLVE */}

      <section className="problems-section">

        <motion.div className="section-heading" {...revealProps}>

          <span className="eyebrow">
            02 — THE PROBLEMS WE SOLVE
          </span>

          <h2>Small Problems. Big Impact.</h2>

          <p>
            Broken roads, overflowing garbage and damaged
            streetlights affect our everyday lives.
            CivicFix gives you a simple way to report them.
          </p>

        </motion.div>

        <div className="problems-grid">
          {ISSUES.map((issue, index) => (
            <IssueCard key={issue.title} {...issue} index={index} />
          ))}
        </div>

      </section>


      {/* SECTION 3 - HOW IT WORKS */}

      <section className="how-section">

        <motion.div className="section-heading" {...revealProps}>

          <span className="eyebrow">
            03 — HOW IT WORKS
          </span>

          <h2>Making Your City Better Is Simple.</h2>

          <p>
            Three simple steps can make a real difference
            in your neighbourhood.
          </p>

        </motion.div>

        <div className="steps-grid">
          {STEPS.map((step, index) => (
            <StepCard key={step.number} {...step} index={index} />
          ))}
        </div>

      </section>


      {/* SECTION 4 - WHY CIVICFIX */}

      <section className="why-section">

        <motion.div
          className="why-image"
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
        >
          <img
            src={communityImage}
            alt="Community members working together"
          />
        </motion.div>

        <motion.div
          className="why-content"
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
        >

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
            {WHY_POINTS.map((point, index) => (
              <motion.li
                key={point}
                initial={{ opacity: 0, x: 12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: 0.1 + index * 0.06,
                  ease: EASE_OUT,
                }}
              >
                {point}
              </motion.li>
            ))}
          </ul>

          <MotionLink to="/about" className="primary-btn" {...buttonInteraction}>
            Discover CivicFix →
          </MotionLink>

        </motion.div>

      </section>


      {/* SECTION 5 - COMMUNITY UPDATES */}

      <section className="updates-section">

        <motion.div className="section-heading" {...revealProps}>

          <span className="eyebrow">
            05 — COMMUNITY UPDATES
          </span>

          <h2>See The Change Happening Around You.</h2>

          <p>
            Stay informed about reported issues and
            their progress in the community.
          </p>

        </motion.div>

        <div className="updates-grid">
          {UPDATES.map((update, index) => (
            <motion.article
              key={update.title}
              className="update-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: EASE_OUT,
              }}
              whileHover={{
                y: -6,
                transition: { type: 'spring', stiffness: 320, damping: 24 },
              }}
              whileTap={{ scale: 0.99 }}
            >
              <img src={update.image} alt={update.alt} />

              <div className="update-info">
                <span className={`status ${update.statusClass}`}>
                  {update.status}
                </span>

                <h3>{update.title}</h3>

                <p>{update.description}</p>
              </div>
            </motion.article>
          ))}
        </div>

      </section>


      {/* SECTION 6 - COMMUNITY IMPACT */}

      <section className="impact-section">

        <motion.div {...revealProps}>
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
        </motion.div>

        <div className="impact-grid">
          {IMPACT_STATS.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: EASE_OUT,
              }}
            >
              <h3>{stat.value}</h3>
              <span>{stat.label}</span>
            </motion.div>
          ))}
        </div>

      </section>


      {/* SECTION 7 - FINAL CTA */}

      <motion.section className="cta-section" {...revealProps}>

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

        <MotionLink to="/report" className="primary-btn" {...buttonInteraction}>
          Report an Issue →
        </MotionLink>

      </motion.section>

    </div>
  )
}

export default Home
