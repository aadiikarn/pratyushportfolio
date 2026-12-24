
import { motion } from 'framer-motion'
import { Mail } from 'lucide-react'

const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' }
]

const EMAIL = 'pratyushkumar77599@gmail.com'

const socials = [
  {
    name: 'GitHub',
    href: 'https://github.com/heypratyush',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.72.39-1.22.71-1.5-2.5-.28-5.12-1.25-5.12-5.56 0-1.23.44-2.24 1.16-3.03-.12-.29-.5-1.44.11-3 0 0 .95-.3 3.08 1.16a10.7 10.7 0 0 1 5.6 0c2.14-1.46 3.08-1.16 3.08-1.16.61 1.56.23 2.71.12 3 .72.79 1.15 1.8 1.15 3.03 0 4.32-2.62 5.27-5.13 5.55.4.35.76 1.03.76 2.08v3.1c0 .3.2.65.78.54A11.2 11.2 0 0 0 12 .8Z" />
      </svg>
    )
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/pratyush-kumar-466240338/',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.5H4.98V9h2.95v9.5ZM6.46 7.7a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42ZM19 18.5h-2.95v-4.62c0-1.1-.02-2.52-1.54-2.52-1.54 0-1.78 1.2-1.78 2.44v4.7H9.78V9h2.83v1.3h.04c.39-.75 1.35-1.54 2.78-1.54 2.98 0 3.53 1.96 3.53 4.5v5.24Z" />
      </svg>
    )
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/mishra_j.i.i/',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.8" r="1" fill="currentColor" stroke="none" />
      </svg>
    )
  },
  {
    name: 'LeetCode',
    href: 'https://leetcode.com/u/black_coder12/',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M16.1 3.1 13.9 1l-8.2 8.2a5.4 5.4 0 0 0 0 7.6l2.2 2.1 2.1-2.1-2.1-2.2a2.4 2.4 0 0 1 0-3.3l8.2-8.2ZM8.2 21.9l2.1-2.1 2.2 2.1a5.4 5.4 0 0 0 7.6 0l2.1-2.1-2.1-2.2-2.2 2.2a2.4 2.4 0 0 1-3.3 0l-2.2-2.1-2.2 2.2ZM13.1 12h8v-3h-8v3Z" />
      </svg>
    )
  }
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden bg-[#252B1B] rounded-t-[48px] md:rounded-t-[80px]">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 left-[35%] w-[650px] h-[650px] rounded-full bg-[#C4F56A]/[0.075] blur-[150px]" />
        <div className="absolute bottom-0 -right-40 w-[500px] h-[500px] rounded-full bg-[#C4F56A]/[0.045] blur-[150px]" />

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '70px 70px'
          }}
        />

        <div className="absolute top-[5%] right-[-130px] w-[480px] h-[480px] rounded-full border border-white/[0.07]" />
        <div className="absolute top-[10%] right-[-80px] w-[380px] h-[380px] rounded-full border border-[#C4F56A]/[0.12]" />
        <div className="absolute top-[16%] right-[-25px] w-[270px] h-[270px] rounded-full border border-white/[0.075]" />
        <div className="absolute top-[25%] left-[8%] w-2 h-2 rounded-full bg-[#C4F56A]/40" />
        <div className="absolute top-[55%] left-[18%] w-1.5 h-1.5 rounded-full bg-white/25" />
        <div className="absolute bottom-[22%] right-[15%] w-2 h-2 rounded-full bg-[#C4F56A]/35" />

        <div className="absolute bottom-[5%] left-1/2 -translate-x-1/2 select-none whitespace-nowrap text-[19vw] font-bold tracking-[-0.09em] leading-none text-white/[0.035]">
          CREATE
        </div>
      </div>

      <div className="relative z-10 px-[7%] pt-20 md:pt-28 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr] gap-16 md:gap-12 pb-16 md:pb-20">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-3 mb-7">
              <div className="w-11 h-11 rounded-full border border-[#C4F56A]/40 flex items-center justify-center text-[#C4F56A] font-semibold text-sm">
                PK
              </div>

              <span className="text-2xl font-bold tracking-tight text-white">
                PRATYUSH KUMAR<span className="text-[#C4F56A]">.</span>
              </span>
            </div>

            <p className="text-sm text-white/55 max-w-sm leading-7">
              Creating meaningful work and digital experiences through
              curiosity, creativity and thoughtful execution.
            </p>

            <div className="mt-9 flex items-center gap-3 text-xs text-white/45">
              <span className="text-[#C4F56A] text-base">◎</span>
              <span>Building from everywhere</span>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-10">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <p className="text-[10px] uppercase tracking-[0.22em] text-white/45 mb-7">
                Explore
              </p>

              <div className="grid grid-cols-2 gap-x-5 gap-y-3">
                {navigation.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="group relative isolate overflow-hidden rounded-full px-3 py-1.5 -ml-3 text-sm text-white/65 border border-transparent hover:text-white hover:border-white/[0.17] hover:bg-white/[0.075] hover:backdrop-blur-xl transition-all duration-500"
                  >
                    <span className="absolute inset-0 -z-10 rounded-full bg-gradient-to-br from-white/[0.16] via-white/[0.035] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    <span className="absolute -top-8 -left-8 w-20 h-20 rounded-full bg-white/[0.12] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    <span className="absolute bottom-0 left-3 right-3 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    <span className="relative z-10 whitespace-nowrap">
                      {item.label}
                    </span>
                  </a>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <p className="text-[10px] uppercase tracking-[0.22em] text-white/45 mb-7">
                Around the web
              </p>

              <div className="flex items-center gap-3 flex-wrap">
                {socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    title={social.name}
                    aria-label={social.name}
                    className="relative overflow-hidden w-11 h-11 rounded-full border border-white/[0.16] bg-white/[0.035] backdrop-blur-xl flex items-center justify-center text-white/65 hover:text-[#C4F56A] hover:border-white/30 hover:bg-white/[0.10] hover:-translate-y-1 transition-all duration-300"
                  >
                    <span className="absolute inset-0 bg-gradient-to-br from-white/[0.13] to-transparent opacity-0 hover:opacity-100" />

                    <span className="relative z-10">
                      {social.icon}
                    </span>
                  </a>
                ))}

                <a
                  href={`mailto:${EMAIL}`}
                  title="Email"
                  aria-label="Email"
                  className="relative overflow-hidden w-11 h-11 rounded-full border border-white/[0.16] bg-white/[0.035] backdrop-blur-xl flex items-center justify-center text-white/65 hover:text-[#C4F56A] hover:border-white/30 hover:bg-white/[0.10] hover:-translate-y-1 transition-all duration-300"
                >
                  <Mail size={19} />
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="pt-7 border-t border-white/[0.12] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <p className="text-[10px] text-white/45 uppercase tracking-[0.16em]">
            © {year} PRATYUSH KUMAR. All rights reserved.
          </p>

          <p className="text-[10px] text-white/45 uppercase tracking-[0.16em]">
            Designed with intention. Built with passion.
          </p>

          <a
            href="#home"
            className="group flex items-center gap-3 text-[10px] uppercase tracking-[0.16em] text-white/60 hover:text-[#C4F56A] transition-colors"
          >
            Back to top

            <span className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover:border-[#C4F56A]/50 group-hover:-translate-y-1 transition-all">
              <span className="text-sm">↑</span>
            </span>
          </a>
        </div>
      </div>
    </footer>
  )
}