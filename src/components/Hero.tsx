import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ease } from '@/lib/motion'

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
}

const fadeUpVariant = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease },
  },
}

const scrollIndicatorVariant = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.7, delay: 1.6, ease: 'easeOut' as const },
  },
}

export function Hero() {
  const heroRef = useRef<HTMLElement>(null)
  const { scrollY } = useScroll()
  const bgY = useTransform(scrollY, [0, 600], [0, 240])

  return (
    <section
      ref={heroRef}
      className="relative min-h-[100svh] flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Parallax background */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 will-change-transform"
      >
        <div className="absolute inset-0" style={{ backgroundColor: '#0a0804' }} />
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="hero-g1" cx="25%" cy="55%" r="55%">
              <stop offset="0%" stopColor="#C9A84C" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#C9A84C" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="hero-g2" cx="82%" cy="28%" r="45%">
              <stop offset="0%" stopColor="#8B1A1A" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#8B1A1A" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1440" height="900" fill="url(#hero-g1)" />
          <rect width="1440" height="900" fill="url(#hero-g2)" />
          <g stroke="#C9A84C" strokeWidth="0.6" fill="none" opacity="0.25">
            <polygon points="160,80 228,172 92,172" />
            <polygon points="1280,680 1348,772 1212,772" />
          </g>
          <line x1="0" y1="0" x2="1440" y2="0" stroke="#C9A84C" strokeWidth="1" opacity="0.1" />
          <line x1="0" y1="899" x2="1440" y2="899" stroke="#C9A84C" strokeWidth="1" opacity="0.1" />
          <g transform="translate(720,840)" stroke="#C9A84C" strokeWidth="0.6" fill="none" opacity="0.2">
            <rect x="-70" y="-2" width="140" height="4" />
            <rect x="-50" y="-10" width="100" height="4" />
            <rect x="-30" y="-18" width="60" height="4" />
          </g>
        </svg>
      </motion.div>

      {/* Content */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="relative z-10 text-center px-6 max-w-5xl mx-auto"
      >
        {/* Eyebrow — static, no letterSpacing animation */}
        <motion.p
          variants={fadeUpVariant}
          className="text-[0.7rem] uppercase font-medium mb-8"
          style={{ color: 'var(--gold)', letterSpacing: '0.3em' }}
        >
          Lima · Perú · Desde 1998
        </motion.p>

        {/* Headline */}
        <h1
          className="leading-[0.93] tracking-[-0.03em] text-white mb-8"
          style={{
            fontFamily: 'DM Serif Display, serif',
            fontSize: 'clamp(4rem, 11vw, 10rem)',
          }}
        >
          {['La', 'Cocina', 'Sagrada'].map((word) => (
            <motion.span key={word} variants={fadeUpVariant} className="block">
              {word}
            </motion.span>
          ))}
        </h1>

        {/* Subline */}
        <motion.p
          variants={fadeUpVariant}
          className="text-lg md:text-xl max-w-xl mx-auto mb-14 leading-relaxed"
          style={{ color: 'rgba(245,240,230,0.45)' }}
        >
          Sabores ancestrales del Perú. Técnicas contemporáneas.<br />
          Una experiencia que trasciende el tiempo.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={fadeUpVariant}
          className="flex flex-col sm:flex-row gap-4 items-center justify-center"
        >
          <button
            onClick={() => document.getElementById('reservas')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 text-sm tracking-widest uppercase font-semibold text-[#0a0804] rounded-full transition-all duration-200 hover:opacity-90 active:scale-95"
            style={{ backgroundColor: 'var(--gold)' }}
          >
            Reservar Mesa
          </button>
          <button
            onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 text-sm tracking-widest uppercase font-semibold rounded-full transition-all duration-200 hover:border-white/40 hover:text-white"
            style={{ color: 'rgba(255,255,255,0.6)', border: '1px solid rgba(255,255,255,0.2)' }}
          >
            Ver Menú
          </button>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        variants={scrollIndicatorVariant}
        initial="hidden"
        animate="visible"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span
          className="text-[10px] uppercase"
          style={{ color: 'rgba(255,255,255,0.28)', letterSpacing: '0.3em' }}
        >
          Descubrir
        </span>
        <div
          className="w-px h-12"
          style={{ background: 'linear-gradient(to bottom, rgba(255,255,255,0.25), transparent)' }}
        />
      </motion.div>
    </section>
  )
}
