import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Menu from './components/Menu.jsx'
import Gallery from './components/Gallery.jsx'
import Reviews from './components/Reviews.jsx'
import Contact from './components/Contact.jsx'
import { Marquee } from './components/Common.jsx'
import { MARQUEE } from './data.js'

export default function App() {
  return (
    // reducedMotion="user": ผู้ใช้ที่ปิดแอนิเมชันในระบบ จะเห็นแบบไม่เคลื่อนไหวเยอะ
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Hero />
        <Marquee items={MARQUEE} />
        <About />
        <Menu />
        <Gallery />
        <Reviews />
      </main>
      <Contact />
    </MotionConfig>
  )
}
