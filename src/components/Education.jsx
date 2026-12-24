
import { motion } from 'framer-motion'
import {
  GraduationCap,
  BookOpen,
  Pencil,
  NotebookPen,
  Ruler,
  Atom,
  FlaskConical,
  Microscope,
  Code2,
  Cpu,
  Database,
  Binary,
  Network,
  Braces
} from 'lucide-react'

const education = [
  {
    level: 'Undergraduate',
    degree: 'Bachelor of Technology',
    stream: 'Computer Science & Engineering',
    institution: 'Khalsa College of Engineering & Technology',
    location: 'Amritsar, Punjab',
    duration: '2023 — 2027',
    type: 'computer'
  },
  {
    level: 'Senior Secondary',
    degree: 'Class XII',
    stream: 'Science',
    institution: 'Ganesh Prasad High School',
    location: 'Chanpatia, Bihar',
    duration: '2023',
    type: 'science'
  },
  {
    level: 'Secondary',
    degree: 'Class X',
    stream: 'Basic Education',
    institution: 'K.R. High School',
    location: 'Bettiah, Bihar',
    duration: '2021',
    type: 'basic'
  }
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14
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
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1]
    }
  }
}

function EducationArtwork({ type }) {
  if (type === 'computer') {
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none text-[#C9FF5C] opacity-[0.13] group-hover:opacity-[0.23] transition-opacity duration-700">

        <div className="absolute right-10 top-8 rotate-[-8deg]">
          <Cpu size={105} strokeWidth={0.8} />
        </div>

        <div className="absolute right-40 bottom-8 rotate-12">
          <Code2 size={65} strokeWidth={0.8} />
        </div>

        <div className="absolute right-10 bottom-10">
          <Database size={55} strokeWidth={0.8} />
        </div>

        <div className="absolute right-48 top-10">
          <Binary size={42} strokeWidth={0.8} />
        </div>

        <div className="absolute right-24 top-1/2">
          <Network size={48} strokeWidth={0.8} />
        </div>

        <div className="absolute right-8 top-1/2 h-36 w-36 rounded-full border border-current" />
        <div className="absolute right-16 top-1/2 h-20 w-20 rounded-full border border-current" />

        <div className="absolute right-1/3 top-1/4">
          <Braces size={35} strokeWidth={0.8} />
        </div>

      </div>
    )
  }

  if (type === 'science') {
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none text-[#C9FF5C] opacity-[0.13] group-hover:opacity-[0.23] transition-opacity duration-700">

        <div className="absolute right-10 top-8 rotate-12">
          <Atom size={105} strokeWidth={0.8} />
        </div>

        <div className="absolute right-40 bottom-8 rotate-[-12deg]">
          <FlaskConical size={70} strokeWidth={0.8} />
        </div>

        <div className="absolute right-10 bottom-10">
          <Microscope size={65} strokeWidth={0.8} />
        </div>

        <div className="absolute right-48 top-12">
          <Atom size={40} strokeWidth={0.8} />
        </div>

        <div className="absolute right-20 top-1/2 h-32 w-32 rounded-full border border-current" />
        <div className="absolute right-28 top-1/2 h-16 w-16 rounded-full border border-current" />

        <div className="absolute right-1/3 bottom-8">
          <FlaskConical size={35} strokeWidth={0.8} />
        </div>

      </div>
    )
  }

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none text-[#C9FF5C] opacity-[0.13] group-hover:opacity-[0.23] transition-opacity duration-700">

      <div className="absolute right-10 top-8 rotate-[-12deg]">
        <BookOpen size={95} strokeWidth={0.8} />
      </div>

      <div className="absolute right-36 bottom-8 rotate-[15deg]">
        <Pencil size={65} strokeWidth={0.8} />
      </div>

      <div className="absolute right-12 bottom-12 rotate-[-8deg]">
        <NotebookPen size={55} strokeWidth={0.8} />
      </div>

      <div className="absolute right-52 top-12 rotate-45">
        <Ruler size={48} strokeWidth={0.8} />
      </div>

      <div className="absolute right-20 top-1/2 h-28 w-28 rounded-full border border-current" />
      <div className="absolute right-28 top-1/2 h-12 w-12 rounded-full border border-current" />

    </div>
  )
}

function EducationCard({ item, index }) {
  return (
    <motion.div
      variants={itemVariants}
      className="group relative min-h-[280px] overflow-hidden rounded-[28px] border border-white/[0.08] bg-[#151515] p-6 md:p-8 transition-all duration-500 hover:border-[#C9FF5C]/30 hover:bg-[#191b15]"
    >

      <EducationArtwork type={item.type} />

      <div className="relative z-10 flex h-full flex-col">

        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#C9FF5C]/20 bg-[#C9FF5C]/[0.08] text-[#C9FF5C]">
            {item.type === 'computer' ? (
              <GraduationCap size={21} />
            ) : item.type === 'science' ? (
              <Atom size={21} />
            ) : (
              <BookOpen size={21} />
            )}
          </div>

          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/45">
            {item.level}
          </span>
        </div>

        <div className="mt-8">
          <h3 className="text-2xl md:text-[27px] font-medium tracking-tight text-white">
            {item.degree}
          </h3>

          <p className="mt-2 text-sm text-[#C9FF5C]/80">
            {item.stream}
          </p>

          <p className="mt-5 max-w-[85%] text-sm leading-6 text-white/60">
            {item.institution}
          </p>

          <p className="mt-1 text-xs text-white/35">
            {item.location}
          </p>
        </div>

        <div className="mt-auto flex items-center justify-between border-t border-white/[0.08] pt-5">
          <span className="text-xs tracking-wide text-white/45">
            Academic Period
          </span>

          <span className="text-sm font-medium text-white/80">
            {item.duration}
          </span>
        </div>

      </div>

      <div className="absolute -bottom-16 -right-16 h-40 w-40 rounded-full bg-[#C9FF5C]/[0.04] blur-3xl transition-all duration-700 group-hover:bg-[#C9FF5C]/[0.10]" />

      <span className="absolute bottom-7 right-7 text-[10px] tracking-[0.2em] text-white/15">
        0{index + 1}
      </span>

    </motion.div>
  )
}

export default function Education() {
  return (
    <section
      id="education"
      className="section-padding relative overflow-hidden bg-[#0d0d0d] px-[7%] py-24 md:py-32"
    >

      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#C9FF5C]/[0.035] blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#C9FF5C]/[0.025] blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-[1400px]">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >

          <div className="mb-5 flex items-center gap-3">
            <span className="h-[1px] w-8 bg-[#C9FF5C]" />

            <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#C9FF5C]">
              Education
            </span>
          </div>

          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">

            <h2 className="max-w-xl text-4xl font-medium leading-[1.1] tracking-tight text-white md:text-6xl">
              My academic
              <span className="text-[#C9FF5C]"> journey.</span>
            </h2>

            <p className="max-w-sm text-sm leading-7 text-white/45">
              A journey of learning, building strong fundamentals
              and developing the knowledge to shape meaningful
              digital experiences.
            </p>

          </div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="grid grid-cols-1 gap-5 md:grid-cols-2"
        >

          {education.map((item, index) => (
            <EducationCard
              key={item.degree}
              item={item}
              index={index}
            />
          ))}

        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-10 flex flex-col justify-between gap-4 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center"
        >

          <p className="text-xs tracking-wide text-white/35">
            Building knowledge, one step at a time.
          </p>

          <p className="text-xs font-medium tracking-wider text-[#C9FF5C]/70">
            EXPECTED GRADUATION · 2027
          </p>

        </motion.div>

      </div>
    </section>
  )
}
