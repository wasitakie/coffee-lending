import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { IMG } from '../data.js'
import { Photo, Steam } from './Common.jsx'

const line = (text, base = 0) =>
  text.split('').map((ch, i) => (
    <motion.span
      key={i}
      className="ch"
      initial={{ y: '110%', rotate: 8 }}
      animate={{ y: 0, rotate: 0 }}
      transition={{ duration: 0.9, delay: base + i * 0.04, ease: [0.22, 1, 0.36, 1] }}
    >
      {ch === ' ' ? ' ' : ch}
    </motion.span>
  ))

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '60%'])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section id="top" ref={ref} className="hero">
      <motion.div className="hero-bg" style={{ y: bgY }}>
        <Photo id={IMG.hero} alt="บรรยากาศภายในคาเฟ่ Mellow Brew" w={2000} fetchpriority="high" loading="eager" />
        <div className="hero-shade" />
      </motion.div>

      <motion.div className="hero-content" style={{ y: textY, opacity: fade }}>
        <motion.p className="eyebrow" initial={{ opacity: 0, letterSpacing: '0.6em' }} animate={{ opacity: 1, letterSpacing: '0.3em' }} transition={{ duration: 1.2 }}>
          SPECIALTY COFFEE &amp; BAKERY
        </motion.p>
        <h1>
          <span className="line">{line('Slow down,')}</span>
          <span className="line italic">{line('sip & stay.', 0.5)}</span>
        </h1>
        <motion.p className="lead" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4, duration: 0.8 }}>
          คั่วเมล็ดเอง อบขนมสดทุกเช้า มุมเล็ก ๆ ที่ให้คุณช้าลงสักนิดกับกาแฟแก้วโปรด
        </motion.p>
        <motion.div className="hero-actions" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.7, duration: 0.8 }}>
          <motion.a href="#menu" className="btn" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }}
            onClick={(e) => { e.preventDefault(); document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' }) }}>
            ดูเมนู
          </motion.a>
          <motion.a href="#contact" className="btn ghost" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }}
            onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}>
            แวะมาหาเรา
          </motion.a>
        </motion.div>
      </motion.div>

      <motion.div className="cup" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2, type: 'spring' }}>
        <Steam />
        <span role="img" aria-label="กาแฟ">☕</span>
      </motion.div>

      <motion.div className="scroll-hint" animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 1.8 }} aria-hidden="true">
        <span>scroll</span>
        <i />
      </motion.div>
    </section>
  )
}
