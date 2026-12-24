
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Lightbulb,
  TrendingUp,
  Sparkles
} from 'lucide-react'

const principles = [
  {
    icon: Lightbulb,
    title: 'Creative Thinking',
    description:
      'Exploring fresh perspectives and approaching challenges with curiosity, logic and creativity.',
    texture: 'keyboard'
  },
  {
    icon: TrendingUp,
    title: 'Continuous Growth',
    description:
      'Learning new technologies, experimenting with ideas and improving through every experience.',
    texture: 'monitor'
  },
  {
    icon: Sparkles,
    title: 'Meaningful Work',
    description:
      'Building useful digital experiences that bring together functionality, simplicity and thoughtful design.',
    texture: 'mouse'
  }
]

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15
    }
  }
}

const item = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: 'easeOut' }
  }
}

function TechTexture({ type }) {
  const dots = Array.from({ length: 35 }, (_, i) => ({
    x: (i * 47 + 13) % 290,
    y: (i * 31 + 17) % 205,
    r: i % 5 === 0 ? 2 : 1
  }))

  return (
    <svg
      viewBox="0 0 300 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.10] group-hover:opacity-[0.19] transition-opacity duration-700"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id={`micro-grid-${type}`}
          width="13"
          height="13"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="1" cy="1" r=".7" fill="#C4F56A" />
        </pattern>
      </defs>

      <rect
        width="300"
        height="220"
        fill={`url(#micro-grid-${type})`}
        opacity=".5"
      />

      {dots.map((dot, i) => (
        <circle
          key={i}
          cx={dot.x}
          cy={dot.y}
          r={dot.r}
          fill="#C4F56A"
          opacity={i % 3 === 0 ? '.8' : '.4'}
        />
      ))}

      {type === 'keyboard' && (
        <g stroke="#C4F56A" strokeWidth="1.1">
          <g opacity=".9">
            <rect x="35" y="65" width="225" height="105" rx="10" />

            {Array.from({ length: 4 }).map((_, row) =>
              Array.from({ length: 11 }).map((_, col) => (
                <rect
                  key={`${row}-${col}`}
                  x={43 + col * 19}
                  y={73 + row * 21}
                  width="14"
                  height="15"
                  rx="2"
                  opacity={(row + col) % 4 === 0 ? '.9' : '.45'}
                />
              ))
            )}

            <rect x="100" y="139" width="90" height="9" rx="2" />
          </g>

          <path d="M12 28H50V44H65" strokeDasharray="3 4" />
          <path d="M250 30V48H278V65" strokeDasharray="3 4" />
          <path d="M12 190H48V177" strokeDasharray="2 4" />

          <circle cx="12" cy="28" r="3" />
          <circle cx="278" cy="65" r="3" />
          <circle cx="12" cy="190" r="3" />

          <path d="M70 35H95M75 30V40M85 30V40" opacity=".6" />
          <path d="M215 190H250M220 185V195M230 185V195" opacity=".6" />
        </g>
      )}

      {type === 'monitor' && (
        <g stroke="#C4F56A" strokeWidth="1.2">
          <rect x="40" y="35" width="210" height="125" rx="8" />
          <rect x="49" y="44" width="192" height="107" rx="3" opacity=".4" />

          <path d="M145 160V183M110 183H180" />
          <path
            d="M70 125L105 95L130 112L165 73L205 101"
            strokeWidth="1.8"
          />

          <circle cx="165" cy="73" r="3" fill="#C4F56A" />

          <path d="M55 60H90M55 67H78M55 74H100" opacity=".55" />
          <path d="M190 60H225M190 67H215M190 74H230" opacity=".55" />

          <path d="M15 40H30V55M270 130H285V150" strokeDasharray="3 4" />
          <path d="M15 170H30V185M270 30H285V45" strokeDasharray="3 4" />

          <circle cx="15" cy="40" r="2" />
          <circle cx="285" cy="150" r="2" />
          <circle cx="15" cy="170" r="2" />
          <circle cx="285" cy="30" r="2" />

          <path d="M85 205H110M190 205H215" strokeDasharray="2 4" />
        </g>
      )}

      {type === 'mouse' && (
        <g stroke="#C4F56A" strokeWidth="1.3">
          <path d="M150 35C115 35 95 60 95 100V135C95 172 117 190 150 190C183 190 205 172 205 135V100C205 60 185 35 150 35Z" />

          <path d="M150 36V94M95 96H205" />
          <path
            d="M150 52V72"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          <path
            d="M150 190C150 205 170 205 185 205H215"
            strokeDasharray="3 4"
          />

          <path d="M20 40H55V55M245 45H275V65" strokeDasharray="3 4" />
          <path d="M20 175H55V160M245 175H280V155" strokeDasharray="3 4" />

          <circle cx="20" cy="40" r="3" />
          <circle cx="275" cy="65" r="3" />
          <circle cx="20" cy="175" r="3" />
          <circle cx="280" cy="155" r="3" />

          <rect x="35" y="80" width="15" height="15" rx="3" opacity=".6" />
          <rect x="250" y="100" width="15" height="15" rx="3" opacity=".6" />

          <path d="M38 87H47M42 83V92M253 107H262M257 103V112" opacity=".7" />
        </g>
      )}

      <g fill="#C4F56A">
        <circle cx="25" cy="110" r="2" />
        <circle cx="275" cy="100" r="2" />
        <circle cx="70" cy="200" r="1.5" />
        <circle cx="230" cy="18" r="1.5" />
      </g>

      <g stroke="#C4F56A" strokeWidth=".8" opacity=".7">
        <path d="M20 105H35M27.5 97.5V112.5" />
        <path d="M265 180H280M272.5 172.5V187.5" />
        <rect x="260" y="15" width="8" height="8" rx="1" />
        <rect x="25" y="190" width="7" height="7" rx="1" />
      </g>
    </svg>
  )
}

export default function About() {
  return (
    <section
      id="about"
      className="section-padding relative overflow-hidden"
    >
      <div className="absolute top-20 right-0 w-72 h-72 bg-lime-400/[0.05] blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex items-center gap-3 mb-14"
        >
          <span className="w-8 h-[2px] bg-lime-400" />

          <span className="text-xs uppercase tracking-[0.25em] text-white/45">
            Get to know me
          </span>
        </motion.div>

        <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-20">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-display text-5xl md:text-7xl xl:text-8xl leading-[0.95] tracking-[-0.07em]">
              More than
              <br />
              <span className="text-white/25">
                just code.
              </span>
            </h2>

            <p className="mt-8 text-sm leading-7 text-white/40 max-w-sm">
              An aspiring developer driven by curiosity, creative thinking
              and the passion to turn ideas into practical digital solutions.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="lg:pt-2"
          >
            <p className="font-display text-2xl md:text-3xl xl:text-4xl leading-[1.4] text-white/85">
              I believe great work happens at the intersection of
              <span className="text-lime-300">
                {' '}curiosity, creativity{' '}
              </span>
              and the courage to keep learning.
            </p>

            <p className="mt-7 max-w-2xl text-sm leading-8 text-white/40">
              I'm Pratyush Kumar, an aspiring Full Stack Developer pursuing
              B.Tech in Computer Science and Engineering. My interest lies
              in creating modern, responsive and user-friendly web
              applications using the MERN stack. Through practical training
              and internship experience, I'm developing my understanding
              of frontend development, backend technologies, REST APIs
              and database management. I enjoy exploring new technologies,
              solving problems and continuously improving my development
              skills.
            </p>

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="group glass-button inline-flex items-center gap-3 rounded-full px-6 py-3.5 mt-9 text-sm"
            >
              Let's connect

              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </motion.a>
          </motion.div>

        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-24"
        >
          {principles.map(({ icon: Icon, title, description, texture }) => (
            <motion.div
              key={title}
              variants={item}
              whileHover={{ y: -8 }}
              className="group relative liquid-glass rounded-3xl p-7 md:p-8 overflow-hidden transition-all duration-500 hover:border-lime-300/20"
            >
              <TechTexture type={texture} />

              <div className="absolute -top-20 -right-20 w-40 h-40 bg-lime-300/[0.07] blur-[60px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10">

                <div className="w-12 h-12 rounded-2xl bg-lime-300/10 border border-lime-300/10 flex items-center justify-center text-lime-300 group-hover:bg-lime-300 group-hover:text-black transition-all duration-500">
                  <Icon size={21} strokeWidth={1.7} />
                </div>

                <h3 className="font-display text-xl md:text-2xl mt-9">
                  {title}
                </h3>

                <p className="text-sm text-white/40 leading-7 mt-3">
                  {description}
                </p>

                <div className="w-8 h-[2px] bg-lime-300/40 mt-7 group-hover:w-16 transition-all duration-500" />

              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}
