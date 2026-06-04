import { motion } from 'framer-motion'
import { ease } from '@/lib/motion'
import { Button } from '@/components/ui/button'

const navLinks = ['Menú', 'Historia', 'Nosotros', 'Reservas']
const navIds: Record<string, string> = {
  'Menú': 'menu',
  'Historia': 'historia',
  'Nosotros': 'nosotros',
  'Reservas': 'reservas',
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: -16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease },
  },
}

export function Nav() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.nav
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5"
      style={{
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        backgroundColor: 'rgba(10, 8, 4, 0.72)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
      }}
    >
      {/* Logo */}
      <motion.span
        variants={itemVariants}
        className="text-xl font-semibold uppercase cursor-pointer"
        style={{ color: 'var(--gold)', letterSpacing: '0.35em' }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        Huaca
      </motion.span>

      {/* Links */}
      <div className="hidden md:flex items-center gap-8">
        {navLinks.map((item) => (
          <motion.button
            key={item}
            variants={itemVariants}
            onClick={() => scrollTo(navIds[item])}
            className="text-sm uppercase cursor-pointer transition-colors duration-200"
            style={{ color: 'rgba(255,255,255,0.5)', letterSpacing: '0.1em' }}
            onMouseEnter={(e) => ((e.target as HTMLElement).style.color = 'rgba(255,255,255,0.9)')}
            onMouseLeave={(e) => ((e.target as HTMLElement).style.color = 'rgba(255,255,255,0.5)')}
          >
            {item}
          </motion.button>
        ))}
      </div>

      {/* CTA */}
      <motion.div variants={itemVariants}>
        <Button
          onClick={() => scrollTo('reservas')}
          className="text-xs uppercase font-semibold px-5 py-2 rounded-full transition-all duration-200 hover:opacity-90 active:scale-95"
          style={{ backgroundColor: 'var(--gold)', color: '#0a0804', letterSpacing: '0.1em' }}
        >
          Reservar
        </Button>
      </motion.div>
    </motion.nav>
  )
}
