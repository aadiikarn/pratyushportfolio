
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const projects = [
  {
    name: 'ORVIX',
    type: 'Project Management Platform',
    description:
      'A centralized team workspace designed to organize projects, assign tasks, manage responsibilities and track team progress through a structured workflow.',
    image:
      'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=1400&auto=format&fit=crop&q=85',
    layout: 'large',
  },
  {
    name: 'STOCKROOM',
    type: 'AI-Powered E-Commerce',
    description:
      'A modern e-commerce platform combining product discovery, shopping workflows and AI-assisted recommendations, review summaries and product information.',
    image:
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1400&auto=format&fit=crop&q=85',
    layout: 'standard',
  },
  {
    name: 'AUTHORA',
    type: 'Full-Stack Authentication System',
    description:
      'A full-stack authentication application featuring secure user registration, password hashing, JWT-based login, protected routes, dashboard access and logout functionality.',
    image:
      'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=1400&auto=format&fit=crop&q=85',
    layout: 'standard',
  },
  {
    name: 'PARKEASE',
    type: 'Smart Parking System',
    description:
      'A web-based parking solution that helps users discover nearby parking spaces, check slot availability, compare prices and reserve parking online.',
    image:
      'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?w=1600&auto=format&fit=crop&q=85',
    layout: 'wide',
  },
]

function GithubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-[19px] w-[19px]"
      aria-hidden="true"
    >
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.08c-3.1.67-3.76-1.31-3.76-1.31-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.63 1.21 3.27.93.1-.72.39-1.21.71-1.49-2.48-.28-5.08-1.24-5.08-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.05-1.14 3.05-1.14.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.6 5.24-5.09 5.52.4.35.76 1.03.76 2.08V22c0 .29.2.63.76.52A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  )
}

function ProjectCard({ project, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay: index * 0.12 }}
      className={`group relative overflow-hidden rounded-[30px] border border-white/[0.09] bg-[#151515] ${
        project.layout === 'large' || project.layout === 'wide'
          ? 'md:col-span-2'
          : ''
      }`}
    >
      <div className="relative h-[280px] overflow-hidden md:h-[340px]">
        <motion.img
          src={project.image}
          alt={`${project.name} project preview`}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#101010] via-black/20 to-black/10" />

        <div className="absolute left-6 top-6">
          <span className="rounded-full border border-white/20 bg-black/30 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-white/80 backdrop-blur-xl">
            {project.type}
          </span>
        </div>

        <div className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white backdrop-blur-xl transition-all duration-300 group-hover:border-[#C9FF5C] group-hover:bg-[#C9FF5C] group-hover:text-black">
          <ArrowUpRight size={19} />
        </div>

        <div className="absolute bottom-6 left-6 right-6">
          <p className="mb-2 text-[11px] uppercase tracking-[0.25em] text-[#C9FF5C]">
            Featured Work
          </p>

          <h3 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
            {project.name}
          </h3>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-6 p-6 md:flex-row md:items-end md:p-8">
        <p className="max-w-xl text-sm leading-7 text-white/55">
          {project.description}
        </p>

        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            disabled
            aria-label={`${project.name} GitHub repository coming soon`}
            title="Coming soon"
            className="flex h-11 w-11 cursor-not-allowed items-center justify-center rounded-full border border-white/15 text-white/40 opacity-60"
          >
            <GithubIcon />
          </button>

          <button
            type="button"
            disabled
            title="Coming soon"
            className="flex cursor-not-allowed items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-xs font-medium text-white/40 opacity-60"
          >
            Live Demo
            <ArrowUpRight size={15} />
          </button>
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  return (
    <section
      id="work"
      className="relative overflow-hidden bg-[#0d0d0d] px-[7%] py-28"
    >
      <div className="pointer-events-none absolute -left-40 top-40 h-[350px] w-[350px] rounded-full bg-[#C9FF5C]/[0.035] blur-[120px]" />

      <div className="relative mx-auto max-w-[1400px]">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.3em] text-[#C9FF5C]">
              Selected Work
            </p>

            <h2 className="text-4xl font-semibold tracking-tight text-white md:text-6xl">
              Projects that
              <span className="text-white/35"> make an impact.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-white/45">
            A collection of applications exploring development, functionality
            and meaningful digital experiences.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.name}
              project={project}
              index={index}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-12 flex items-center justify-between border-t border-white/10 pt-7"
        >
          <p className="text-xs tracking-wide text-white/35">
            More work and experiences coming soon.
          </p>

          <span className="text-xs tracking-widest text-[#C9FF5C]">
            04 PROJECTS
          </span>
        </motion.div>
      </div>
    </section>
  )
}
