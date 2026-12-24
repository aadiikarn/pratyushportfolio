
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Code2,
  Monitor,
  Server,
  Database,
  GitBranch,
  BrainCircuit
} from 'lucide-react'

const skills = [
  {
    name: 'MERN Stack',
    description:
      'Building full-stack web applications with MongoDB, Express.js, React.js and Node.js.',
    icon: Code2,
    tag: 'FULL STACK',
    visual: 'creative'
  },
  {
    name: 'Frontend Development',
    description:
      'Creating responsive and user-friendly interfaces using React.js, JavaScript, HTML5 and CSS3.',
    icon: Monitor,
    tag: 'INTERFACES',
    visual: 'design'
  },
  {
    name: 'Backend Development',
    description:
      'Exploring server-side development, application logic and REST API integration with Node.js and Express.js.',
    icon: Server,
    tag: 'SERVER SIDE',
    visual: 'problem'
  },
  {
    name: 'Database Management',
    description:
      'Working with MongoDB and understanding database management and data handling concepts.',
    icon: Database,
    tag: 'DATABASE',
    visual: 'communication'
  },
  {
    name: 'Development Tools',
    description:
      'Using Git and GitHub for version control, source code management and development workflows.',
    icon: GitBranch,
    tag: 'WORKFLOW',
    visual: 'management'
  },
  {
    name: 'CS Fundamentals',
    description:
      'Building a foundation in Data Structures, DBMS, Operating Systems, Computer Networks and Core Java.',
    icon: BrainCircuit,
    tag: 'FUNDAMENTALS',
    visual: 'strategy'
  }
]

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1
    }
  }
}

const item = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1]
    }
  }
}

function CardBackground({ type }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">

      {type === 'creative' && (
        <>
          <div className="absolute -top-16 right-[-10px] w-52 h-52 rounded-full border border-[#C4F56A]/[0.12]" />
          <div className="absolute -top-8 right-8 w-36 h-36 rounded-full border border-[#C4F56A]/[0.10]" />
          <div className="absolute top-10 right-20 w-16 h-16 rounded-full bg-[#C4F56A]/[0.08] blur-2xl" />
          <div className="absolute top-16 right-16 w-2 h-2 rounded-full bg-[#C4F56A]/70 shadow-[0_0_18px_#C4F56A]" />
          <div className="absolute top-8 right-28 w-1 h-1 rounded-full bg-white/50" />
          <div className="absolute top-32 right-8 w-1.5 h-1.5 rounded-full bg-white/30" />
        </>
      )}

      {type === 'design' && (
        <>
          <div className="absolute top-[-55px] right-[-35px] w-52 h-52 rounded-[38px] border border-white/[0.07] rotate-45" />
          <div className="absolute top-[-25px] right-[-5px] w-36 h-36 rounded-[30px] border border-[#C4F56A]/[0.16] rotate-[25deg]" />
          <div className="absolute top-12 right-16 w-12 h-12 rounded-2xl bg-[#C4F56A]/[0.10] blur-xl" />
          <div className="absolute top-12 right-16 w-7 h-7 rounded-full border border-[#C4F56A]/30" />
          <div className="absolute top-20 right-24 w-2 h-2 rounded-full bg-[#C4F56A]/60" />
        </>
      )}

      {type === 'problem' && (
        <>
          <div
            className="absolute top-0 right-0 w-48 h-40 opacity-30"
            style={{
              backgroundImage: 'radial-gradient(rgba(196,245,106,0.5) 1px, transparent 1px)',
              backgroundSize: '16px 16px',
              maskImage: 'linear-gradient(135deg, transparent, black)'
            }}
          />
          <div className="absolute top-10 right-10 w-24 h-24 border border-white/[0.07] rotate-45" />
          <div className="absolute top-16 right-16 w-12 h-12 border border-[#C4F56A]/30 rotate-45" />
          <div className="absolute top-[68px] right-[68px] w-3 h-3 bg-[#C4F56A]/70 rotate-45 shadow-[0_0_15px_#C4F56A]" />
        </>
      )}

      {type === 'communication' && (
        <>
          <div className="absolute top-12 right-12 w-16 h-16 rounded-full border border-white/[0.08]" />
          <div className="absolute top-16 right-16 w-8 h-8 rounded-full border border-[#C4F56A]/40" />
          <div className="absolute top-24 right-28 w-20 h-px bg-gradient-to-r from-transparent via-[#C4F56A]/50 to-transparent rotate-[-25deg]" />
          <div className="absolute top-10 right-8 w-2 h-2 rounded-full bg-[#C4F56A]/70" />
          <div className="absolute top-32 right-20 w-1.5 h-1.5 rounded-full bg-white/30" />
          <div className="absolute top-20 right-36 w-1 h-1 rounded-full bg-white/40" />
        </>
      )}

      {type === 'management' && (
        <>
          <div className="absolute top-16 right-12 flex items-end gap-2 opacity-40">
            <div className="w-5 h-12 rounded-t-full bg-white/[0.08]" />
            <div className="w-5 h-20 rounded-t-full bg-[#C4F56A]/20" />
            <div className="w-5 h-9 rounded-t-full bg-white/[0.06]" />
            <div className="w-5 h-24 rounded-t-full bg-[#C4F56A]/40" />
          </div>
          <div className="absolute top-10 right-10 w-32 h-32 rounded-full border border-white/[0.05]" />
          <div className="absolute top-20 right-28 w-2 h-2 rounded-full bg-[#C4F56A]/60" />
        </>
      )}

      {type === 'strategy' && (
        <>
          <svg
            viewBox="0 0 180 130"
            className="absolute top-0 right-0 w-48 h-40 opacity-50"
            fill="none"
          >
            <path
              d="M10 110 L48 85 L78 94 L120 42 L168 18"
              stroke="#C4F56A"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M10 110 L48 85 L78 94 L120 42 L168 18"
              stroke="#C4F56A"
              strokeWidth="12"
              strokeOpacity=".08"
              strokeLinecap="round"
            />
            <circle cx="168" cy="18" r="4" fill="#C4F56A" />
            <circle cx="120" cy="42" r="3" fill="#C4F56A" fillOpacity=".6" />
            <circle cx="48" cy="85" r="3" fill="white" fillOpacity=".3" />
          </svg>
          <div className="absolute top-12 right-12 w-28 h-28 rounded-full bg-[#C4F56A]/[0.06] blur-3xl" />
        </>
      )}

      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.025] via-transparent to-transparent" />

      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#C4F56A]/[0.025] to-transparent" />
    </div>
  )
}

export default function Expertise() {
  return (
    <section
      id="expertise"
      className="section-padding relative overflow-hidden bg-[#0d0d0d]"
    >
      <div className="absolute top-24 right-[-100px] w-[350px] h-[350px] rounded-full bg-[#C4F56A]/[0.035] blur-[130px] pointer-events-none" />

      <div className="relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-label flex items-center gap-3"
        >
          <span className="w-2 h-2 rounded-full bg-[#C4F56A] shadow-[0_0_12px_#C4F56A]" />
          Technical Expertise
        </motion.div>

        <div className="flex flex-wrap justify-between items-end gap-8 mt-8 mb-16">

          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-display text-5xl md:text-7xl tracking-[-.07em] leading-[1.05]"
          >
            What I <span className="text-white/30">work with.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-white/40 text-sm max-w-xs leading-7"
          >
            Exploring modern web technologies, strengthening core
            programming concepts and building practical development skills.
          </motion.p>

        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {skills.map((skill) => {
            const Icon = skill.icon

            return (
              <motion.div
                key={skill.name}
                variants={item}
                whileHover={{ y: -7 }}
                transition={{ duration: 0.3 }}
                className="group relative min-h-[285px] rounded-[22px] liquid-glass glass-reflection p-6 md:p-7 overflow-hidden"
              >
                <CardBackground type={skill.visual} />

                <div className="relative z-10 flex items-center justify-between">

                  <div className="w-10 h-10 rounded-xl border border-white/[0.08] bg-white/[0.035] flex items-center justify-center group-hover:border-[#C4F56A]/30 group-hover:bg-[#C4F56A]/[0.08] transition-all duration-300">
                    <Icon
                      size={17}
                      className="text-white/50 group-hover:text-[#C4F56A] transition-colors"
                    />
                  </div>

                  <span className="text-[9px] tracking-[0.2em] text-white/30">
                    {skill.tag}
                  </span>

                </div>

                <div className="relative z-10 mt-24 flex items-end justify-between gap-3">

                  <div>
                    <h3 className="font-display text-xl md:text-[22px] tracking-tight text-white/90 mb-2 group-hover:text-[#C4F56A] transition-colors duration-300">
                      {skill.name}
                    </h3>

                    <p className="text-xs text-white/40 leading-6 max-w-[260px]">
                      {skill.description}
                    </p>
                  </div>

                  <div className="shrink-0 w-8 h-8 rounded-full border border-white/[0.08] flex items-center justify-center group-hover:border-[#C4F56A]/40 group-hover:bg-[#C4F56A]/10 transition-all duration-300">
                    <ArrowUpRight
                      size={15}
                      className="text-white/30 group-hover:text-[#C4F56A] transition-colors"
                    />
                  </div>

                </div>

                <div className="absolute bottom-0 left-7 right-7 h-px bg-gradient-to-r from-transparent via-[#C4F56A]/0 to-transparent group-hover:via-[#C4F56A]/50 transition-all duration-500" />

              </motion.div>
            )
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 flex flex-wrap justify-between items-center gap-4"
        >
          <span className="text-[10px] tracking-[0.18em] uppercase text-white/25">
            Learning through building.
          </span>

          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C4F56A]" />
            <span className="text-[10px] tracking-[0.18em] uppercase text-white/35">
              Always evolving
            </span>
          </div>
        </motion.div>

      </div>
    </section>
  )
}
