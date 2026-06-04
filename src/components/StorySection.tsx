import { motion } from 'framer-motion'
import { ease } from '@/lib/motion'

const slideLeft = {
  hidden: { opacity: 0, x: -56 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 1.0, ease },
  },
}

const textStagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
}

const textItem = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
}

export function StorySection() {
  return (
    <section id="historia" className="py-32 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-20 items-center">

        {/* Visual */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={slideLeft}
          className="relative"
        >
          <div
            className="relative rounded-3xl overflow-hidden aspect-[4/5]"
            style={{ background: 'linear-gradient(135deg, #1a0e08 0%, #241608 50%, #0c160c 100%)' }}
          >
            <svg viewBox="0 0 400 500" className="absolute inset-0 w-full h-full" aria-hidden="true">
              <defs>
                <radialGradient id="story-glow" cx="50%" cy="40%" r="50%">
                  <stop offset="0%" stopColor="#C9A84C" stopOpacity="0.12" />
                  <stop offset="100%" stopColor="#C9A84C" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect width="400" height="500" fill="url(#story-glow)" />
              <circle cx="200" cy="210" r="90" fill="none" stroke="#C9A84C" strokeWidth="0.8" opacity="0.3" />
              <circle cx="200" cy="210" r="62" fill="none" stroke="#C9A84C" strokeWidth="0.5" opacity="0.25" />
              <circle cx="200" cy="210" r="34" fill="#C9A84C" opacity="0.08" />
              {Array.from({ length: 16 }).map((_, i) => {
                const angle = (i * Math.PI * 2) / 16
                const x1 = 200 + Math.cos(angle) * 64
                const y1 = 210 + Math.sin(angle) * 64
                const x2 = 200 + Math.cos(angle) * 92
                const y2 = 210 + Math.sin(angle) * 92
                return (
                  <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#C9A84C" strokeWidth="1" opacity="0.25" />
                )
              })}
              {/* Chakana cross */}
              <g transform="translate(200,210)" fill="none" stroke="#C9A84C" strokeWidth="0.9" opacity="0.45">
                <rect x="-48" y="-16" width="96" height="32" />
                <rect x="-16" y="-48" width="32" height="96" />
                <rect x="-11" y="-11" width="22" height="22" />
              </g>
              <g transform="translate(200,210)" fill="#C9A84C" opacity="0.2">
                <polygon points="0,-10 6,0 0,10 -6,0" />
              </g>
              <text x="200" y="445" textAnchor="middle" fill="#C9A84C" fontSize="9" fontFamily="monospace" opacity="0.35" letterSpacing="8">
                LIMA · PERÚ
              </text>
              <line x1="72" y1="448" x2="140" y2="448" stroke="#C9A84C" strokeWidth="0.5" opacity="0.25" />
              <line x1="260" y1="448" x2="328" y2="448" stroke="#C9A84C" strokeWidth="0.5" opacity="0.25" />
            </svg>
          </div>

          {/* Floating badge */}
          <div
            className="absolute -bottom-6 -right-4 md:-right-6 rounded-2xl p-5 backdrop-blur-xl"
            style={{
              backgroundColor: 'rgba(10,8,4,0.92)',
              border: '1px solid rgba(201,168,76,0.28)',
            }}
          >
            <p
              className="text-3xl font-semibold text-white leading-none"
              style={{ fontFamily: 'DM Serif Display, serif' }}
            >
              25+
            </p>
            <p
              className="text-[10px] uppercase mt-2"
              style={{ color: 'rgba(255,255,255,0.38)', letterSpacing: '0.15em' }}
            >
              Años de historia
            </p>
          </div>
        </motion.div>

        {/* Text */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={textStagger}
        >
          <motion.p
            variants={textItem}
            className="text-[0.7rem] uppercase font-medium mb-6"
            style={{ color: 'var(--gold)', letterSpacing: '0.3em' }}
          >
            Nuestra Historia
          </motion.p>
          <motion.h2
            variants={textItem}
            className="tracking-tight text-white mb-8 leading-tight"
            style={{
              fontFamily: 'DM Serif Display, serif',
              fontSize: 'clamp(2.2rem, 4.2vw, 3.4rem)',
            }}
          >
            De los Andes<br />al mundo.
          </motion.h2>
          <motion.div
            variants={textItem}
            className="space-y-5 text-base leading-relaxed"
            style={{ color: 'rgba(255,255,255,0.48)' }}
          >
            <p>
              Huaca nació en 1998 de la mano del chef Ricardo Callañaupa, un cusqueño
              que llegó a Lima con un sueño: demostrar que la cocina peruana merecía
              estar en la misma conversación que la francesa o la japonesa.
            </p>
            <p>
              Hoy, veinticinco años después, Huaca es reconocida como uno de los
              cincuenta mejores restaurantes de América Latina. Pero para nosotros
              sigue siendo lo de siempre: un espacio donde el producto habla primero.
            </p>
            <p>
              Cada ingrediente viene de productores directos — agricultores en Pisac,
              pescadores en Paracas, criadores de alpaca en Puno.
            </p>
          </motion.div>

          {/* Inline stats */}
          <motion.div variants={textItem} className="mt-10 flex gap-8">
            {[
              { val: '3', label: 'Soles Repsol' },
              { val: '#12', label: 'Latam 50 Best' },
              { val: '18', label: 'Productores locales' },
            ].map((stat, i) => (
              <div key={i} className="flex gap-8 items-start">
                {i > 0 && (
                  <div className="w-px self-stretch" style={{ backgroundColor: 'rgba(255,255,255,0.08)' }} />
                )}
                <div>
                  <p
                    className="text-2xl font-semibold text-white"
                    style={{ fontFamily: 'DM Serif Display, serif' }}
                  >
                    {stat.val}
                  </p>
                  <p
                    className="text-[10px] uppercase mt-1"
                    style={{ color: 'rgba(255,255,255,0.28)', letterSpacing: '0.12em' }}
                  >
                    {stat.label}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
