
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, ArrowRight } from 'lucide-react'

const roles = [
  'Creative Problem Solver',
  'Full Stack Developer',
  'Technology Enthusiast',
  'MERN Stack Developer',
  'Digital Experience Creator',
  'Turning Ideas Into Reality'
]

const skills = [
  'React.js',
  'JavaScript',
  'Node.js',
  'Express.js',
  'MongoDB',
  'HTML5',
  'CSS3',
  'Core Java',
  'REST APIs',
  'Git & GitHub',
  'Data Structures',
  'DBMS',
  'Operating Systems',
  'Computer Networks',
  'Problem Solving'
]

function ProfilePhoto() {
  return (
    <div className="relative w-full h-full overflow-hidden rounded-[30px] md:rounded-[38px]">
      <motion.img
        src="/profile.jpg"
        alt="Pratyush Kumar"
        initial={{ scale: 1.04 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.04 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/20 via-transparent to-white/[0.04]" />
    </div>
  )
}

function TypewriterRole({ text }) {
  const [displayedText, setDisplayedText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    let timeout

    if (!deleting && displayedText.length < text.length) {
      timeout = setTimeout(() => {
        setDisplayedText(text.slice(0, displayedText.length + 1))
      }, 65)
    } else if (!deleting && displayedText.length === text.length) {
      timeout = setTimeout(() => setDeleting(true), 1800)
    } else if (deleting && displayedText.length > 0) {
      timeout = setTimeout(() => {
        setDisplayedText(text.slice(0, displayedText.length - 1))
      }, 30)
    } else if (deleting && displayedText.length === 0) {
      setDeleting(false)
    }

    return () => clearTimeout(timeout)
  }, [displayedText, deleting, text])

  return (
    <span className="inline-flex items-center">
      {displayedText}
      <motion.span
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 0.8, repeat: Infinity }}
        className="accent ml-1"
      >
        |
      </motion.span>
    </span>
  )
}

function SkillsMarquee() {
  return (
    <div className="relative md:absolute md:bottom-6 md:left-[7%] md:right-[7%] w-full overflow-hidden border-y border-white/10 py-3 md:py-5 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <motion.div
        className="flex w-max"
        animate={{ x: ['0%', '-50%'] }}
        transition={{
          duration: 60,
          ease: 'linear',
          repeat: Infinity
        }}
      >
        {[0, 1].map((repeatIndex) => (
          <div
            key={repeatIndex}
            className="flex shrink-0 items-center"
            aria-hidden={repeatIndex === 1}
          >
            {skills.map((skill) => (
              <div
                key={`${repeatIndex}-${skill}`}
                className="flex shrink-0 items-center gap-5 md:gap-8 pr-5 md:pr-8"
              >
                <span className="font-display text-xs md:text-lg font-medium whitespace-nowrap text-white/55">
                  {skill}
                </span>
                <span className="w-1.5 h-1.5 shrink-0 rounded-full bg-[#C9FF5C]/70" />
              </div>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  )
}

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex(prev => (prev + 1) % roles.length)
    }, 6500)

    return () => clearInterval(interval)
  }, [])

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden flex flex-col justify-center pt-28 pb-8 md:pt-32 md:pb-36"
    >
      <div className="absolute top-[5%] left-[-10%] w-[350px] h-[350px] md:w-[550px] md:h-[550px] bg-[#C9FF5C]/[.05] blur-[110px] md:blur-[140px] rounded-full pointer-events-none" />

      <div className="absolute bottom-[20%] right-[-20%] w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-white/[.025] blur-[100px] md:blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-[1600px] w-full mx-auto px-5 sm:px-8 md:px-[7%] grid lg:grid-cols-[1.15fr_.85fr] items-center gap-9 md:gap-12">

        <motion.div
          initial={{ opacity: 0, x: -35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 min-w-0"
        >
          <div className="liquid-glass inline-flex items-center gap-2.5 md:gap-3 px-4 py-2.5 md:px-5 md:py-3 rounded-full mb-7 md:mb-10">
            <span className="w-2 h-2 rounded-full bg-[#C9FF5C] animate-pulse" />
            <span className="text-[10px] md:text-xs text-white/65">
              Open to New Opportunities
            </span>
          </div>

          <h1 className="font-display font-bold text-[clamp(3.35rem,12vw,7.5rem)] md:text-[clamp(3.5rem,7.5vw,7.5rem)] leading-[.94] tracking-[-.075em]">
            Hi, I'm
            <br />
            <span className="accent">
              Pratyush Kumar
            </span>
          </h1>

          <div className="min-h-[62px] md:min-h-[85px] flex items-center mt-4 md:mt-5 overflow-hidden w-full">
            <AnimatePresence mode="wait" initial={false}>
              <motion.h2
                key={roleIndex}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="font-display text-lg sm:text-xl md:text-4xl font-medium tracking-tight text-white"
              >
                <TypewriterRole text={roles[roleIndex]} />
              </motion.h2>
            </AnimatePresence>
          </div>

          <p className="text-white/50 text-sm md:text-base leading-7 md:leading-8 max-w-[510px] mt-2 md:mt-3">
            <span className="block">
              Passionate about building modern digital experiences.
            </span>
            <span className="block">
              Exploring MERN Stack through creativity and learning.
            </span>
          </p>

          <div className="flex flex-wrap items-center gap-3 md:gap-4 mt-7 md:mt-9">
            <a
              href="#work"
              className="lime-glass rounded-full px-5 py-3.5 md:px-7 md:py-4 text-xs md:text-sm font-semibold flex items-center gap-2 md:gap-3 transition-transform duration-300 active:scale-95"
            >
              View My Work
              <ArrowUpRight size={17} />
            </a>

            <a
              href="#contact"
              className="glass-button rounded-full px-5 py-3.5 md:px-7 md:py-4 text-xs md:text-sm font-medium flex items-center gap-2 md:gap-3 transition-transform duration-300 active:scale-95"
            >
              Let's Talk
              <ArrowRight size={16} />
            </a>
          </div>

          <div className="hidden md:flex items-center gap-3 mt-12 text-xs text-white/30">
            <span className="w-8 h-px bg-white/20" />
            Scroll to explore
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 30 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1.2 }}
          className="relative flex items-center justify-center lg:-translate-y-8"
        >
          <div className="liquid-glass glass-reflection relative w-full max-w-[480px] aspect-[1.05] sm:aspect-[1.2] lg:aspect-[.92] rounded-[32px] md:rounded-[40px] overflow-hidden bg-[#111] p-1">
            <ProfilePhoto />
          </div>
        </motion.div>

      </div>

      <div className="relative z-10 mt-8 md:mt-0 md:absolute md:bottom-0 md:left-0 md:right-0">
        <SkillsMarquee />
      </div>
    </section>
  )
}
