import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import Lenis from 'lenis'

/* ---------- Lenis smooth scroll ---------- */
const ScrollCtx = createContext(null)
export const useScrollApi = () => useContext(ScrollCtx)

export function SmoothScroll({ children }) {
  const lenis = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const instance = new Lenis({ lerp: 0.1 })
    lenis.current = instance
    let raf = requestAnimationFrame(function loop(t) {
      instance.raf(t)
      raf = requestAnimationFrame(loop)
    })
    return () => {
      cancelAnimationFrame(raf)
      instance.destroy()
      lenis.current = null
    }
  }, [])

  const api = useMemo(
    () => ({
      scrollTo(id) {
        const el = document.getElementById(id)
        if (!el) return
        if (lenis.current) lenis.current.scrollTo(el, { offset: -56 })
        else el.scrollIntoView()
      },
      lock() {
        lenis.current?.stop()
        document.documentElement.style.overflow = 'hidden'
      },
      unlock() {
        lenis.current?.start()
        document.documentElement.style.overflow = ''
      },
    }),
    [],
  )
  return <ScrollCtx.Provider value={api}>{children}</ScrollCtx.Provider>
}

/* ---------- Shared motion presets ---------- */
export const reveal = {
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { type: 'spring', stiffness: 90, damping: 18 },
}

export function SectionHead({ kicker, title }) {
  return (
    <div className="mb-10">
      <motion.p {...reveal} className="mono text-slate">{kicker}</motion.p>
      <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2">
        <motion.h2
          initial={{ clipPath: 'inset(0 100% 0 0)', x: -40 }}
          whileInView={{ clipPath: 'inset(0 0% 0 0)', x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          className="font-display text-3xl font-black tracking-wide uppercase sm:text-5xl"
        >
          {title}
        </motion.h2>
        <motion.span
          initial={{ opacity: 0, scale: 2.4, rotate: -14 }}
          whileInView={{ opacity: 1, scale: 1, rotate: -4 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.7 }}
          className="mono border-[3px] border-double border-crimson px-2 py-1 text-[0.65rem] text-parchment"
        >
          FILED
        </motion.span>
      </div>
    </div>
  )
}

/* ---------- Magnetic spring button ---------- */
export function Magnetic({ as = 'button', strength = 0.25, className = '', children, ...props }) {
  const Comp = as === 'a' ? motion.a : motion.button
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 16 })
  const sy = useSpring(y, { stiffness: 220, damping: 16 })
  const move = (e) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - r.left - r.width / 2) * strength)
    y.set((e.clientY - r.top - r.height / 2) * strength)
  }
  const reset = () => {
    x.set(0)
    y.set(0)
  }
  return (
    <Comp
      {...props}
      style={{ x: sx, y: sy }}
      onPointerMove={move}
      onPointerLeave={reset}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      className={className}
    >
      {children}
    </Comp>
  )
}

/* ---------- Modal behaviour: Esc, focus trap, scroll lock, focus return ---------- */
export function useModal(ref, onClose) {
  const scroll = useScrollApi()
  const close = useRef(onClose)
  close.current = onClose

  useEffect(() => {
    const previous = document.activeElement
    scroll.lock()
    const el = ref.current
    const focusable = () => [...el.querySelectorAll('a[href], button:not([disabled]), textarea, input, [tabindex]:not([tabindex="-1"])')]
    focusable()[0]?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        close.current()
      }
      if (e.key === 'Tab') {
        const items = focusable()
        if (!items.length) return
        const first = items[0]
        const last = items[items.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      scroll.unlock()
      previous?.focus?.()
    }
  }, [ref, scroll])
}

export function useReducedMotion() {
  const [reduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  return reduced
}
