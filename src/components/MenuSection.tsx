import { motion } from 'framer-motion'
import { ease } from '@/lib/motion'
import { Badge } from '@/components/ui/badge'

const dishes = [
  {
    name: 'Ceviche Clásico',
    description:
      'Corvina fresca, leche de tigre de ají amarillo, choclo serrano, cancha crocante y camote glaseado.',
    region: 'Costa',
    price: 'S/ 52',
    icon: (
      <svg viewBox="0 0 120 80" className="w-full h-full" aria-hidden="true">
        <ellipse cx="60" cy="40" rx="50" ry="30" fill="#140c04" stroke="#C9A84C" strokeWidth="0.6" />
        <ellipse cx="60" cy="40" rx="38" ry="22" fill="#1e1208" />
        <circle cx="44" cy="37" r="6" fill="#E8C97A" opacity="0.75" />
        <circle cx="65" cy="34" r="5" fill="#f5f0e8" opacity="0.5" />
        <circle cx="76" cy="43" r="4" fill="#E8C97A" opacity="0.65" />
        <ellipse cx="54" cy="44" rx="13" ry="5" fill="#d45f20" opacity="0.55" />
        <circle cx="60" cy="40" r="2" fill="#8B1A1A" />
      </svg>
    ),
  },
  {
    name: 'Lomo Saltado',
    description:
      'Tiras de lomo fino salteadas al wok con tomates, cebollas moradas, ají amarillo y papas fritas nativas.',
    region: 'Lima',
    price: 'S/ 68',
    icon: (
      <svg viewBox="0 0 120 80" className="w-full h-full" aria-hidden="true">
        <rect x="20" y="25" width="80" height="40" rx="8" fill="#140c06" stroke="#C9A84C" strokeWidth="0.6" />
        <rect x="30" y="32" width="26" height="8" rx="3" fill="#8B1A1A" opacity="0.9" transform="rotate(-10 43 36)" />
        <rect x="56" y="35" width="20" height="6" rx="2" fill="#8B1A1A" opacity="0.8" transform="rotate(5 66 38)" />
        <ellipse cx="48" cy="50" rx="10" ry="4" fill="#C9A84C" opacity="0.65" />
        <ellipse cx="73" cy="48" rx="8" ry="3" fill="#C9A84C" opacity="0.55" />
        <circle cx="40" cy="44" r="5" fill="#cc3300" opacity="0.65" />
        <circle cx="80" cy="42" r="4" fill="#cc6600" opacity="0.55" />
      </svg>
    ),
  },
  {
    name: 'Causa Rellena',
    description:
      'Papa amarilla batida con ají amarillo y limón, rellena de pulpa de cangrejo, palta y tartar de atún.',
    region: 'Lima',
    price: 'S/ 45',
    icon: (
      <svg viewBox="0 0 120 80" className="w-full h-full" aria-hidden="true">
        <rect x="30" y="20" width="60" height="16" rx="6" fill="#E8C97A" opacity="0.75" />
        <rect x="28" y="36" width="64" height="10" rx="2" fill="#d45f20" opacity="0.5" />
        <rect x="30" y="46" width="60" height="16" rx="6" fill="#E8C97A" opacity="0.75" />
        <ellipse cx="60" cy="28" rx="20" ry="4" fill="#C9A84C" opacity="0.45" />
        <ellipse cx="60" cy="54" rx="20" ry="4" fill="#C9A84C" opacity="0.45" />
        <circle cx="60" cy="62" r="3" fill="#2D5016" opacity="0.75" />
        <circle cx="50" cy="61" r="2" fill="#2D5016" opacity="0.55" />
        <circle cx="70" cy="61" r="2" fill="#2D5016" opacity="0.55" />
      </svg>
    ),
  },
]

const sectionVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const headVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
}

const cardVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}

const cardVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
}

export function MenuSection() {
  return (
    <section id="menu" className="py-32 px-6 max-w-6xl mx-auto">
      {/* Header */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={sectionVariants}
      >
        <motion.p
          variants={headVariant}
          className="text-[0.7rem] uppercase font-medium mb-4"
          style={{ color: 'var(--gold)', letterSpacing: '0.3em' }}
        >
          Nuestra Carta
        </motion.p>
        <motion.h2
          variants={headVariant}
          className="tracking-tight text-white mb-4"
          style={{
            fontFamily: 'DM Serif Display, serif',
            fontSize: 'clamp(2.2rem, 5.5vw, 4.5rem)',
          }}
        >
          Platos Insignia
        </motion.h2>
        <motion.p
          variants={headVariant}
          className="text-lg max-w-lg mb-16"
          style={{ color: 'rgba(255,255,255,0.38)' }}
        >
          Recetas transmitidas por generaciones, elevadas con técnica y producto premium.
        </motion.p>
      </motion.div>

      {/* Cards */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={cardVariants}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {dishes.map((dish) => (
          <motion.div
            key={dish.name}
            variants={cardVariant}
            whileHover={{ y: -4, transition: { duration: 0.2, ease: 'easeOut' } }}
            className="group relative rounded-2xl overflow-hidden cursor-pointer"
            style={{
              border: '1px solid rgba(255,255,255,0.07)',
              backgroundColor: 'var(--card)',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(201,168,76,0.3)'
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(255,255,255,0.07)'
            }}
          >
            {/* Gold top edge hover */}
            <div
              className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ backgroundColor: 'var(--gold)' }}
            />

            {/* Illustration */}
            <div
              className="h-48 flex items-center justify-center p-8"
              style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}
            >
              <div className="w-full h-full opacity-75 group-hover:opacity-100 transition-opacity duration-300">
                {dish.icon}
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="flex items-start justify-between mb-3">
                <h3
                  className="text-lg font-medium text-white leading-snug"
                  style={{ fontFamily: 'DM Serif Display, serif' }}
                >
                  {dish.name}
                </h3>
                <span className="text-sm font-medium ml-3 shrink-0" style={{ color: 'var(--gold)' }}>
                  {dish.price}
                </span>
              </div>
              <p className="text-sm leading-relaxed mb-5" style={{ color: 'rgba(255,255,255,0.45)' }}>
                {dish.description}
              </p>
              <Badge
                variant="outline"
                className="text-[10px] tracking-widest uppercase border-white/10 text-white/25"
              >
                {dish.region}
              </Badge>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Footer link */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="mt-14 text-center"
      >
        <button
          className="text-sm uppercase pb-1 transition-all duration-200"
          style={{
            color: 'rgba(255,255,255,0.28)',
            borderBottom: '1px solid rgba(255,255,255,0.18)',
            letterSpacing: '0.1em',
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.color = 'rgba(255,255,255,0.75)'
            ;(e.currentTarget as HTMLButtonElement).style.borderBottomColor = 'rgba(255,255,255,0.5)'
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.color = 'rgba(255,255,255,0.28)'
            ;(e.currentTarget as HTMLButtonElement).style.borderBottomColor = 'rgba(255,255,255,0.18)'
          }}
        >
          Ver Menú Completo →
        </button>
      </motion.div>
    </section>
  )
}
