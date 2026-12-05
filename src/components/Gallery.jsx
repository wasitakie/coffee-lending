import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { GALLERY } from '../data.js'
import { Reveal, Photo } from './Common.jsx'
import { img } from '../data.js'

export default function Gallery() {
  const [active, setActive] = useState(null)

  useEffect(() => {
    if (!active) return
    const onKey = (e) => e.key === 'Escape' && setActive(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active])

  return (
    <section id="gallery" className="section gallery">
      <div className="container">
        <Reveal as="p" className="eyebrow center">บรรยากาศ</Reveal>
        <Reveal as="h2" delay={0.1} className="center light">มุมโปรดที่รอคุณ<em> อยู่</em></Reveal>

        <div className="gallery-grid">
          {GALLERY.map((g, i) => (
            <motion.button
              key={g.id}
              className={`g-item ${g.span}`}
              layoutId={`g-${g.id}`}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              onClick={() => setActive(g)}
              aria-label={`ขยายรูป: ${g.alt}`}
            >
              <Photo id={g.id} alt={g.alt} w={900} />
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActive(null)} role="dialog" aria-modal="true">
            <motion.img layoutId={`g-${active.id}`} src={img(active.id, 1600)} alt={active.alt} />
            <button className="close" aria-label="ปิด">✕</button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
