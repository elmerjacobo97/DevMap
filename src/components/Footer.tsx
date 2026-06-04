import { motion } from 'framer-motion'

const footerLinks = ['Menú', 'Historia', 'Prensa', 'Privacidad']

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className="py-16 px-6"
      style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Logo + address */}
        <div>
          <p
            className="text-xl font-semibold tracking-[0.35em] uppercase"
            style={{ color: 'var(--gold)', fontFamily: 'Geist Variable, sans-serif' }}
          >
            Huaca
          </p>
          <p className="text-xs mt-1 tracking-wide" style={{ color: 'rgba(255,255,255,0.22)' }}>
            Av. La Mar 1234, Miraflores · Lima, Perú
          </p>
        </div>

        {/* Nav links */}
        <nav className="flex gap-8">
          {footerLinks.map((item) => (
            <a
              key={item}
              href="#"
              className="text-xs tracking-widest uppercase transition-colors duration-200"
              style={{ color: 'rgba(255,255,255,0.28)' }}
              onMouseEnter={(e) => ((e.target as HTMLAnchorElement).style.color = 'rgba(255,255,255,0.75)')}
              onMouseLeave={(e) => ((e.target as HTMLAnchorElement).style.color = 'rgba(255,255,255,0.28)')}
            >
              {item}
            </a>
          ))}
        </nav>

        {/* Copyright */}
        <p className="text-xs" style={{ color: 'rgba(255,255,255,0.18)' }}>
          © 2025 Huaca Restaurant
        </p>
      </div>
    </motion.footer>
  )
}
