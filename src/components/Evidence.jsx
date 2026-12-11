import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Gamepad2, ImageOff, Pause, Play, X } from 'lucide-react'
import { YOUTUBE_EMBED, pipeline } from '../data/content'
import { Magnetic, useModal, useReducedMotion } from '../lib'
import { Slot } from './Art'

const lift = { whileHover: { y: -8, rotate: -1.2, scale: 1.02 }, transition: { type: 'spring', stiffness: 300, damping: 18 } }

function Pending({ path }) {
  return (
    <div className="grid aspect-[4/3] w-full place-items-center bg-ink/70 p-3 text-center">
      <div>
        <ImageOff className="mx-auto mb-2 text-slate" size={26} />
        <p className="mono text-[0.65rem] text-slate">Evidence pending</p>
        <p className="mt-1 font-mono text-[0.65rem] break-all text-parchment/80">public{path}</p>
      </div>
    </div>
  )
}

/* CASE-01 */
function Gallery({ media }) {
  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2">
        {media.images.map((src, i) => (
          <motion.figure key={src} {...lift} data-hover className="-rotate-1 bg-parchment p-2.5 pb-2 text-ink shadow-xl odd:rotate-1">
            <Slot src={src} alt={`Driver fatigue detection screenshot ${i + 1}`} className="aspect-[4/3] w-full bg-ink object-contain" fallback={<Pending path={src} />} />
            <figcaption className="mono pt-2 text-center text-[0.65rem]">Exhibit {i === 0 ? 'A' : 'B'}</figcaption>
          </motion.figure>
        ))}
      </div>
      <p className="mono mt-6 inline-block border-2 border-dashed border-slate px-3 py-1.5 text-slate">Demo footage pending</p>
    </>
  )
}

/* CASE-02 */
const BARS = Array.from({ length: 56 }, (_, i) => 12 + Math.round(Math.abs(Math.sin(i * 0.7) * Math.cos(i * 0.23)) * 72))

function Telemetry() {
  const [pos, setPos] = useState(30)
  const flagged = pos >= 55 && pos <= 70
  return (
    <div data-hover className="border border-slate/40 bg-ink/60 p-4">
      <p className="mono text-parchment">Classified audio-visual waveform &amp; gaze telemetry</p>
      <div className="relative mt-4">
        <div className="flex h-24 items-center gap-[2px]" aria-hidden="true">
          {BARS.map((h, i) => (
            <span key={i} className="bar block flex-1 bg-slate" style={{ height: `${h}%`, '--i': i, ...(i >= 31 && i <= 39 ? { background: '#9E1B32' } : {}) }} />
          ))}
        </div>
        <span aria-hidden="true" className="absolute inset-y-0 w-0.5 bg-parchment shadow-[0_0_10px_#EAE6DF]" style={{ left: `${pos}%` }} />
      </div>
      <p className="mono mt-4 text-slate">Gaze track</p>
      <svg viewBox="0 0 240 44" className="h-14 w-full" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 24L30 20 60 26 90 19 120 23 140 6 158 40 176 22 240 25" fill="none" stroke="#EAE6DF" strokeWidth="1.5" />
        <circle cx="149" cy="23" r="17" fill="none" stroke="#9E1B32" strokeWidth="1.5" strokeDasharray="3 3" />
      </svg>
      <label className="mono mt-3 block text-slate">
        Scrub timeline
        <input type="range" min="0" max="100" value={pos} onChange={(e) => setPos(Number(e.target.value))} className="mt-2 block w-full accent-[#9E1B32]" />
      </label>
      <p role="status" className={`mono mt-3 border-2 px-3 py-2 ${flagged ? 'border-crimson bg-crimson text-parchment' : 'border-slate/40 text-slate'}`}>
        {flagged ? 'Flag: gaze and audio disagree' : 'Gaze and audio consistent'}
      </p>
      <p className="mono mt-3 text-[0.62rem] text-slate">Schematic · illustration, not recorded data</p>
    </div>
  )
}

/* CASE-03 */
function VideoModal({ onClose }) {
  const ref = useRef(null)
  useModal(ref, onClose)
  const pending = YOUTUBE_EMBED.includes('https://youtube.com/shorts/9z_4flfjX5Q')
  return (
    <motion.div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label="SpotIt field recording"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[85] grid place-items-center bg-ink/90 p-4"
    >
      <motion.div initial={{ scale: 0.85, y: 40 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0 }} transition={{ type: 'spring', stiffness: 200, damping: 22 }} className="w-full max-w-3xl border border-slate/50 bg-navy p-3">
        <div className="mb-3 flex items-center justify-between">
          <p className="mono">Field recording // SpotIt</p>
          <button type="button" onClick={onClose} aria-label="Close video (Esc)" className="cta cta-ghost px-2 py-1.5"><X size={16} /></button>
        </div>
        <div className="border-y-[14px] border-ink">
          {pending ? (
            <div className="grid aspect-video place-items-center bg-ink text-center">
              <div>
                <p className="font-display text-xl">Field recording pending</p>
                <p className="mono mt-2 text-slate">Set YOUTUBE_EMBED in src/data/content.js</p>
              </div>
            </div>
          ) : (
            <iframe src={YOUTUBE_EMBED} title="SpotIt demo video" className="aspect-video w-full" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

function VideoTrigger() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <motion.button type="button" {...lift} onClick={() => setOpen(true)} className="group relative block aspect-video w-full cursor-pointer overflow-hidden border border-slate/50 bg-ink">
        <span aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,#38070f,#000_75%)]" />
        <span className="absolute inset-0 grid place-items-center">
          <span className="grid justify-items-center gap-3">
            <span className="grid size-16 place-items-center rounded-full border-2 border-parchment bg-crimson transition group-hover:scale-110"><Play size={26} /></span>
            <span className="cta cta-ghost bg-ink/70">Watch Field Recording</span>
          </span>
        </span>
      </motion.button>
      <AnimatePresence>{open && <VideoModal onClose={() => setOpen(false)} />}</AnimatePresence>
    </>
  )
}

/* CASE-04 */
function Pipeline() {
  const reduced = useReducedMotion()
  const [step, setStep] = useState(0)
  const [auto, setAuto] = useState(!reduced)
  useEffect(() => {
    if (!auto) return
    const t = setInterval(() => setStep((s) => (s + 1) % pipeline.length), 2400)
    return () => clearInterval(t)
  }, [auto])

  return (
    <div>
      <div className="relative">
        <div aria-hidden="true" className="absolute top-1/2 right-6 left-6 h-0.5 -translate-y-1/2 bg-slate/30" />
        <motion.div aria-hidden="true" className="absolute top-1/2 left-6 h-0.5 w-[calc(100%-3rem)] origin-left -translate-y-1/2 bg-crimson" animate={{ scaleX: step / (pipeline.length - 1) }} transition={{ type: 'spring', stiffness: 90, damping: 18 }} />
        <ol className="relative grid grid-cols-4 gap-2">
          {pipeline.map((s, i) => (
            <li key={s.name} className="grid justify-items-center">
              <button type="button" aria-pressed={step === i} aria-label={`Stage ${i + 1}: ${s.name}`} onClick={() => { setStep(i); setAuto(false) }} className="cursor-pointer">
                <motion.span animate={{ scale: step === i ? 1.25 : 1 }} transition={{ type: 'spring', stiffness: 300, damping: 16 }} className={`grid size-12 place-items-center rounded-full border-2 font-mono text-sm ${i <= step ? 'border-parchment bg-crimson' : 'border-slate bg-navy'} ${step === i ? 'shadow-[0_0_22px_#9E1B32]' : ''}`}>{i + 1}</motion.span>
              </button>
              <span className="mono mt-2 text-center text-[0.6rem] leading-4 sm:text-[0.65rem]">{s.name}</span>
            </li>
          ))}
        </ol>
      </div>
      <p className="mt-5 min-h-14">{pipeline[step].note}</p>
      <pre className="mt-2 min-h-36 overflow-x-auto border border-slate/40 bg-ink p-4 font-mono text-xs leading-6" aria-label="Simulated pipeline log">
        <span className="text-slate"># simulated log</span>
        {'\n'}
        {pipeline.slice(0, step + 1).flatMap((s) => s.log).join('\n')}
        <span className="caret"> ▌</span>
      </pre>
      <div className="mt-3 flex items-center justify-between gap-3">
        <button type="button" className="cta cta-ghost px-3 py-2" onClick={() => setAuto(!auto)}>{auto ? <Pause size={14} /> : <Play size={14} />} {auto ? 'Pause' : 'Play'}</button>
        <p className="mono text-[0.62rem] text-slate">Illustrative outline</p>
      </div>
    </div>
  )
}

/* CASE-05 */
const VERCEL_URL = 'https://deadline-disaster.vercel.app/'

function Preview() {
  const [open, setOpen] = useState(false)
  const [scale, setScale] = useState(0.4)
  const boxRef = useRef(null)

  useEffect(() => {
    if (!open || !boxRef.current) return
    const updateScale = () => {
      if (boxRef.current) {
        setScale(boxRef.current.offsetWidth / 1280)
      }
    }
    updateScale()
    window.addEventListener('resize', updateScale)
    return () => window.removeEventListener('resize', updateScale)
  }, [open])

  return (
    <div data-hover className="border-2 border-slate/50 bg-ink/60 p-5 text-center">
      <Gamepad2 size={40} className="mx-auto text-slate" />
      <p className="mt-2 font-display text-2xl font-bold">Deadline Disaster</p>
      <p className="mono mt-1 text-slate">Live office survival arcade · Vercel</p>

      {!open ? (
        <div className="my-5 flex min-h-36 flex-col items-center justify-center px-3">
          <p className="max-w-md text-sm text-slate/90">
            Survive Coffee Crisis, Inbox Apocalypse, Desktop Disaster, and the Meeting before your sanity hits zero.
          </p>
        </div>
      ) : (
        <div
          ref={boxRef}
          className="relative my-5 w-full overflow-hidden border border-slate/40 bg-black"
          style={{ height: `${720 * scale}px` }}
        >
          <iframe
            src={VERCEL_URL}
            title="Deadline Disaster Live Game"
            className="absolute left-0 top-0 h-[720px] w-[1280px] origin-top-left border-0"
            style={{ transform: `scale(${scale})` }}
            allow="fullscreen"
          />
        </div>
      )}

      <div className="flex flex-wrap items-center justify-center gap-3">
        <Magnetic onClick={() => setOpen((v) => !v)} className="cta cta-primary">
          <Play size={14} /> {open ? 'Close embedded game' : 'Play live preview'}
        </Magnetic>

        <a
          href={VERCEL_URL}
          target="_blank"
          rel="noreferrer"
          className="cta border border-slate/50 px-4 py-2 font-mono text-xs uppercase tracking-wider text-slate hover:border-crimson hover:text-white transition"
        >
          Open full screen ↗
        </a>
      </div>

      <p className="mono mt-4 text-[0.62rem] text-slate">LIVE DEPLOYMENT // VERCEL</p>
    </div>
  )
}

export default function Evidence({ media }) {
  if (media.type === 'gallery') return <Gallery media={media} />
  if (media.type === 'telemetry') return <Telemetry />
  if (media.type === 'video') return <VideoTrigger />
  if (media.type === 'pipeline') return <Pipeline />
  return <Preview />
}