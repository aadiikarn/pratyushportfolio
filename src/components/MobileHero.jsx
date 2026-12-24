import { motion } from 'framer-motion'
import { ArrowUpRight, ArrowRight, ChevronsDown } from 'lucide-react'
import './MobileHero.css'

const rise = delay => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { type: 'spring', stiffness: 160, damping: 14, delay }
})

export default function MobileHero() {
  return (
    <section className="mhero md:hidden">
      <motion.div
        className="mhero-photo"
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <img src="/profile.jpg" alt="Pratyush Kumar" />
      </motion.div>

      <h1 className="mhero-title font-display">
        <motion.span {...rise(0.1)}>HEY</motion.span>
        <motion.span {...rise(0.2)}>I AM</motion.span>
        <motion.span {...rise(0.3)} className="mhero-outline">
          PRATYUSH
        </motion.span>
      </h1>

      <div className="mhero-scroll">
        <span>Scroll</span>
        <ChevronsDown size={16} />
      </div>

      <motion.div className="mhero-bottom" {...rise(0.45)}>
        <p>
          B.Tech CSE student and <b>Full Stack Developer</b> dedicated to the{' '}
          <b>craft</b> of building <b>MERN</b> web experiences.
        </p>

        <div className="mhero-actions">
          <a href="#work" className="lime-glass">
            View My Work <ArrowUpRight size={17} />
          </a>
          <a href="#contact" className="glass-button">
            Let's Talk <ArrowRight size={16} />
          </a>
        </div>
      </motion.div>
    </section>
  )
}