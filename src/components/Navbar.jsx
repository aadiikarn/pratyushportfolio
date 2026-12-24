import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FileText,
  Home,
  UserRound,
  Layers,
  BriefcaseBusiness,
  GraduationCap,
  Mail,
  ChevronUp,
  Code
} from 'lucide-react'

const links = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Expertise', href: '#expertise' },
  { name: 'Projects', href: '#work' },
  { name: 'Experience', href: '#experience' },
  { name: 'Education', href: '#education' },
  { name: 'Contact', href: '#contact' }
]

const dockItems = [
  { name: 'Home', href: '#home', icon: Home },
  { name: 'About', href: '#about', icon: UserRound },
  { name: 'Projects', href: '#work', icon: Layers },
  { name: 'More', icon: ChevronUp },
  { name: 'Contact', href: '#contact', icon: Mail }
]

const moreItems = [
  { name: 'Expertise', href: '#expertise', icon: Code },
  { name: 'Experience', href: '#experience', icon: BriefcaseBusiness },
  { name: 'Education', href: '#education', icon: GraduationCap }
]

function ProfileIdenticon() {
  const pattern = [
    [1, 0, 1],
    [1, 1, 0],
    [0, 1, 1]
  ]

  return (
    <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
      <rect width="48" height="48" rx="24" fill="#171717" />

      {pattern.map((row, y) =>
        row.map((cell, x) =>
          cell ? (
            <rect
              key={`${x}-${y}`}
              x={8 + x * 11}
              y={8 + y * 11}
              width="10"
              height="10"
              rx="2"
              fill="#C9FF5C"
            />
          ) : null
        )
      )}

      {pattern.map((row, y) =>
        row.map((cell, x) =>
          cell ? (
            <rect
              key={`mirror-${x}-${y}`}
              x={30 - x * 11}
              y={8 + y * 11}
              width="10"
              height="10"
              rx="2"
              fill="#C9FF5C"
              opacity=".75"
            />
          ) : null
        )
      )}
    </svg>
  )
}

export default function Navbar() {
  const [active, setActive] = useState('Home')
  const [scrolled, setScrolled] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  // keeps the highlight from jumping between sections while a click scroll runs
  const scrollLock = useRef(false)
  const lockTimer = useRef(null)
  const scrollTimer = useRef(null)

  const releaseLockAfter = ms => {
    clearTimeout(lockTimer.current)
    lockTimer.current = setTimeout(() => {
      scrollLock.current = false
    }, ms)
  }

  useEffect(() => {
    let ticking = false

    const updateNavbar = () => {
      setScrolled(window.scrollY > 60)
    }

    const updateActiveSection = () => {
      const detectionPoint = 150
      let currentSection = 'Home'

      links.forEach(link => {
        const section = document.querySelector(link.href)
        if (!section) return

        if (section.getBoundingClientRect().top <= detectionPoint) {
          currentSection = link.name
        }
      })

      setActive(currentSection)
    }

    const handleScroll = () => {
      updateNavbar()

      if (scrollLock.current) {
        releaseLockAfter(150)
        return
      }

      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateActiveSection()
          ticking = false
        })
        ticking = true
      }
    }

    updateNavbar()
    updateActiveSection()

    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', updateActiveSection)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', updateActiveSection)
      clearTimeout(lockTimer.current)
      clearTimeout(scrollTimer.current)
    }
  }, [])

  const handleNavigation = name => {
    scrollLock.current = true
    releaseLockAfter(1000)
    setActive(name)
    setMoreOpen(false)
  }

  // mobile More menu: close the menu first, then scroll to the section
  const handleMoreNavigation = (event, item) => {
    event.preventDefault()
    handleNavigation(item.name)

    clearTimeout(scrollTimer.current)
    scrollTimer.current = setTimeout(() => {
      const section = document.querySelector(item.href)
      if (!section) {
        console.warn(`Section ${item.href} not found`)
        return
      }

      scrollLock.current = true
      releaseLockAfter(1000)

      const top = section.getBoundingClientRect().top + window.scrollY - 16
      window.scrollTo({ top, behavior: 'smooth' })
    }, 350)
  }

  const moreActive = moreItems.some(item => item.name === active)
  const activeIndex =
    moreOpen || moreActive
      ? dockItems.findIndex(item => item.name === 'More')
      : Math.max(0, dockItems.findIndex(item => item.name === active))

  return (
    <header className="fixed top-0 left-0 w-full z-50 px-4 md:px-[3%] pt-4 md:pt-5 pointer-events-none">
      <nav
        className={`relative max-w-[1500px] mx-auto min-h-[48px] md:min-h-[60px] flex items-center justify-between gap-4 transition-all duration-300 ${
          scrolled ? 'max-md:-translate-y-24 max-md:opacity-0 max-md:invisible' : ''
        }`}
      >
        <div className="flex-1 min-w-0 flex justify-start">
          {/* Desktop logo (hides on scroll) */}
          <AnimatePresence>
            {!scrolled && (
              <motion.a
                href="#home"
                initial={{ opacity: 0, x: -35, filter: 'blur(8px)' }}
                animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, x: -45, filter: 'blur(8px)' }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
                onClick={() => handleNavigation('Home')}
                className="hidden md:flex items-center gap-3 shrink-0 pointer-events-auto group"
                aria-label="Go to Home"
              >
                <div className="relative w-11 h-11 rounded-full overflow-hidden border border-white/15 bg-[#171717] shadow-[0_0_20px_rgba(201,255,92,0.08)] transition-all duration-300 group-hover:border-[#C9FF5C]/60 group-hover:shadow-[0_0_25px_rgba(201,255,92,0.2)] group-hover:scale-105">
                  <ProfileIdenticon />
                </div>

                <span className="font-display font-semibold text-sm tracking-tight text-white whitespace-nowrap transition-colors duration-300 group-hover:text-[#C9FF5C]">
                  PRATYUSH KUMAR
                </span>
              </motion.a>
            )}
          </AnimatePresence>

          {/* Mobile logo */}
          <a
            href="#home"
            onClick={() => handleNavigation('Home')}
            className="md:hidden flex items-center gap-2 pointer-events-auto group"
            aria-label="Go to Home"
          >
            <div className="relative w-9 h-9 rounded-full overflow-hidden border border-white/15 bg-[#171717]">
              <ProfileIdenticon />
            </div>
            <span className="font-display font-semibold text-[11px] tracking-tight text-white whitespace-nowrap group-hover:text-[#C9FF5C] transition-colors">
              PRATYUSH KUMAR
            </span>
          </a>
        </div>

        {/* Desktop navigation */}
        <div className="desktop-liquid-nav shrink-0 hidden md:block">
          <div className="liquid-nav">
            <div className="liquid-nav-inner">
              {links.map(link => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => handleNavigation(link.name)}
                  className={`liquid-nav-link ${
                    active === link.name ? 'active' : ''
                  }`}
                >
                  {active === link.name && (
                    <motion.span
                      layoutId="nav-active-glass"
                      className="nav-active-glass"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex-1 min-w-0 flex justify-end">
          <a
            href="#resume"
            aria-label="View Resume"
            className="glass-button rounded-full p-2.5 md:px-5 md:py-3 flex items-center gap-2 text-xs font-semibold shrink-0 pointer-events-auto transition-transform duration-300 active:scale-95"
          >
            <span className="hidden lg:inline">Resume</span>
            <FileText size={17} />
          </a>
        </div>
      </nav>

      {/* Mobile bottom dock */}
      <div className="lg:hidden fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] left-0 right-0 z-[60] px-4 pointer-events-none">
        <AnimatePresence>
          {moreOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/30 pointer-events-auto"
              onClick={() => setMoreOpen(false)}
            />
          )}
        </AnimatePresence>

        {/* Single liquid glass dock that extends upwards */}
        <div className="relative max-w-[390px] mx-auto overflow-hidden p-2 rounded-[34px] border border-white/[0.18] bg-gradient-to-br from-white/[0.14] via-[#171A14]/85 to-white/[0.08] backdrop-blur-2xl shadow-[0_10px_40px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.25),inset_0_-1px_1px_rgba(255,255,255,0.08)] pointer-events-auto">
          <AnimatePresence initial={false}>
            {moreOpen && (
              <motion.div
                key="more-row"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 32 }}
                className="overflow-hidden"
              >
                <div className="flex items-center gap-1 pb-2 mb-2 border-b border-white/[0.1]">
                  {moreItems.map((item, index) => {
                    const Icon = item.icon
                    const isActive = active === item.name

                    return (
                      <motion.a
                        key={item.name}
                        href={item.href}
                        onClick={event => handleMoreNavigation(event, item)}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.05 * index }}
                        whileTap={{ scale: 0.92 }}
                        className={`relative flex-1 min-w-0 flex flex-col items-center justify-center gap-1 py-2.5 rounded-full border ${
                          isActive
                            ? 'text-[#C4F56A] bg-[#C4F56A]/[0.12] border-[#C4F56A]/20'
                            : 'text-white/65 bg-white/[0.05] border-white/[0.1]'
                        }`}
                      >
                        <Icon size={19} strokeWidth={isActive ? 2.4 : 1.8} />
                        <span className="text-[9px] font-medium">{item.name}</span>
                      </motion.a>
                    )
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="relative grid grid-cols-5">
            {/* Sliding liquid highlight */}
            <motion.span
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-1/5 px-0.5 pointer-events-none"
              initial={false}
              animate={{ x: `${activeIndex * 100}%` }}
              transition={{ type: 'spring', stiffness: 380, damping: 30, mass: 0.9 }}
            >
              <motion.span
                key={activeIndex}
                className="block h-full rounded-full bg-[#C4F56A]/[0.14] border border-[#C4F56A]/25 shadow-[inset_0_1px_1px_rgba(255,255,255,0.22),0_0_18px_rgba(196,245,106,0.12)]"
                animate={{ scaleX: [1, 1.28, 0.95, 1], scaleY: [1, 0.86, 1.04, 1] }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
              />
            </motion.span>

            {dockItems.map((item, index) => {
              const Icon = item.icon
              const isMore = item.name === 'More'
              const isActive = index === activeIndex
              const Tag = isMore ? 'button' : 'a'

              return (
                <Tag
                  key={item.name}
                  {...(isMore
                    ? { type: 'button', 'aria-expanded': moreOpen }
                    : { href: item.href })}
                  onClick={() =>
                    isMore
                      ? setMoreOpen(prev => !prev)
                      : handleNavigation(item.name)
                  }
                  className={`relative z-10 min-w-0 flex flex-col items-center justify-center gap-1 py-2 rounded-full transition-colors duration-300 ${
                    isActive ? 'text-[#C4F56A]' : 'text-white/55'
                  }`}
                  aria-label={item.name}
                >
                  <motion.span
                    className="flex"
                    animate={{
                      y: isActive ? -1 : 0,
                      scale: isActive ? 1.15 : 1,
                      rotate: isMore && moreOpen ? 180 : 0
                    }}
                    transition={{ type: 'spring', stiffness: 400, damping: 18 }}
                  >
                    <Icon size={19} strokeWidth={isActive ? 2.4 : 1.8} />
                  </motion.span>
                  <span className="text-[9px] font-medium">{item.name}</span>
                </Tag>
              )
            })}
          </div>
        </div>
      </div>
    </header>
  )
}