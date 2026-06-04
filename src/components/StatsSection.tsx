import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ease } from '@/lib/motion'

function useAnimatedCounter(target: number, duration = 2000) {
  const [value, setValue] = useState(0)
  const [triggered, setTriggered] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting || triggered) return
        observer.disconnect()
        setTriggered(true)

        const start = performance.now()
        const tick = (now: number) => {
          const elapsed = now - start
          const progress = Math.min(elapsed / duration, 1)
          const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)
          setValue(Math.round(eased * target))
          if (progress < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      },
      { threshold: 0.5 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [target, duration, triggered])

  return { ref, value }
}

interface StatItemProps {
  target: number
  suffix: string
  label: string
  delay?: number
}

function StatItem({ target, suffix, label, delay = 0 }: StatItemProps) {
  const { ref, value } = useAnimatedCounter(target)

  return (
    <motion.div
      ref={ref}
      className="text-center"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.7, ease, delay }}
    >
      <p
        className="leading-none"
        style={{
          fontFamily: 'DM Serif Display, serif',
          fontSize: 'clamp(3rem, 7vw, 6rem)',
          color: 'var(--gold)',
          letterSpacing: '-0.02em',
        }}
      >
        {value}{suffix}
      </p>
      <p
        className="mt-3 text-[0.68rem] uppercase"
        style={{ color: 'rgba(255,255,255,0.38)', letterSpacing: '0.25em' }}
      >
        {label}
      </p>
    </motion.div>
  )
}

export function StatsSection() {
  return (
    <section
      id="nosotros"
      className="py-32 px-6"
      style={{
        borderTop: '1px solid rgba(255,255,255,0.07)',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
      }}
    >
      <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12">
        <StatItem target={25} suffix="+" label="Años de historia" delay={0} />
        <StatItem target={120} suffix="+" label="Platos en carta" delay={0.08} />
        <StatItem target={18} suffix="" label="Productores locales" delay={0.16} />
        <StatItem target={50} suffix="k+" label="Comensales al año" delay={0.24} />
      </div>
    </section>
  )
}
