
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowUpRight,
  ArrowRight,
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  Sparkles,
  MoveUpRight,
  MessageCircle
} from 'lucide-react'

const EMAIL = 'pratyushkumar77599@gmail.com'

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: ''
}

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 }
}

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })

    setSubmitted(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const mailSubject = encodeURIComponent(form.subject)

    const mailBody = encodeURIComponent(
      `Hi Pratyush,\n\n${form.message}\n\nRegards,\n${form.name}\n${form.email}`
    )

    window.location.href = `mailto:${EMAIL}?subject=${mailSubject}&body=${mailBody}`

    setSubmitted(true)
  }

  return (
    <section
      id="contact"
      className="section-padding relative overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -right-32 w-[500px] h-[500px] rounded-full bg-[#C4F56A]/[0.055] blur-[130px]" />
        <div className="absolute bottom-0 -left-40 w-[450px] h-[450px] rounded-full bg-[#C4F56A]/[0.035] blur-[130px]" />

        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              'radial-gradient(circle, #ffffff 1px, transparent 1px)',
            backgroundSize: '30px 30px'
          }}
        />

        <div className="absolute top-[15%] right-[8%] w-64 h-64 border border-white/[0.045] rounded-full" />
        <div className="absolute top-[18%] right-[10%] w-48 h-48 border border-[#C4F56A]/[0.07] rounded-full" />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ staggerChildren: 0.12 }}
          className="mb-20 md:mb-28"
        >
          <motion.div variants={fadeUp} className="section-label">
            Let's connect
          </motion.div>

          <div className="grid lg:grid-cols-[1fr_300px] gap-8 items-end mt-8">
            <motion.h1
              variants={fadeUp}
              className="text-[clamp(3.5rem,9vw,8.5rem)] leading-[0.91] tracking-[-0.075em] font-semibold"
            >
              Let's make
              <br />
              <span className="text-[#C4F56A]">something</span>
              <br />
              meaningful<span className="text-[#C4F56A]">.</span>
            </motion.h1>

            <motion.div
              variants={fadeUp}
              className="lg:pb-3 max-w-[290px]"
            >
              <div className="w-12 h-12 rounded-full border border-[#C4F56A]/30 flex items-center justify-center mb-5">
                <ArrowUpRight
                  className="text-[#C4F56A]"
                  size={22}
                />
              </div>

              <p className="text-white/55 text-sm md:text-base leading-7">
                Have an idea, a project, or just want to connect?
                I'm always open to meaningful conversations,
                collaborations and new opportunities.
              </p>
            </motion.div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-12 lg:gap-20 items-start">
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="flex items-center gap-3 mb-8">
              <span className="w-2 h-2 rounded-full bg-[#C4F56A] shadow-[0_0_12px_#C4F56A]" />

              <span className="text-xs uppercase tracking-[0.2em] text-white/50">
                Open to opportunities
              </span>
            </div>

            <h2 className="text-3xl md:text-4xl font-medium tracking-tight leading-tight mb-5">
              Have something
              <br />
              <span className="text-white/35">in mind?</span>
            </h2>

            <p className="text-white/45 leading-7 text-sm md:text-base max-w-md mb-12">
              Whether it's a development project, collaboration,
              internship opportunity or simply an interesting idea,
              I'd be happy to hear from you.
            </p>

            <div className="mb-12">
              <p className="text-[10px] tracking-[0.2em] uppercase text-white/35 mb-4">
                Drop me a line
              </p>

              <a
                href={`mailto:${EMAIL}`}
                className="group inline-flex items-center gap-3 text-lg md:text-xl font-medium break-all hover:text-[#C4F56A] transition-colors"
              >
                {EMAIL}

                <ArrowUpRight
                  size={19}
                  className="shrink-0 text-[#C4F56A] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>
            </div>

            <div className="flex items-start gap-4 mb-12">
              <div className="w-11 h-11 rounded-full border border-white/10 flex items-center justify-center shrink-0">
                <MapPin size={18} className="text-[#C4F56A]" />
              </div>

              <div>
                <p className="text-sm font-medium mb-1">
                  Based in
                </p>

                <p className="text-sm text-white/45">
                  East Champaran, Bihar, India
                </p>
              </div>
            </div>

            <div className="mb-12">
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/35 mb-5">
                Find me around the web
              </p>

              <div className="flex items-center gap-3 flex-wrap">
                <motion.a
                  href="https://github.com/heypratyush"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  title="GitHub"
                  whileHover={{ y: -5 }}
                  whileTap={{ scale: 0.94 }}
                  className="w-12 h-12 rounded-full border border-white/[0.12] flex items-center justify-center text-white/55 hover:text-[#C4F56A] hover:border-[#C4F56A]/50 hover:bg-[#C4F56A]/[0.06] transition-all duration-300"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                    <path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.72.39-1.22.71-1.5-2.5-.28-5.12-1.25-5.12-5.56 0-1.23.44-2.24 1.16-3.03-.12-.29-.5-1.44.11-3 0 0 .95-.3 3.08 1.16a10.7 10.7 0 0 1 5.6 0c2.14-1.46 3.08-1.16 3.08-1.16.61 1.56.23 2.71.12 3 .72.79 1.15 1.8 1.15 3.03 0 4.32-2.62 5.27-5.13 5.55.4.35.76 1.03.76 2.08v3.1c0 .3.2.65.78.54A11.2 11.2 0 0 0 12 .8Z" />
                  </svg>
                </motion.a>

                <motion.a
                  href="https://www.linkedin.com/in/pratyush-kumar-466240338/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                  whileHover={{ y: -5 }}
                  whileTap={{ scale: 0.94 }}
                  className="w-12 h-12 rounded-full border border-white/[0.12] flex items-center justify-center text-white/55 hover:text-[#C4F56A] hover:border-[#C4F56A]/50 hover:bg-[#C4F56A]/[0.06] transition-all duration-300"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                    <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.5H4.98V9h2.95v9.5ZM6.46 7.7a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42ZM19 18.5h-2.95v-4.62c0-1.1-.02-2.52-1.54-2.52-1.54 0-1.78 1.2-1.78 2.44v4.7H9.78V9h2.83v1.3h.04c.39-.75 1.35-1.54 2.78-1.54 2.98 0 3.53 1.96 3.53 4.5v5.24Z" />
                  </svg>
                </motion.a>

                <motion.a
                  href="https://www.instagram.com/mishra_j.i.i/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  title="Instagram"
                  whileHover={{ y: -5 }}
                  whileTap={{ scale: 0.94 }}
                  className="w-12 h-12 rounded-full border border-white/[0.12] flex items-center justify-center text-white/55 hover:text-[#C4F56A] hover:border-[#C4F56A]/50 hover:bg-[#C4F56A]/[0.06] transition-all duration-300"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.8" r="1" fill="currentColor" stroke="none" />
                  </svg>
                </motion.a>

                <motion.a
                  href="https://leetcode.com/u/black_coder12/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LeetCode"
                  title="LeetCode"
                  whileHover={{ y: -5 }}
                  whileTap={{ scale: 0.94 }}
                  className="w-12 h-12 rounded-full border border-white/[0.12] flex items-center justify-center text-white/55 hover:text-[#C4F56A] hover:border-[#C4F56A]/50 hover:bg-[#C4F56A]/[0.06] transition-all duration-300"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                    <path d="M16.1 3.1 13.9 1l-8.2 8.2a5.4 5.4 0 0 0 0 7.6l2.2 2.1 2.1-2.1-2.1-2.2a2.4 2.4 0 0 1 0-3.3l8.2-8.2ZM8.2 21.9l2.1-2.1 2.2 2.1a5.4 5.4 0 0 0 7.6 0l2.1-2.1-2.1-2.2-2.2 2.2a2.4 2.4 0 0 1-3.3 0l-2.2-2.1-2.2 2.2ZM13.1 12h8v-3h-8v3Z" />
                  </svg>
                </motion.a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75 }}
            className="relative"
          >
            <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-[#C4F56A]/[0.07] blur-[70px] pointer-events-none" />

            <div className="liquid-glass glass-reflection relative rounded-[28px] p-6 md:p-10 lg:p-11 overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 pointer-events-none opacity-[0.07]">
                <div className="absolute top-[-65px] right-[-65px] w-48 h-48 border border-[#C4F56A] rounded-full" />
                <div className="absolute top-[-40px] right-[-40px] w-36 h-36 border border-white rounded-full" />
                <div className="absolute top-[-15px] right-[-15px] w-24 h-24 border border-white rounded-full" />
              </div>

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-10">
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Sparkles
                        size={15}
                        className="text-[#C4F56A]"
                      />

                      <span className="text-[10px] uppercase tracking-[0.2em] text-white/45">
                        Contact form
                      </span>
                    </div>

                    <h3 className="text-2xl md:text-3xl font-medium tracking-tight">
                      Send a message<span className="text-[#C4F56A]">.</span>
                    </h3>
                  </div>

                  <div className="w-12 h-12 rounded-full bg-[#C4F56A]/10 border border-[#C4F56A]/20 flex items-center justify-center">
                    <MessageCircle
                      size={20}
                      className="text-[#C4F56A]"
                    />
                  </div>
                </div>

                <form
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs text-white/55 mb-3"
                      >
                        Your name
                      </label>

                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        required
                        className="w-full bg-white/[0.035] border border-white/[0.09] rounded-xl px-4 py-4 text-sm text-white placeholder:text-white/25 outline-none focus:border-[#C4F56A]/60 focus:bg-white/[0.055] transition-all"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs text-white/55 mb-3"
                      >
                        Email address
                      </label>

                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        required
                        className="w-full bg-white/[0.035] border border-white/[0.09] rounded-xl px-4 py-4 text-sm text-white placeholder:text-white/25 outline-none focus:border-[#C4F56A]/60 focus:bg-white/[0.055] transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs text-white/55 mb-3"
                    >
                      Subject
                    </label>

                    <input
                      id="contact-subject"
                      type="text"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="What's on your mind?"
                      required
                      className="w-full bg-white/[0.035] border border-white/[0.09] rounded-xl px-4 py-4 text-sm text-white placeholder:text-white/25 outline-none focus:border-[#C4F56A]/60 focus:bg-white/[0.055] transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs text-white/55 mb-3"
                    >
                      Your message
                    </label>

                    <textarea
                      id="contact-message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell me a little about your idea..."
                      rows={5}
                      required
                      className="w-full bg-white/[0.035] border border-white/[0.09] rounded-xl px-4 py-4 text-sm text-white placeholder:text-white/25 outline-none focus:border-[#C4F56A]/60 focus:bg-white/[0.055] transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="group w-full flex items-center justify-between gap-4 bg-[#C4F56A] text-[#10130D] rounded-xl px-6 py-5 font-semibold text-sm hover:bg-[#D5FF87] hover:shadow-[0_0_35px_rgba(196,245,106,0.15)] transition-all duration-300"
                  >
                    <span>Send your message</span>

                    <span className="w-8 h-8 rounded-full bg-black/10 flex items-center justify-center group-hover:translate-x-1 transition-transform">
                      <Send size={16} />
                    </span>
                  </button>

                  <AnimatePresence mode="wait">
                    {submitted && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className="flex items-start gap-2 text-sm text-[#C4F56A]"
                      >
                        <CheckCircle2 size={17} className="shrink-0 mt-0.5" />

                        <span>
                          Your email app should open with your message ready to send.
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <p className="text-center text-[11px] text-white/30">
                    Your message will be prepared through your email application.
                  </p>
                </form>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 mt-6 px-2">
              <span className="text-[10px] uppercase tracking-[0.16em] text-white/30">
                Good things start with a conversation
              </span>

              <MoveUpRight
                size={15}
                className="text-[#C4F56A]/60"
              />
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-28 pt-8 border-t border-white/[0.09] flex flex-col md:flex-row md:items-center justify-between gap-5"
        >
          <p className="text-sm text-white/45">
            Have a great idea?
            <span className="text-white ml-2">
              Let's bring it to life.
            </span>
          </p>

          <a
            href={`mailto:${EMAIL}`}
            className="inline-flex items-center gap-2 text-sm text-[#C4F56A] hover:gap-4 transition-all duration-300"
          >
            Start a conversation
            <ArrowRight size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}