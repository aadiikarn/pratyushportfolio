
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  BriefcaseBusiness,
  GraduationCap,
  Sparkles,
  Code2,
  Terminal,
  Cpu,
  Wifi,
  Database,
  Network
} from 'lucide-react'

const experiences = [
  {
    date: 'Ongoing',
    role: 'MERN Stack Development Intern',
    company: 'WeIntern Pvt. Ltd.',
    description:
      'Currently gaining practical experience in web development through internship-based tasks, working with modern technologies and understanding real-world development workflows.',
    type: 'Internship',
    icon: BriefcaseBusiness,
    backgroundIcon: Code2,
    backgroundLabel: 'FULL STACK DEVELOPMENT',
    visual: 'code',
    current: true
  },
  {
    date: 'June — August 2025',
    role: 'MERN Stack Development Training',
    company: 'INTERN Nexus',
    description:
      'Completed a 45-day development training program focused on the MERN stack, building foundational knowledge of MongoDB, Express.js, React.js and Node.js.',
    type: 'Technical Training',
    icon: GraduationCap,
    backgroundIcon: Terminal,
    backgroundLabel: 'MERN STACK / 45 DAYS',
    visual: 'terminal',
    current: false
  },
  {
    date: 'March 2025',
    role: 'Advanced IoT Systems Workshop',
    company: 'IIT Ropar — AWaDH CPS Lab',
    description:
      'Participated in a two-day hands-on workshop at Khalsa College of Engineering and Technology, Amritsar, exploring advanced IoT systems and related technologies.',
    type: 'Workshop & Certification',
    icon: Sparkles,
    backgroundIcon: Cpu,
    backgroundLabel: 'INTERNET OF THINGS',
    visual: 'iot',
    current: false
  }
]

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16
    }
  }
}

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 35
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1]
    }
  }
}

function CodeBackground() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <div className="absolute right-10 top-5 text-[110px] font-mono font-bold text-[#C4F56A]/[0.035] tracking-[-0.12em] select-none">
        {'</>'}
      </div>

      <div className="absolute right-12 top-12 flex flex-col gap-3 opacity-[0.13]">
        <div className="flex gap-2 items-center">
          <span className="w-2 h-2 rounded-full bg-[#C4F56A]" />
          <span className="w-20 h-[2px] bg-white/30 rounded-full" />
        </div>
        <div className="w-32 h-[2px] bg-white/20 rounded-full ml-4" />
        <div className="w-16 h-[2px] bg-[#C4F56A]/50 rounded-full ml-4" />
        <div className="w-24 h-[2px] bg-white/20 rounded-full ml-4" />
      </div>

      <div className="absolute right-28 bottom-8 w-40 h-40 border border-[#C4F56A]/[0.07] rounded-full" />
      <div className="absolute right-36 bottom-16 w-24 h-24 border border-white/[0.05] rounded-full" />
    </div>
  )
}

function TerminalBackground() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <div className="absolute right-8 top-8 w-56 h-36 rounded-xl border border-[#C4F56A]/[0.10] bg-[#C4F56A]/[0.018] overflow-hidden opacity-70">
        <div className="h-8 border-b border-white/[0.06] flex items-center gap-1.5 px-3">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C4F56A]/50" />
          <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
          <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
          <span className="text-[8px] text-white/20 ml-2 font-mono">
            terminal.js
          </span>
        </div>

        <div className="p-4 font-mono text-[9px] leading-5 space-y-1">
          <p className="text-[#C4F56A]/50">$ npm run dev</p>
          <p className="text-white/20">Starting development server...</p>
          <p className="text-white/30">Connected successfully</p>
          <p className="text-[#C4F56A]/40">Ready to build_</p>
        </div>
      </div>

      <div className="absolute right-16 bottom-[-55px] w-52 h-52 rounded-full border border-white/[0.05]" />
    </div>
  )
}

function IoTBackground() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <div className="absolute right-10 top-5 opacity-[0.14]">
        <svg
          viewBox="0 0 240 180"
          className="w-64 h-48"
          fill="none"
        >
          <path
            d="M120 88 L55 35 M120 88 L190 35 M120 88 L55 145 M120 88 L190 145 M55 35 L190 35 M55 145 L190 145"
            stroke="#C4F56A"
            strokeWidth="1"
            strokeDasharray="4 5"
          />

          <circle cx="120" cy="88" r="22" stroke="#C4F56A" />
          <circle cx="120" cy="88" r="8" fill="#C4F56A" />

          <circle cx="55" cy="35" r="9" stroke="#C4F56A" />
          <circle cx="190" cy="35" r="9" stroke="#C4F56A" />
          <circle cx="55" cy="145" r="9" stroke="#C4F56A" />
          <circle cx="190" cy="145" r="9" stroke="#C4F56A" />

          <circle cx="55" cy="35" r="3" fill="#C4F56A" />
          <circle cx="190" cy="35" r="3" fill="#C4F56A" />
          <circle cx="55" cy="145" r="3" fill="#C4F56A" />
          <circle cx="190" cy="145" r="3" fill="#C4F56A" />
        </svg>
      </div>

      <div className="absolute right-20 bottom-[-65px] w-48 h-48 rounded-full border border-[#C4F56A]/[0.07]" />
      <div className="absolute right-32 bottom-[-35px] w-28 h-28 rounded-full border border-white/[0.05]" />
    </div>
  )
}

function ExperienceBackground({ visual }) {
  if (visual === 'code') return <CodeBackground />
  if (visual === 'terminal') return <TerminalBackground />
  return <IoTBackground />
}

export default function Experience() {
  return (
    <section
      id="experience"
      className="section-padding relative overflow-hidden bg-[#0d0d0d]"
    >
      {/* Background atmosphere */}
      <div className="absolute top-20 right-[-140px] w-[400px] h-[400px] rounded-full bg-[#C4F56A]/[0.035] blur-[140px] pointer-events-none" />

      <div className="absolute bottom-20 left-[-150px] w-[350px] h-[350px] rounded-full bg-white/[0.025] blur-[130px] pointer-events-none" />

      <div className="relative z-10">

        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="section-label flex items-center gap-3"
        >
          <span className="w-2 h-2 rounded-full bg-[#C4F56A] shadow-[0_0_12px_#C4F56A]" />
          The Journey
        </motion.div>

        {/* Heading */}
        <div className="flex flex-wrap justify-between items-end gap-8 mt-8 mb-20">

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-display text-5xl md:text-7xl tracking-[-.07em] leading-[1.05]"
          >
            Experience
            <span className="text-white/30"> &</span>
            <br />
            growth.
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-xs"
          >
            <div className="flex items-center gap-2 mb-3">
              <Sparkles size={14} className="text-[#C4F56A]" />
              <span className="text-[10px] uppercase tracking-[0.2em] text-white/40">
                My Progress
              </span>
            </div>

            <p className="text-sm text-white/40 leading-7">
              Every experience brings a new perspective, a new challenge
              and an opportunity to become better.
            </p>
          </motion.div>

        </div>

        {/* Experience timeline */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="relative"
        >

          {/* Timeline line */}
          <div className="absolute left-[17px] md:left-[22px] top-8 bottom-8 w-px bg-gradient-to-b from-[#C4F56A]/50 via-white/[0.12] to-transparent" />

          <div className="space-y-7">

            {experiences.map((experience) => {
              const Icon = experience.icon
              const BackgroundIcon = experience.backgroundIcon

              return (
                <motion.article
                  key={experience.role}
                  variants={itemVariants}
                  className="relative pl-12 md:pl-16"
                >

                  {/* Timeline node */}
                  <div className="absolute left-[9px] md:left-[14px] top-9 w-[17px] h-[17px] rounded-full border border-[#C4F56A]/50 bg-[#0d0d0d] flex items-center justify-center z-10">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C4F56A] shadow-[0_0_10px_#C4F56A]" />
                  </div>

                  {/* Experience card */}
                  <motion.div
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.3 }}
                    className="group relative liquid-glass glass-reflection rounded-[24px] p-6 md:p-9 overflow-hidden"
                  >

                    {/* Experience-specific background */}
                    <ExperienceBackground visual={experience.visual} />

                    {/* Ambient glow */}
                    <div className="absolute top-[-50px] right-20 w-40 h-40 rounded-full bg-[#C4F56A]/[0.035] blur-[70px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                    {/* Main content */}
                    <div className="relative z-10 grid md:grid-cols-[0.65fr_1.35fr] gap-7 md:gap-10">

                      {/* Date column */}
                      <div className="flex flex-col justify-between gap-6">

                        <div>
                          <span className="text-[10px] uppercase tracking-[0.2em] text-white/30">
                            Timeline
                          </span>

                          <p className="font-display text-lg md:text-xl text-white/75 mt-3 tracking-tight">
                            {experience.date}
                          </p>
                        </div>

                        <div className="flex items-center gap-3">

                          <div className="w-10 h-10 rounded-xl border border-white/[0.08] bg-white/[0.035] flex items-center justify-center group-hover:border-[#C4F56A]/30 group-hover:bg-[#C4F56A]/[0.08] transition-all duration-300">
                            <Icon
                              size={17}
                              className="text-white/50 group-hover:text-[#C4F56A] transition-colors"
                            />
                          </div>

                          <span className="text-[10px] uppercase tracking-[0.15em] text-white/30">
                            {experience.type}
                          </span>

                        </div>

                      </div>

                      {/* Details column */}
                      <div className="relative">

                        {/* Background technology icon */}
                        <div className="absolute right-0 top-0 opacity-[0.08] group-hover:opacity-[0.16] group-hover:scale-110 transition-all duration-500">
                          <BackgroundIcon
                            size={68}
                            strokeWidth={1}
                            className="text-[#C4F56A]"
                          />
                        </div>

                        <div className="relative z-10">

                          <div className="flex flex-wrap items-start justify-between gap-4">

                            <div className="max-w-[85%]">
                              <h3 className="font-display text-2xl md:text-3xl tracking-[-0.04em] text-white/90 group-hover:text-white transition-colors">
                                {experience.role}
                              </h3>

                              <p className="text-sm text-[#C4F56A]/75 mt-3">
                                {experience.company}
                              </p>
                            </div>

                            {experience.current && (
                              <div className="flex items-center gap-2 rounded-full border border-[#C4F56A]/20 bg-[#C4F56A]/[0.06] px-3 py-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#C4F56A] shadow-[0_0_8px_#C4F56A]" />
                                <span className="text-[9px] uppercase tracking-[0.15em] text-[#C4F56A]">
                                  Current
                                </span>
                              </div>
                            )}

                          </div>

                          <p className="text-sm text-white/40 mt-6 max-w-xl leading-7">
                            {experience.description}
                          </p>

                          <div className="mt-7 flex items-center justify-between gap-4">

                            <span className="text-[9px] uppercase tracking-[0.16em] text-white/25">
                              {experience.backgroundLabel}
                            </span>

                            <ArrowUpRight
                              size={18}
                              className="shrink-0 text-white/25 group-hover:text-[#C4F56A] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300"
                            />

                          </div>

                        </div>

                      </div>

                    </div>

                    {/* Bottom reflection */}
                    <div className="absolute bottom-0 left-[8%] right-[8%] h-px bg-gradient-to-r from-transparent via-[#C4F56A]/0 to-transparent group-hover:via-[#C4F56A]/40 transition-all duration-500" />

                  </motion.div>

                </motion.article>
              )
            })}

          </div>
        </motion.div>

        {/* Bottom detail */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-14 flex flex-wrap items-center justify-between gap-4"
        >

          <p className="text-[10px] uppercase tracking-[0.2em] text-white/25">
            Every step is part of the process.
          </p>

          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C4F56A]" />
            <span className="text-[10px] uppercase tracking-[0.2em] text-white/35">
              Always moving forward
            </span>
          </div>

        </motion.div>

      </div>
    </section>
  )
}
