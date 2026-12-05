import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { IMG, STATS } from '../data.js'
import { Reveal, Photo, CountUp } from './Common.jsx'

export default function About() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y1 = useTransform(scrollYProgress, [0, 1], [60, -60])
  const y2 = useTransform(scrollYProgress, [0, 1], [-40, 80])
  const rot = useTransform(scrollYProgress, [0, 1], [-4, 4])

  return (
    <section id="about" className="section about" ref={ref}>
      <div className="container about-grid">
        <div className="about-photos">
          <motion.div className="ph ph-a" style={{ y: y1, rotate: rot }}>
            <Photo id={IMG.barista} alt="บาริสต้ากำลังชงกาแฟหลังเคาน์เตอร์" w={900} />
          </motion.div>
          <motion.div className="ph ph-b" style={{ y: y2 }}>
            <Photo id={IMG.latteArt} alt="ลาเต้อาร์ตรูปใบไม้" w={700} />
          </motion.div>
          <motion.div className="badge" animate={{ rotate: 360 }} transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}>
            <svg viewBox="0 0 120 120" aria-hidden="true">
              <defs><path id="circ" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" /></defs>
              <text><textPath href="#circ">ROASTED WITH LOVE • SINCE 2018 •</textPath></text>
            </svg>
          </motion.div>
        </div>

        <div className="about-text">
          <Reveal as="p" className="eyebrow dark">เรื่องราวของเรา</Reveal>
          <Reveal as="h2" delay={0.1}>จากเมล็ดหนึ่งกำมือ<br /><em>สู่แก้วที่อบอุ่น</em></Reveal>
          <Reveal as="p" delay={0.2} className="body">
            Mellow Brew เริ่มจากห้องแถวเล็ก ๆ กับเครื่องคั่ว 1 กิโลกรัม วันนี้เรายังคั่วเองทุกสัปดาห์ คัดเมล็ดจากไร่ที่เรารู้จักตัวต่อตัว
            แล้วเสิร์ฟคู่กับเบเกอรี่ที่เพิ่งออกจากเตาเมื่อเช้า
          </Reveal>
          <Reveal as="p" delay={0.3} className="body">
            เราเชื่อว่ากาแฟที่ดีไม่ต้องรีบ — เหมือนบทสนทนาที่ดี
          </Reveal>
        </div>
      </div>

      <div className="container stats">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.1} className="stat">
            <strong><CountUp value={s.value} suffix={s.suffix} decimals={s.decimals} /></strong>
            <span>{s.label}</span>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
