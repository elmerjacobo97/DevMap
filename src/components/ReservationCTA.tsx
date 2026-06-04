import { motion } from 'framer-motion'
import { ease } from '@/lib/motion'

const sectionVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14, delayChildren: 0.05 } },
}

const itemVariant = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
}

const formVariant = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease, delay: 0.35 },
  },
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  backgroundColor: 'rgba(255,255,255,0.04)',
  border: '1px solid rgba(255,255,255,0.1)',
  color: 'rgba(255,255,255,0.85)',
  borderRadius: '0.75rem',
  padding: '0.75rem 1rem',
  fontSize: '0.875rem',
  outline: 'none',
  transition: 'border-color 200ms ease',
  appearance: 'none' as const,
}

export function ReservationCTA() {
  return (
    <section
      id="reservas"
      className="py-40 px-6 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0a0804 0%, #120a04 50%, #0a0804 100%)' }}
    >
      {/* Background glow */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 1440 700"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="cta-glow" cx="50%" cy="50%" r="40%">
            <stop offset="0%" stopColor="#C9A84C" stopOpacity="0.07" />
            <stop offset="100%" stopColor="#C9A84C" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1440" height="700" fill="url(#cta-glow)" />
        <line x1="0" y1="0" x2="1440" y2="0" stroke="#C9A84C" strokeWidth="0.5" opacity="0.15" />
        <line x1="0" y1="699" x2="1440" y2="699" stroke="#C9A84C" strokeWidth="0.5" opacity="0.15" />
      </svg>

      <div className="relative z-10 max-w-2xl mx-auto text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={sectionVariants}
        >
          <motion.p
            variants={itemVariant}
            className="text-[0.7rem] uppercase font-medium mb-6"
            style={{ color: 'var(--gold)', letterSpacing: '0.3em' }}
          >
            Reservaciones
          </motion.p>
          <motion.h2
            variants={itemVariant}
            className="tracking-tight text-white mb-6 leading-tight"
            style={{
              fontFamily: 'DM Serif Display, serif',
              fontSize: 'clamp(2.8rem, 6.5vw, 5.5rem)',
            }}
          >
            Tu mesa<br />te espera.
          </motion.h2>
          <motion.p
            variants={itemVariant}
            className="text-lg mb-14 leading-relaxed"
            style={{ color: 'rgba(255,255,255,0.38)' }}
          >
            Abrimos de martes a domingo.<br />
            Almuerzo 12:30 – 15:30 · Cena 19:30 – 23:00
          </motion.p>
        </motion.div>

        {/* Form */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={formVariant}
          className="rounded-2xl p-8 text-left backdrop-blur-sm"
          style={{
            border: '1px solid rgba(201,168,76,0.18)',
            backgroundColor: 'rgba(255,255,255,0.025)',
          }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <div>
              <label
                className="block mb-2 text-[0.65rem] uppercase"
                style={{ color: 'rgba(255,255,255,0.3)', letterSpacing: '0.15em' }}
              >
                Nombre
              </label>
              <input
                type="text"
                placeholder="Tu nombre"
                style={inputStyle}
                onFocus={(e) => ((e.target as HTMLInputElement).style.borderColor = 'rgba(255,255,255,0.28)')}
                onBlur={(e) => ((e.target as HTMLInputElement).style.borderColor = 'rgba(255,255,255,0.1)')}
              />
            </div>
            <div>
              <label
                className="block mb-2 text-[0.65rem] uppercase"
                style={{ color: 'rgba(255,255,255,0.3)', letterSpacing: '0.15em' }}
              >
                Personas
              </label>
              <select
                style={{ ...inputStyle, colorScheme: 'dark' }}
                onFocus={(e) => ((e.target as HTMLSelectElement).style.borderColor = 'rgba(255,255,255,0.28)')}
                onBlur={(e) => ((e.target as HTMLSelectElement).style.borderColor = 'rgba(255,255,255,0.1)')}
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                  <option key={n} value={n} style={{ backgroundColor: '#120a04' }}>
                    {n} persona{n > 1 ? 's' : ''}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                className="block mb-2 text-[0.65rem] uppercase"
                style={{ color: 'rgba(255,255,255,0.3)', letterSpacing: '0.15em' }}
              >
                Fecha
              </label>
              <input
                type="date"
                style={{ ...inputStyle, colorScheme: 'dark' }}
                onFocus={(e) => ((e.target as HTMLInputElement).style.borderColor = 'rgba(255,255,255,0.28)')}
                onBlur={(e) => ((e.target as HTMLInputElement).style.borderColor = 'rgba(255,255,255,0.1)')}
              />
            </div>
            <div>
              <label
                className="block mb-2 text-[0.65rem] uppercase"
                style={{ color: 'rgba(255,255,255,0.3)', letterSpacing: '0.15em' }}
              >
                Turno
              </label>
              <select
                style={{ ...inputStyle, colorScheme: 'dark' }}
                onFocus={(e) => ((e.target as HTMLSelectElement).style.borderColor = 'rgba(255,255,255,0.28)')}
                onBlur={(e) => ((e.target as HTMLSelectElement).style.borderColor = 'rgba(255,255,255,0.1)')}
              >
                <option style={{ backgroundColor: '#120a04' }}>Almuerzo · 12:30</option>
                <option style={{ backgroundColor: '#120a04' }}>Almuerzo · 14:00</option>
                <option style={{ backgroundColor: '#120a04' }}>Cena · 19:30</option>
                <option style={{ backgroundColor: '#120a04' }}>Cena · 21:00</option>
              </select>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="w-full py-4 mt-2 text-sm uppercase font-semibold rounded-xl"
            style={{ backgroundColor: 'var(--gold)', color: '#0a0804', letterSpacing: '0.12em' }}
          >
            Confirmar Reserva
          </motion.button>
        </motion.div>

        <p className="mt-6 text-xs" style={{ color: 'rgba(255,255,255,0.22)' }}>
          O llámanos al{' '}
          <span style={{ color: 'rgba(255,255,255,0.48)' }}>+51 1 234 5678</span>
        </p>
      </div>
    </section>
  )
}
