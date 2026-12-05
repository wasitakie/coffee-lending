import { useEffect, useRef, useState } from 'react'
import { motion, useInView, animate } from 'framer-motion'
import { img } from '../data.js'

// เลื่อนถึงแล้วค่อยเด้งขึ้นมา
export function Reveal({ children, delay = 0, y = 40, className = '', as = 'div', ...rest }) {
  const Tag = motion[as]
  return (
    <Tag
      {...rest}
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  )
}

// รูป Unsplash + โหลดแบบ lazy + มีสีสำรองถ้ารูปโหลดไม่ได้
export function Photo({ id, alt, w = 1200, className = '', ...rest }) {
  const [failed, setFailed] = useState(false)
  if (failed) return <div className={`photo-fallback ${className}`} role="img" aria-label={alt} />
  return (
    <img
      className={className}
      src={img(id, w)}
      srcSet={`${img(id, Math.round(w / 2))} ${Math.round(w / 2)}w, ${img(id, w)} ${w}w`}
      sizes="(max-width: 768px) 100vw, 50vw"
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      {...rest}
    />
  )
}

// ตัวเลขนับขึ้นเมื่อเลื่อนมาถึง
export function CountUp({ value, decimals = 0, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, value, { duration: 1.8, ease: 'easeOut', onUpdate: (v) => setN(v) })
    return () => c.stop()
  }, [inView, value])
  const text = decimals ? n.toFixed(decimals) : Math.round(n).toLocaleString()
  return (
    <span ref={ref}>
      {text}
      {suffix}
    </span>
  )
}

// ข้อความวิ่งวนไม่รู้จบ
export function Marquee({ items }) {
  const row = [...items, ...items]
  return (
    <div className="marquee" aria-hidden="true">
      <motion.div
        className="marquee-track"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 28, ease: 'linear', repeat: Infinity }}
      >
        {row.map((t, i) => (
          <span key={i}>
            {t} <i>✦</i>
          </span>
        ))}
      </motion.div>
    </div>
  )
}

// ไอร้อนลอยขึ้นจากแก้ว
export function Steam() {
  return (
    <div className="steam" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          animate={{ y: [0, -60], opacity: [0, 0.7, 0], scaleX: [1, 1.6] }}
          transition={{ duration: 3.2, repeat: Infinity, delay: i * 0.9, ease: 'easeOut' }}
        />
      ))}
    </div>
  )
}
