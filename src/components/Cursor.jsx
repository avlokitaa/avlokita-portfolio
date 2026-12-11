import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { Crosshair } from 'lucide-react'

const fine = typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches
const TARGETS = 'a, button, summary, input, textarea, [data-hover]'

// Spring-following ring (desktop only). Becomes a crimson inspection reticle over interactive elements.
export default function Cursor() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 480, damping: 38, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 480, damping: 38, mass: 0.4 })
  const [hover, setHover] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!fine) return
    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setVisible(true)
      setHover(Boolean(e.target.closest?.(TARGETS)))
    }
    const leave = () => setVisible(false)
    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [x, y])

  if (!fine) return null
  return (
    <motion.div aria-hidden="true" style={{ x: sx, y: sy }} className="pointer-events-none fixed top-0 left-0 z-[100]">
      <motion.div
        animate={{ width: hover ? 68 : 34, height: hover ? 68 : 34, opacity: visible ? 1 : 0, rotate: hover ? 45 : 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 22 }}
        className={`-translate-x-1/2 -translate-y-1/2 rounded-full border-2 ${hover ? 'border-crimson bg-crimson/15' : 'border-parchment/80'} grid place-items-center`}
      >
        {hover && <Crosshair size={22} className="text-crimson" />}
      </motion.div>
    </motion.div>
  )
}
