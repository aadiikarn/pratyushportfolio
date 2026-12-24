import { motion } from 'framer-motion'
import { User, Briefcase, Code2, Cpu, GraduationCap, Award, Download } from 'lucide-react'

const projects = [
  { name: 'ORVIX', type: 'Team Collaboration Platform', text: 'A centralized team workspace designed to organize projects, assign tasks, manage responsibilities and track team progress through a structured workflow.' },
  { name: 'STOCKROOM', type: 'AI-Powered E-Commerce', text: 'A modern e-commerce platform combining product discovery, shopping workflows and AI-assisted recommendations, review summaries and product information.' },
  { name: 'AUTHORA', type: 'Full-Stack Authentication System', text: 'A full-stack authentication application featuring secure user registration, password hashing, JWT-based login, protected routes, dashboard access and logout functionality.' },
  { name: 'PARKEASE', type: 'Smart Parking System', text: 'A web-based parking solution that helps users discover nearby parking spaces, check slot availability, compare prices and reserve parking online.' }
]

const skillGroups = [
  { title: 'MERN Stack', items: ['MongoDB', 'Express.js', 'React.js', 'Node.js'] },
  { title: 'Programming & Web', items: ['JavaScript', 'HTML5', 'CSS3'] },
  { title: 'APIs & Tools', items: ['REST APIs', 'Git', 'GitHub'] },
  { title: 'Core', items: ['Core Java', 'Data Structures', 'DBMS', 'Problem Solving'] },
  { title: 'Coursework', items: ['Data Structures & Algorithms', 'Database Management Systems', 'Operating Systems', 'Computer Networks'] }
]

const education = [
  { title: 'B.Tech in Computer Science and Engineering', place: 'Khalsa College of Engineering and Technology, Amritsar, Punjab', meta: '2023 - 2027 · Pursuing' },
  { title: 'Class XII · Bihar School Examination Board', place: 'Ganesh Prasad High School, Chanpatia, Bihar', meta: '65% · 2023' },
  { title: 'Class X · Bihar School Examination Board', place: 'K.R. High School, Bettiah, Bihar', meta: '77% · 2021' }
]

const certifications = [
  { title: 'MERN Stack Development Training', place: 'INTERN Nexus', meta: 'June - August 2025', text: 'Completed a 45-day MERN Stack development training program, gaining practical experience in React.js, Node.js, Express.js, MongoDB, REST APIs, and full-stack web development.' },
  { title: 'Advanced IoT Systems Workshop', place: 'IIT Ropar AWaDH CPS Lab', meta: 'March 2025', text: 'Successfully completed a 2-day hands-on workshop on Advanced IoT Systems organized by IIT Ropar TIF AWaDH CPS Lab at Khalsa College of Engineering & Technology, Amritsar.' }
]

const item = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }
}

function Card({ title, icon: Icon, wide, children }) {
  return (
    <motion.div
      variants={item}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className={`group relative overflow-hidden rounded-[28px] border border-white/[0.08] bg-[#151515] p-6 md:p-8 transition-colors duration-500 hover:border-[#C9FF5C]/30 hover:bg-[#191b15] ${wide ? 'md:col-span-2' : ''}`}
    >
      <Icon size={130} strokeWidth={0.8} className="pointer-events-none absolute -right-6 -top-6 rotate-12 text-[#C9FF5C] opacity-[0.1] transition-opacity duration-700 group-hover:opacity-[0.2]" />

      <div className="relative z-10">
        <div className="mb-7 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#C9FF5C]/20 bg-[#C9FF5C]/[0.08] text-[#C9FF5C]">
            <Icon size={21} />
          </div>
          <h3 className="text-xl font-medium tracking-tight text-white">{title}</h3>
        </div>
        {children}
      </div>
    </motion.div>
  )
}

function Entry({ title, place, meta, children }) {
  return (
    <div className="mb-6 last:mb-0">
      <h4 className="text-base font-medium text-white">{title}</h4>
      <p className="mt-1 text-sm text-white/60">{place}</p>
      <p className="mt-1 text-xs text-[#C9FF5C]/80">{meta}</p>
      {children}
    </div>
  )
}

function Points({ list }) {
  return (
    <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-7 text-white/60">
      {list.map((point) => <li key={point}>{point}</li>)}
    </ul>
  )
}

export default function Resume() {
  return (
    <section id="resume" className="section-padding relative overflow-hidden bg-[#0d0d0d] px-[7%] py-24 md:py-32">
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#C9FF5C]/[0.035] blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#C9FF5C]/[0.025] blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-[1400px]">
        <div className="mb-12">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-[1px] w-8 bg-[#C9FF5C]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#C9FF5C]">Resume</span>
          </div>

          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <h2 className="max-w-xl text-4xl font-medium leading-[1.1] tracking-tight text-white md:text-6xl">
              My professional
              <span className="text-[#C9FF5C]"> profile.</span>
            </h2>

            <div className="flex flex-col gap-1 text-sm text-white/45">
              <span>Pratyush Kumar · Full Stack Developer</span>
              <span>East Champaran, Bihar, India</span>
              <a href="tel:+917759926448" className="hover:text-[#C9FF5C]">+91 7759926448</a>
              <a href="mailto:pratyushkumar77599@gmail.com" className="break-all hover:text-[#C9FF5C]">pratyushkumar77599@gmail.com</a>
              <a
                href="/Pratyush_Kumar_Resume.pdf"
                download="Pratyush_Kumar_Resume.pdf"
                className="lime-glass mt-4 flex w-fit items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
              >
                Download PDF
                <Download size={16} />
              </a>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <Card title="Professional Summary" icon={User} wide>
            <p className="text-sm leading-7 text-white/60">
              Aspiring Full Stack Developer with a strong interest in building modern, responsive, and user-friendly web applications. Equipped with foundational programming knowledge and practical exposure to MERN Stack technologies, including React.js, Node.js, Express.js, and MongoDB. Experienced in developing frontend components through hands-on project work and currently expanding skills in full-stack development. Eager to apply technical knowledge, learn new technologies, and contribute to real-world software development projects.
            </p>
          </Card>

          <Card title="Experience" icon={Briefcase} wide>
            <Entry title="MERN Stack Development Intern" place="WeIntern Pvt. Ltd." meta="Ongoing">
              <Points list={['Working on practical web-development tasks using modern development technologies.', 'Gaining hands-on experience in real-world software development workflows.']} />
            </Entry>
          </Card>

          <Card title="Projects" icon={Code2} wide>
            <div className="grid gap-6 md:grid-cols-2">
              {projects.map((project) => (
                <div key={project.name}>
                  <h4 className="text-base font-medium text-white">{project.name}</h4>
                  <p className="mt-1 text-xs text-[#C9FF5C]/80">{project.type}</p>
                  <p className="mt-2 text-sm leading-7 text-white/60">{project.text}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card title="Technical Skills" icon={Cpu} wide>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {skillGroups.map((group) => (
                <div key={group.title}>
                  <p className="mb-2 text-xs text-white/40">{group.title}</p>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span key={skill} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/75">{skill}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card title="Education" icon={GraduationCap}>
            {education.map((entry) => <Entry key={entry.title} {...entry} />)}
          </Card>

          <Card title="Certifications & Training" icon={Award}>
            {certifications.map(({ text, ...entry }) => (
              <Entry key={entry.title} {...entry}>
                <p className="mt-2 text-sm leading-7 text-white/60">{text}</p>
              </Entry>
            ))}
          </Card>
        </div>
      </div>
    </section>
  )
}