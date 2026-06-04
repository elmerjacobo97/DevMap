import { motion } from 'framer-motion'
import { ease } from '@/lib/motion'

const words = ['Perú', 'tiene', 'cinco', 'mil', 'años', 'de', 'sabor.']
const goldIndices = new Set([0, 4])

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09, delayChildren: 0.05 },
  },
}

const wordVariant = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease },
  },
}

const lineVariant = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 1.1, ease, delay: 0.1 },
  },
}

export function Tagline() {
  return (
    <section className="py-32 px-6 text-center overflow-hidden">
      {/* Accent rule */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        variants={lineVariant}
        className="w-12 h-px mx-auto mb-16 origin-left"
        style={{ backgroundColor: 'var(--gold)' }}
      />

      {/* Word-by-word reveal */}
      <motion.p
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={containerVariants}
        className="leading-tight tracking-tight text-white max-w-3xl mx-auto"
        style={{
          fontFamily: 'DM Serif Display, serif',
          fontSize: 'clamp(2rem, 4.5vw, 3.8rem)',
        }}
      >
        {words.map((word, i) => (
          <motion.span
            key={i}
            variants={wordVariant}
            className="inline-block mr-[0.25em]"
            style={goldIndices.has(i) ? { color: 'var(--gold)' } : undefined}
          >
            {word}
          </motion.span>
        ))}
      </motion.p>

      {/* Subline */}
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.7, ease, delay: 0.7 }}
        className="mt-8 text-lg max-w-md mx-auto"
        style={{ color: 'rgba(255,255,255,0.35)' }}
      >
        Nosotros solo lo llevamos a tu mesa.
      </motion.p>
    </section>
  )
}
