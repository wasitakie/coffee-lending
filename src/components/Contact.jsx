import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HOURS } from '../data.js'
import { Reveal } from './Common.jsx'

export default function Contact() {
  const [sent, setSent] = useState(false)

  // ฟอร์มตัวอย่าง (ยังไม่ส่งข้อมูลไปไหน) — ต่อกับ Formspree / LINE OA ได้ภายหลัง
  const submit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section id="contact" className="section contact">
      <div className="container contact-grid">
        <div>
          <Reveal as="p" className="eyebrow">ติดต่อ &amp; จองโต๊ะ</Reveal>
          <Reveal as="h2" delay={0.1} className="light">แวะมาจิบกาแฟ<br /><em>ด้วยกันนะ</em></Reveal>
          <Reveal delay={0.2} className="info">
            <p>123 ซอยสุขใจ ถนนตัวอย่าง กรุงเทพฯ 10110</p>
            <p>โทร 02-123-4567 · @mellowbrew</p>
            <ul>
              {HOURS.map(([d, h]) => (
                <li key={d}><span>{d}</span><b>{h}</b></li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <div className="form-card">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div key="ok" className="thanks" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}>
                  <motion.span initial={{ rotate: -30 }} animate={{ rotate: [0, -12, 12, -8, 0] }} transition={{ duration: 0.8 }}>☕</motion.span>
                  <h3>ขอบคุณค่ะ!</h3>
                  <p>เราจะติดต่อกลับเพื่อยืนยันโต๊ะของคุณเร็ว ๆ นี้</p>
                  <button className="btn btn-sm" onClick={() => setSent(false)}>จองอีกครั้ง</button>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={submit} exit={{ opacity: 0, y: -20 }}>
                  <label>ชื่อ<input required name="name" placeholder="ชื่อของคุณ" /></label>
                  <div className="row">
                    <label>วันที่<input required type="date" name="date" /></label>
                    <label>จำนวนคน<input required type="number" min="1" max="12" defaultValue="2" name="guests" /></label>
                  </div>
                  <motion.button className="btn full" type="submit" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>ส่งคำขอจอง</motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>

      <footer className="footer container">
        <span>© {new Date().getFullYear()} Mellow Brew</span>
        <span>
          รูปภาพจาก <a href="https://unsplash.com" target="_blank" rel="noreferrer">Unsplash</a>
        </span>
      </footer>
    </section>
  )
}
