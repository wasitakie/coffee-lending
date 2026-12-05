import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MENU } from '../data.js'
import { Reveal, Photo } from './Common.jsx'

const tabs = Object.keys(MENU)

export default function Menu() {
  const [tab, setTab] = useState(tabs[0])

  return (
    <section id="menu" className="section menu">
      <div className="container">
        <Reveal as="p" className="eyebrow dark center">เมนูแนะนำ</Reveal>
        <Reveal as="h2" delay={0.1} className="center">เลือกแก้วที่ <em>ใช่</em> สำหรับวันนี้</Reveal>

        <Reveal delay={0.2} className="tabs" role="tablist">
          {tabs.map((t) => (
            <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={tab === t ? 'active' : ''}>
              {tab === t && <motion.span layoutId="tab-pill" className="pill" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
              <span className="tab-label">{t}</span>
            </button>
          ))}
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            className="menu-grid"
            initial="hidden"
            animate="show"
            exit="out"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } }, out: { opacity: 0, transition: { duration: 0.2 } } }}
          >
            {MENU[tab].map((item) => (
              <motion.article
                key={item.name}
                className="card"
                variants={{ hidden: { opacity: 0, y: 40, scale: 0.95 }, show: { opacity: 1, y: 0, scale: 1 } }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                whileHover="hover"
              >
                <motion.div className="card-img" variants={{ hover: { scale: 1 } }}>
                  <motion.div variants={{ hover: { scale: 1.12 } }} transition={{ duration: 0.6 }}>
                    <Photo id={item.img} alt={item.name} w={700} />
                  </motion.div>
                </motion.div>
                <div className="card-body">
                  <div className="card-top">
                    <h3>{item.name}</h3>
                    <span className="price">฿{item.price}</span>
                  </div>
                  <p>{item.desc}</p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
