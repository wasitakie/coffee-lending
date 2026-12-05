import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { REVIEWS } from '../data.js'
import { Reveal } from './Common.jsx'

export default function Reviews() {
  const [i, setI] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % REVIEWS.length), 6000)
    return () => clearInterval(t)
  }, [i])

  const r = REVIEWS[i]
  return (
    <section id="reviews" className="section reviews">
      <div className="container narrow">
        <Reveal as="p" className="eyebrow dark center">เสียงจากลูกค้า</Reveal>
        <div className="quote-wrap" aria-live="polite">
          <span className="qmark" aria-hidden="true">“</span>
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.5 }}
            >
              <p>{r.text}</p>
              <footer><strong>{r.name}</strong> · {r.role}</footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>
        <div className="dots">
          {REVIEWS.map((_, n) => (
            <button key={n} aria-label={`รีวิวที่ ${n + 1}`} onClick={() => setI(n)} className={n === i ? 'on' : ''}>
              {n === i && <motion.span layoutId="dot" />}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
