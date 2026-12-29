import { motion } from 'motion/react'

const EASE_OUT = [0.22, 1, 0.36, 1]

const StepCard = ({ icon, number, title, description, index = 0 }) => {
  return (
    <motion.article
      className="step-card"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        ease: EASE_OUT,
      }}
      whileHover={{
        y: -8,
        transition: { type: 'spring', stiffness: 320, damping: 24 },
      }}
      whileTap={{ scale: 0.985 }}
    >
      <div className="step-icon" aria-hidden="true">
        {icon}
      </div>
      <span className="step-number">{number}</span>
      <h3>{title}</h3>
      <p>{description}</p>
    </motion.article>
  )
}

export default StepCard
