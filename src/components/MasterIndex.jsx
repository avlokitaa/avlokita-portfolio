import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import { field } from '../data/content'
import { Magnetic, useModal } from '../lib'
import { Silhouette, Slot } from './Art'

/* Layout on large screens, in % of the wall: l = left, t = top, w = width, pin = where the pin sits along the note's top edge.
   On small screens the notes simply stack. */
const NOTES = [
  { id: 'profile', n: '01', rot: -3, l: 0, t: 8, w: 27, pin: 50 },
  { id: 'cases', n: '02', rot: 2, l: 33.5, t: 3, w: 30, pin: 82 },
  { id: 'field', n: '03', rot: -2, l: 69, t: 12, w: 28, pin: 50 },
  { id: 'arsenal', n: '04', rot: 2.5, l: 33, t: 62, w: 31, pin: 50 },
  { id: 'dispatch', n: '05', rot: -3, l: 70, t: 66, w: 27, pin: 50 },
]
// The red string runs pin to pin in this order (indexes into NOTES)
const STRING = [0, 1, 2, 4, 3, 0]
const point = (i) => `${NOTES[i].l + (NOTES[i].w * NOTES[i].pin) / 100},${NOTES[i].t}`

const list = { show: { transition: { staggerChildren: 0.13, delayChildren: 0.6 } } }
const drop = {
  hidden: (rot) => ({ opacity: 0, y: -160, rotate: rot + 14 }),
  show: (rot) => ({ opacity: 1, y: 0, rotate: rot, transition: { type: 'spring', stiffness: 110, damping: 13 } }),
}

const Title = ({ children }) => <span className="mt-1 block font-display text-lg leading-tight font-black lg:text-xl">{children}</span>
const Num = ({ children }) => <span className="mono block text-crimson">{children}</span>

function Body({ id, n }) {
  if (id === 'profile')
    return (
      <>
        <span className="block aspect-[4/5] max-h-60 w-full overflow-hidden bg-navy">
          <Slot src="/portrait.jpg" alt="Portrait of Avlokita Pathania" className="h-full w-full object-cover" fallback={<Silhouette />} />
        </span>
        <span className="mt-3 block"><Num>{n}</Num><Title>About / Detective Profile</Title><span className="mt-2 block text-lg leading-tight">Who is on the file.</span></span>
      </>
    )
  if (id === 'cases')
    return (
      <>
        <span aria-hidden="true" className="-mt-8 mb-3 flex gap-1">
          {['01', '02', '03', '04', '05'].map((t, i) => (
            <span key={t} className={`mono rounded-t-md px-2 py-1 text-[0.6rem] tracking-normal text-parchment ${i === 0 ? 'bg-crimson' : 'bg-navy'}`}>{t}</span>
          ))}
        </span>
        <Num>{n}</Num><Title>Case Files</Title>
        <span className="mt-2 block text-lg leading-tight">Five investigations: vision, deepfakes, civic tech, DevOps, and a game.</span>
      </>
    )
  if (id === 'field')
    return (
      <>
        <Num>{n}</Num><Title>Field Experience &amp; Leadership</Title>
        <span className="mt-2 block text-lg [background:repeating-linear-gradient(180deg,transparent_0_27px,#c9d2e3_27px_28px)] leading-[28px]">
          {field.map((f) => <span key={f.role} className="block">{f.org === 'Google' ? f.role : f.org}</span>)}
        </span>
      </>
    )
  if (id === 'arsenal')
    return (
      <>
        <Num>{n}</Num><Title>Tech Arsenal</Title>
        <span className="mt-3 flex flex-wrap gap-1.5">
          {['Python', 'React', 'Flutter', 'OpenCV', 'MediaPipe', 'Docker', 'Jenkins', 'Firebase'].map((t) => <span key={t} className="tag">{t}</span>)}
        </span>
      </>
    )
  return (
    <>
      <svg aria-hidden="true" className="absolute -top-6 right-4" width="26" height="70" viewBox="0 0 26 70" fill="none" stroke="#8A99B5" strokeWidth="3"><path d="M6 60V14a7 7 0 0 1 14 0v40a4 4 0 0 1-8 0V20" /></svg>
      <Num>{n}</Num><Title>Resume Dossier</Title>
      <span className="mt-2 block pb-9 text-lg leading-tight">The full file, one page.</span>
      <span aria-hidden="true" className="mono absolute right-3 bottom-3 -rotate-6 border-[3px] border-double border-crimson px-2.5 py-1 text-[0.65rem] font-bold text-crimson">Confidential</span>
    </>
  )
}

export default function MasterIndex({ onClose, onPick }) {
  const ref = useRef(null)
  const [picked, setPicked] = useState(null)
  useModal(ref, onClose)

  // The chosen note lifts off the wall, the rest fade, then we jump.
  const choose = (id) => {
    if (picked) return
    setPicked(id)
    setTimeout(() => onPick(id), 420)
  }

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
      className="fixed inset-0 z-[80] overflow-y-auto bg-[#0b1530] [background-image:linear-gradient(rgb(138_153_181/.07)_1px,transparent_1px),linear-gradient(90deg,rgb(138_153_181/.07)_1px,transparent_1px)] [background-size:40px_40px]"
    >
      <div className="spotlight pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative mx-auto flex min-h-full max-w-6xl flex-col px-5 py-6 sm:px-8">
        <div className="flex items-center justify-between">
          <p className="mono text-slate">Detective evidence wall</p>
          <Magnetic onClick={onClose} aria-label="Close index (Esc)" className="cta cta-ghost px-3 py-2">
            <X size={18} /> Close
          </Magnetic>
        </div>
        <h2 id="index-title" className="mt-6 font-display text-3xl font-black tracking-wide uppercase sm:text-5xl">The Evidence Wall</h2>

        <div className="relative mt-12 mb-8 lg:h-[560px]">
          <svg className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <motion.polyline
              points={STRING.map(point).join(' ')}
              fill="none"
              stroke="#9E1B32"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.6, delay: 1.5, ease: 'easeInOut' }}
            />
          </svg>
          <motion.ul variants={list} initial="hidden" animate="show" className="relative grid gap-12 sm:grid-cols-2 lg:block lg:h-full">
            {NOTES.map((note) => (
              <motion.li
                key={note.id}
                custom={note.rot}
                variants={drop}
                whileHover={{ rotate: 0, y: -8, scale: 1.04, zIndex: 30 }}
                transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                style={{ '--l': `${note.l}%`, '--t': `${note.t}%`, '--w': `${note.w}%` }}
                className="relative mx-auto w-full max-w-sm focus-within:z-30 lg:absolute lg:top-[var(--t)] lg:left-[var(--l)] lg:mx-0 lg:w-[var(--w)] lg:max-w-none"
              >
                <motion.div animate={picked ? (picked === note.id ? { scale: 1.1, y: -14, opacity: 1 } : { opacity: 0.12, scale: 0.94 }) : { scale: 1, y: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 18 }}>
                  <motion.button
                    type="button"
                    onClick={() => choose(note.id)}
                    whileTap={{ scale: 0.97 }}
                    aria-label={`Open: ${note.id === 'profile' ? 'About / Detective Profile' : note.id === 'cases' ? 'Case Files' : note.id === 'field' ? 'Field Experience and Leadership' : note.id === 'arsenal' ? 'Tech Arsenal' : 'Resume Dossier'}`}
                    className="paper on-paper group relative block w-full cursor-pointer p-4 text-left text-ink"
                  >
                    <span aria-hidden="true" className="absolute -top-2.5 z-10 size-[18px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_35%_30%,#e05566,#9e1b32_55%,#38070f)] shadow-[0_4px_6px_rgb(0_0_0/.6)] transition-transform group-hover:scale-125" style={{ left: `${note.pin}%` }} />
                    <Body id={note.id} n={note.n} />
                  </motion.button>
                </motion.div>
              </motion.li>
            ))}
          </motion.ul>
        </div>
        <p className="mono mt-auto text-[0.65rem] text-slate">Click a note to pull it from the wall · Esc to close</p>
      </div>
    </motion.div>
  )
}
