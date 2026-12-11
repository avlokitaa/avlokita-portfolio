import { useRef } from 'react'
import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import { menu } from '../data/content'
import { Magnetic, useModal } from '../lib'

const list = { show: { transition: { staggerChildren: 0.09, delayChildren: 0.45 } } }
const item = { hidden: { opacity: 0, x: -70 }, show: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 120, damping: 16 } } }

export default function MasterIndex({ onClose, onPick }) {
  const ref = useRef(null)
  useModal(ref, onClose)
  return (
    <motion.div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-labelledby="index-title"
      data-lenis-prevent
      initial={{ clipPath: 'inset(0 0 100% 0)' }}
      animate={{ clipPath: 'inset(0 0 0% 0)' }}
      exit={{ clipPath: 'inset(100% 0 0 0)' }}
      transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[80] overflow-y-auto bg-navy"
    >
      <div className="spotlight pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="relative mx-auto flex min-h-full max-w-5xl flex-col px-5 py-6 sm:px-8">
        <div className="flex items-center justify-between">
          <p className="mono text-slate">Detective Evidence Board</p>
          <Magnetic onClick={onClose} aria-label="Close index (Esc)" className="cta cta-ghost px-3 py-2">
            <X size={18} /> Close
          </Magnetic>
        </div>
        <h2 id="index-title" className="mt-10 font-display text-3xl font-black tracking-wide uppercase sm:text-5xl">Master Index</h2>
        <motion.ul variants={list} initial="hidden" animate="show" className="relative my-10 space-y-3 border-l border-dashed border-crimson pl-5 sm:pl-8">
          {menu.map((m, i) => (
            <motion.li key={m.id} variants={item} className="relative">
              <span aria-hidden="true" className="absolute top-1/2 -left-[1.6rem] size-3 -translate-y-1/2 rounded-full border-2 border-parchment bg-crimson sm:-left-[2.35rem]" />
              <motion.button
                type="button"
                onClick={() => onPick(m.id)}
                whileHover={{ x: 14, backgroundColor: 'rgb(0 0 0 / .45)' }}
                whileTap={{ scale: 0.98 }}
                className="flex w-full cursor-pointer items-baseline gap-5 border border-slate/30 bg-ink/30 px-5 py-4 text-left hover:border-crimson"
              >
                <span className="mono text-crimson">0{i + 1}</span>
                <span className="font-display text-xl font-bold tracking-wide uppercase sm:text-3xl">{m.label}</span>
              </motion.button>
            </motion.li>
          ))}
        </motion.ul>
        <p className="mono mt-auto text-[0.65rem] text-slate">Press Esc to close · Select a file to jump to it</p>
      </div>
    </motion.div>
  )
}
