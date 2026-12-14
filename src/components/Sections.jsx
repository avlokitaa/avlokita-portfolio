import { motion, useScroll, useSpring, AnimatePresence, useMotionValue, useTransform, useReducedMotion, animate } from 'framer-motion'
import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { Award, ChevronLeft, ChevronRight, Eye, FileText, X } from 'lucide-react'
import { arsenal, certifications, field } from '../data/content'
import { Magnetic, SectionHead, reveal, useModal } from '../lib'
import { Silhouette, Slot } from './Art'

const DOSSIER_DATA = {
  bio: {
    tag: 'SECTION 01 // WHO I AM',
    title: 'Investigator Overview',
    lead: 'Computer Science undergrad at BMS College of Engineering, Bengaluru (Class of 2028 · CGPA 8.69/10), engineering computer vision pipelines, full-stack web & mobile apps, and cloud-automated systems.',
    paragraphs: [
      'I like building software that bridges hard technical problems with intentional visual storytelling—from real-time facial landmark fatigue detection in Python to cross-platform civic tools in Flutter and containerized web architectures with Docker and Jenkins.',
      'Outside the terminal, I serve as Management Head for GDG On Campus BMSCE and Google Student Ambassador (organizing hands-on workshops on Gemini API, Firebase, and Cloud Functions for 200+ peers), lead community & social media for the BMSCE Alumni Network, and bring an editorial lens from my content internship at Lighthouse and editing Rotaract’s annual newsletter, Pragati.'
    ],
    highlights: [
      { label: 'Academic Standing', value: '8.69 / 10 CGPA · B.E. CSE (2028)' },
      { label: 'Community Command', value: 'GDG Management Head & Google Student Ambassador' },
      { label: 'Competitive Proof', value: '8th / 35 Teams @ TENSOR 2026 Deepfake Hackathon' },
    ],
  },
  desk: {
    tag: 'SECTION 02 // CURRENTLY ON MY DESK',
    title: 'Active Investigations & Research',
    items: [
      {
        status: 'ACTIVE PAPER',
        title: 'Real-Time Driver Fatigue Detection Research Paper',
        desc: 'Formalizing our MediaPipe Face Landmarker, EAR/MOR, sliding-window PERCLOS, and CLAHE low-light adaptive pipeline into a peer-reviewed conference manuscript.',
      },
      {
        status: 'IN DEPLOYMENT',
        title: 'Two-Tier Containerized Web Application',
        desc: 'Architecting multi-service Docker containers with automated Jenkins CI/CD build and cloud deployment pipelines.',
      },
      {
        status: 'DEEP DIVE',
        title: 'Foundational Math & Systems Craft',
        desc: 'Working through 3Blue1Brown’s Essence of Linear Algebra & Calculus alongside refining interactive frontend motion engineering.',
      },
    ],
  },
  offDuty: {
    tag: 'SECTION 03 // OFF-DUTY FIELD NOTES',
    title: 'Beyond the Terminal',
    notes: [
      {
        pin: 'AESTHETIC & DESIGN',
        text: 'Drawn to dark academia, 1980s/90s Polaroid film grain, detective mysteries, and tactile UI details that feel like physical artifacts.',
      },
      {
        pin: 'STORYTELLING & MEDIA',
        text: 'Spent 6 months interviewing alumni and professionals at Lighthouse non-profit and served as Public Image Director for Rotaract BMSCE.',
      },
      {
        pin: 'OFF-HOURS LOG',
        text: 'Pacing German & Chinese study between semesters, pottery workshops in Bengaluru, Genshin Impact runs, and late-night debugging sprints.',
      },
    ],
  },
}

/* ---------- shared bits ---------- */
const Photo = ({ className = '' }) => (
  <Slot
    src="/portrait.jpg"
    alt="Avlokita Pathania"
    className={className}
    fallback={
      <Slot
        src="/portrait.png"
        alt="Avlokita Pathania"
        className={className}
        fallback={<span className="block h-full w-full bg-navy"><Silhouette /></span>}
      />
    }
  />
)

function ClipboardModal({ initialTab = 'bio', origin, onClose }) {
  const ref = useRef(null)
  useModal(ref, onClose)
  const [tab, setTab] = useState(initialTab)

  return (
    <motion.div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-labelledby="clipboard-dossier-title"
      data-lenis-prevent
      onClick={(e) => e.target === e.currentTarget && onClose()}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[85] overflow-y-auto bg-ink/90 p-4 backdrop-blur-xs sm:p-8"
    >
      <motion.div
        // Picked up from wherever it was lying: grows out of the clicked object
        initial={{ x: origin?.dx ?? 0, y: origin?.dy ?? 90, scale: origin ? 0.3 : 0.92, rotate: origin ? 0 : -2, opacity: 0 }}
        animate={{ x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 }}
        exit={{ y: 60, scale: 0.94, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 175, damping: 21 }}
        className="relative mx-auto mt-4 max-w-3xl rounded-xl border-2 border-[#4a2e1b] bg-gradient-to-b from-[#3a2214] via-[#2b180d] to-[#1e1008] p-3 pt-10 shadow-[0_35px_90px_#000] sm:p-5 sm:pt-12"
      >
        <div aria-hidden="true" className="absolute -top-4 left-1/2 flex h-11 w-44 -translate-x-1/2 flex-col items-center justify-end rounded-t-lg border border-[#d4af37]/60 bg-gradient-to-b from-[#b8923a] via-[#8c6b23] to-[#5e4512] pb-1.5 shadow-[0_8px_20px_rgba(0,0,0,0.85)]">
          <span className="h-2.5 w-2.5 rounded-full border border-ink/50 bg-ink/80" />
          <span className="mt-1 h-1 w-36 rounded-full bg-black/35" />
        </div>

        <div className="paper on-paper relative p-6 text-ink sm:p-10">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-ink/25 pb-5">
            <div>
              <p className="mono text-crimson">INVESTIGATOR DOSSIER // SUBJECT FILE 2028</p>
              <h2 id="clipboard-dossier-title" className="mt-1 font-display text-2xl font-black sm:text-4xl">Avlokita Pathania</h2>
              <p className="mono mt-1 text-[0.68rem] text-navy">B.E. COMPUTER SCIENCE &amp; ENGINEERING · BMSCE BENGALURU</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="mono hidden -rotate-3 border-2 border-double border-crimson px-2.5 py-1 text-[0.65rem] font-bold text-crimson sm:inline-block">VERIFIED DOSSIER</span>
              <button type="button" onClick={onClose} aria-label="Set clipboard down (Esc)" className="cta border-ink px-3 py-2 text-[0.65rem]">
                <X size={14} /> Set down
              </button>
            </div>
          </div>

          <div role="tablist" aria-label="Dossier sections" className="mt-5 flex flex-wrap gap-2 border-b border-ink/20 pb-4">
            {[
              { id: 'bio', label: '01 // Who I Am' },
              { id: 'desk', label: '02 // On My Desk' },
              { id: 'offDuty', label: '03 // Off-Duty Notes' },
            ].map((t) => (
              <button
                key={t.id}
                role="tab"
                type="button"
                aria-selected={tab === t.id}
                onClick={() => setTab(t.id)}
                className={`cursor-pointer border px-3.5 py-1.5 font-mono text-xs tracking-wider uppercase transition ${tab === t.id ? 'border-crimson bg-crimson text-parchment' : 'border-ink/35 bg-ink/5 text-ink hover:border-ink'}`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="mt-6">
            {tab === 'bio' && (
              <div className="space-y-5">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                  <div className="w-28 shrink-0 -rotate-2 border border-ink/25 bg-white p-1.5 pb-4 shadow-md sm:w-32">
                    <span className="block aspect-square w-full overflow-hidden"><Photo className="h-full w-full object-cover" /></span>
                    <p className="mt-1.5 text-center font-mono text-[0.55rem] text-navy">ID // A. PATHANIA</p>
                  </div>
                  <div className="space-y-3">
                    <p className="font-serif text-xl leading-snug font-semibold text-ink">{DOSSIER_DATA.bio.lead}</p>
                    {DOSSIER_DATA.bio.paragraphs.map((p, idx) => (
                      <p key={idx} className="text-base leading-relaxed text-ink/90">{p}</p>
                    ))}
                  </div>
                </div>
                <div className="grid gap-3 border-t border-ink/20 pt-5 sm:grid-cols-3">
                  {DOSSIER_DATA.bio.highlights.map((h) => (
                    <div key={h.label} className="border border-ink/25 bg-ink/5 p-3">
                      <p className="mono text-[0.6rem] text-crimson">{h.label}</p>
                      <p className="mt-1 font-mono text-xs font-semibold text-ink">{h.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'desk' && (
              <div className="space-y-4">
                <p className="mono text-navy">{DOSSIER_DATA.desk.tag}</p>
                {DOSSIER_DATA.desk.items.map((item) => (
                  <div key={item.title} className="border border-ink/25 bg-ink/5 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-lg font-bold text-ink">{item.title}</h3>
                      <span className="mono border border-crimson px-2 py-0.5 text-[0.6rem] text-crimson">{item.status}</span>
                    </div>
                    <p className="mt-2 text-base leading-relaxed text-ink/90">{item.desc}</p>
                  </div>
                ))}
              </div>
            )}

            {tab === 'offDuty' && (
              <div className="space-y-4">
                <p className="mono text-navy">{DOSSIER_DATA.offDuty.tag}</p>
                <div className="grid gap-4 sm:grid-cols-3">
                  {DOSSIER_DATA.offDuty.notes.map((n, i) => (
                    <div key={n.pin} className={`border border-ink/25 bg-[#f4efe6] p-4 shadow-sm ${i === 1 ? 'sm:rotate-1' : i === 2 ? 'sm:-rotate-1' : ''}`}>
                      <p className="mono text-[0.62rem] text-crimson">{n.pin}</p>
                      <p className="mt-2 text-base leading-snug text-ink/90">{n.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <p className="mono mt-6 border-t border-ink/20 pt-3 text-[0.62rem] text-navy">STATUS: ACTIVE INVESTIGATION // BENGALURU, IN · PRESS ESC TO RETURN TO OFFICE</p>
        </div>
      </motion.div>
    </motion.div>
  )
}

/* =====================================================================
   THE DETECTIVE OFFICE: everything below is built from DOM, SVG, CSS
   and Framer Motion. No background photos.
   Sizes use cqmin (1% of the smaller side of each wall) so the room
   scales from phone to desktop.
   ===================================================================== */
const RoomCtx = createContext(null)
const useRoom = () => useContext(RoomCtx)
const u = (n) => `${n}cqmin`
const fs = (n, min = 7) => ({ fontSize: `max(${min}px, ${n}cqmin)` })
const rot13 = (s) => s.replace(/[A-Z]/g, (c) => String.fromCharCode(((c.charCodeAt(0) - 65 + 13) % 26) + 65))

// Centre-anchored absolutely positioned prop. Uses CSS `translate` so Framer transforms stay free.
function Pos({ l, t, w, h, z = 10, className = '', style, as: Tag = 'div', children, ...rest }) {
  return (
    <Tag
      className={`absolute ${className}`}
      style={{ left: `${l}%`, top: `${t}%`, width: w && u(w), height: h && u(h), zIndex: z, translate: '-50% -50%', ...style }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

// Parallax plane: k = % shift as the camera pans, m = px shift following the mouse.
function Layer({ i, k = 0, m = 0, z = 0, bleed = 0, children }) {
  const { cam, mx, my } = useRoom()
  const x = useTransform(cam, (c) => `${(c - i) * k}%`)
  const px = useTransform(mx, (v) => v * m)
  const py = useTransform(my, (v) => v * m * 0.6)
  return (
    <motion.div aria-hidden={z === 0 ? 'true' : undefined} style={{ x, zIndex: z, left: `${-bleed}%`, right: `${-bleed}%` }} className="absolute inset-y-0">
      <motion.div style={{ x: px, y: py }} className="absolute -inset-3">{children}</motion.div>
    </motion.div>
  )
}

// Hover/touch 3D tilt wrapper
function Tilt({ as: Tag = motion.button, max = 9, lift = -8, className = '', style, children, ...rest }) {
  const rx = useSpring(0, { stiffness: 220, damping: 18 })
  const ry = useSpring(0, { stiffness: 220, damping: 18 })
  const move = (e) => {
    if (e.pointerType === 'touch') return
    const r = e.currentTarget.getBoundingClientRect()
    ry.set(((e.clientX - r.left) / r.width - 0.5) * max * 2)
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * max * 2)
  }
  const leave = () => { rx.set(0); ry.set(0) }
  return (
    <Tag
      onPointerMove={move}
      onPointerLeave={leave}
      whileHover={{ y: lift, scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 800, ...style }}
      className={className}
      {...rest}
    >
      {children}
    </Tag>
  )
}

function Cast({ w, h, l, t, z = 8, dx = 3 }) {
  const { lamp } = useRoom()
  return (
    <motion.span aria-hidden="true" className="pointer-events-none absolute rounded-[50%] bg-black blur-[6px]" initial={false}
      animate={{ opacity: lamp ? 0.62 : 0.3, x: lamp ? u(dx) : u(dx * 0.3), scaleX: lamp ? 1.25 : 0.9 }} transition={{ duration: 0.5 }}
      style={{ left: `${l}%`, top: `${t}%`, width: u(w), height: u(h), zIndex: z, translate: '-50% -50%' }} />
  )
}

const Tag = ({ children, show }) => (
  <span
    aria-hidden="true"
    style={fs(1.9, 8)}
    className={`mono pointer-events-none absolute -top-[2.4cqmin] left-1/2 -translate-x-1/2 rounded border border-crimson bg-ink/90 px-[1.2cqmin] py-[0.4cqmin] whitespace-nowrap text-parchment transition ${show ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100'}`}
  >
    {children}
  </span>
)

// Shared SVG gradients (referenced by url(#...) from every prop)
function Defs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="g-brass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e7c872" /><stop offset=".45" stopColor="#b8923a" /><stop offset="1" stopColor="#5e4512" />
        </linearGradient>
        <linearGradient id="g-brassH" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#6d5217" /><stop offset=".4" stopColor="#f0d98c" /><stop offset="1" stopColor="#6d5217" />
        </linearGradient>
        <linearGradient id="g-shade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2f8a62" /><stop offset=".55" stopColor="#14543a" /><stop offset="1" stopColor="#0a2e20" />
        </linearGradient>
        <radialGradient id="g-glass" cx=".35" cy=".3" r=".8">
          <stop offset="0" stopColor="#ffffff" stopOpacity=".55" /><stop offset=".5" stopColor="#bcd4ee" stopOpacity=".18" /><stop offset="1" stopColor="#8fb1d8" stopOpacity=".32" />
        </radialGradient>
        <linearGradient id="g-mug" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#c9c1b2" /><stop offset=".4" stopColor="#f6f1e6" /><stop offset="1" stopColor="#b6ad9c" />
        </linearGradient>
        <marker id="m-arrow" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L8 4L0 8z" fill="#cfe0ff" /></marker>
      </defs>
    </svg>
  )
}

/* ---------- Back wall shared by all three views ---------- */
function Wall({ i, children }) {
  return (
    <Layer i={i} k={7} m={7} bleed={9}>
      <div className="absolute inset-0 blur-[0.7px] [background:repeating-linear-gradient(90deg,rgb(138_153_181/.05)_0_2px,transparent_2px_22px),linear-gradient(180deg,#0c1834,#101f3f_60%,#0d1b38)]" />
      <div className="absolute inset-x-0 top-[46%] h-[1.6cqmin] bg-[#1d3260] shadow-[0_2px_6px_#000]" />
      <div className="wainscot absolute inset-x-0 top-[47.6%] bottom-0 grid grid-cols-6 gap-[1.4cqmin] p-[1.4cqmin]">
        {Array.from({ length: 6 }, (_, n) => (
          <div key={n} className="border border-black/50 shadow-[inset_0_0_0_0.35cqmin_rgb(138_153_181/.12),inset_0_1cqmin_2cqmin_rgb(0_0_0/.35)]" />
        ))}
      </div>
      {children}
    </Layer>
  )
}

function NightWindow() {
  const drops = useMemo(() => Array.from({ length: 30 }, (_, n) => ({ l: (n * 37) % 100, d: 0.7 + ((n * 7) % 5) * 0.14, dl: -(((n * 13) % 10) / 6), h: 9 + (n % 4) * 6 })), [])
  const towers = [[4, 30], [20, 46], [36, 24], [50, 38], [66, 52], [82, 28]]
  return (
    <div style={{ left: '50%', top: '25%', width: u(30), height: u(40), translate: '-50% -50%' }} className="absolute">
      <div className="absolute inset-0 overflow-hidden rounded-t-[50%] border-[#2a1a12] bg-gradient-to-b from-[#0a1230] via-[#18285a] to-[#46304c] shadow-[0_0_8cqmin_rgb(120_150_220/.25),inset_0_0_4cqmin_#000]" style={{ borderWidth: u(1.1) }}>
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_110%,rgb(255_170_90/.55),transparent_62%)]" />
        {towers.map(([l, h], n) => (
          <span key={n} className="absolute bottom-0 w-[18%] bg-[#070d20] [background-image:radial-gradient(#ffd98a_0.8px,transparent_1.2px)] [background-size:6px_8px]" style={{ left: `${l}%`, height: `${h}%` }} />
        ))}
        {drops.map((d, n) => (
          <span key={n} className="rain absolute top-0 w-px bg-gradient-to-b from-transparent to-[#b9c8e8]/70" style={{ left: `${d.l}%`, height: `${d.h}%`, '--d': `${d.d}s`, '--delay': `${d.dl}s` }} />
        ))}
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgb(210_222_245/.28),transparent_70%),radial-gradient(ellipse_at_20%_20%,rgb(210_222_245/.12),transparent_50%)] backdrop-blur-[0.5px]" />
        {[[22, 0, 6.5, 70], [48, 2.6, 8.4, 95], [71, 1.2, 7.2, 80], [35, 4.4, 9.5, 60]].map(([l, dl, d, run], n) => (
          <span key={n} className="drip absolute top-[8%] flex flex-col items-center" style={{ left: `${l}%`, '--delay': `${dl}s`, '--d': `${d}s`, '--run': `${run}%` }}>
            <span className="h-[1.6cqmin] w-px bg-gradient-to-b from-transparent to-white/40" />
            <span className="size-[0.9cqmin] rounded-full bg-white/60 shadow-[0_0_2px_#fff]" />
          </span>
        ))}
        <span className="absolute inset-y-0 left-1/2 w-[0.8cqmin] -translate-x-1/2 bg-[#2a1a12]" />
        <span className="absolute inset-x-0 top-[44%] h-[0.8cqmin] bg-[#2a1a12]" />
      </div>
      <div className="absolute -bottom-[1.4cqmin] left-1/2 h-[1.8cqmin] w-[118%] -translate-x-1/2 rounded-sm bg-gradient-to-b from-[#4a2e1b] to-[#2a1a12] shadow-[0_6px_10px_#000]" />
    </div>
  )
}

function Plaque() {
  return (
    <Pos l={19} t={27} w={19} h={7} z={2}>
      <div className="glint relative flex h-full w-full flex-col items-center justify-center rounded-[0.5cqmin] border border-[#f0d98c]/60 bg-gradient-to-b from-[#c9a24a] to-[#6d5217] text-center text-[#2a1a07] shadow-[0_6px_10px_#000]">
        <span className="font-display font-black tracking-wider" style={fs(1.9, 6)}>A. PATHANIA</span>
        <span className="mono" style={fs(1.3, 5)}>CONSULTING DETECTIVE</span>
      </div>
    </Pos>
  )
}

/* ---------- VIEW 02 // DESK ---------- */
function Lamp() {
  const { lamp, setLamp } = useRoom()
  const [pull, setPull] = useState(false)
  const toggle = () => { setPull(true); setLamp((v) => !v); setTimeout(() => setPull(false), 200) }
  return (
    <Pos l={16} t={55} w={27} h={38} z={14}>
      <button type="button" onClick={toggle} aria-pressed={lamp} aria-label={`Banker's desk lamp, ${lamp ? 'on' : 'off'}. Pull the chain to switch it.`} className="group relative block h-full w-full cursor-pointer focus-visible:outline-offset-4">
        <Tag>[ PULL CHAIN ]</Tag>
        <svg viewBox="0 0 100 140" className="h-full w-full overflow-visible drop-shadow-[0_1.6cqmin_1.2cqmin_rgb(0_0_0/.7)]">
          <ellipse cx="50" cy="130" rx="34" ry="8" fill="url(#g-brass)" />
          <path d="M24 130 Q26 112 50 110 Q74 112 76 130Z" fill="url(#g-brass)" />
          <rect x="46" y="62" width="8" height="50" fill="url(#g-brassH)" />
          <motion.ellipse cx="50" cy="64" rx="38" ry="9" fill="#ffd27a" animate={{ opacity: lamp ? 0.95 : 0 }} style={{ filter: 'blur(3px)' }} />
          <path d="M10 52 C10 22 90 22 90 52 L90 60 Q50 70 10 60Z" fill="url(#g-shade)" stroke="#06190f" strokeWidth="1" />
          <path d="M20 40 C32 29 68 29 80 40" stroke="#fff" strokeOpacity=".28" strokeWidth="3" fill="none" strokeLinecap="round" />
          <ellipse cx="50" cy="60" rx="40" ry="6" fill="url(#g-brass)" opacity=".9" />
          <motion.g animate={{ y: pull ? 12 : 0 }} transition={{ type: 'spring', stiffness: 400, damping: 14 }}>
            <line x1="80" y1="62" x2="80" y2="90" stroke="#d9b867" strokeWidth="1.4" strokeDasharray="1.6 1.4" />
            <circle cx="80" cy="93" r="3.6" fill="url(#g-brass)" stroke="#5e4512" strokeWidth=".6" />
          </motion.g>
        </svg>
      </button>
    </Pos>
  )
}

function Clipboard({ onOpen, hidden }) {
  const ref = useRef(null)
  return (
    <Pos l={50} t={63} w={40} h={54} z={11} style={{ perspective: 900 }}>
      <Tilt ref={ref} onClick={() => onOpen('bio', ref.current)} animate={{ opacity: hidden ? 0 : 1 }} aria-label="Open the investigator's clipboard dossier" className="group relative block h-full w-full cursor-pointer text-left">
        <Tag>[ OPEN DOSSIER ]</Tag>
        {/* board */}
        <span className="wood-oak tex-wood absolute inset-0 rounded-[0.8cqmin] border border-[#4a2a10] shadow-[0_2.4cqmin_3cqmin_rgb(0_0_0/.75),inset_0_0_0_0.4cqmin_rgb(255_235_200/.18)]" />
        {/* clip */}
        <span aria-hidden="true" className="absolute -top-[2cqmin] left-1/2 z-20 h-[7cqmin] w-[17cqmin] -translate-x-1/2 rounded-t-[0.9cqmin] border border-[#f0d98c]/60 bg-gradient-to-b from-[#e7c872] via-[#b8923a] to-[#5e4512] shadow-[0_1cqmin_1.6cqmin_rgb(0_0_0/.7)]">
          <span className="absolute top-[1.2cqmin] left-1/2 size-[1.8cqmin] -translate-x-1/2 rounded-full bg-black/70" />
          <span className="absolute bottom-[1cqmin] left-[12%] h-[0.7cqmin] w-[76%] rounded-full bg-black/35" />
        </span>
        {/* sheets */}
        <span aria-hidden="true" className="absolute inset-x-[8%] top-[9%] bottom-[7%] rotate-[1.6deg] bg-[#ddd6c8] shadow-md" />
        <span className="tex-paper absolute inset-x-[7%] top-[8%] bottom-[6%] overflow-hidden bg-gradient-to-b from-[#eae6df] to-[#e0dbd0] p-[3cqmin] text-ink shadow-md">
          <span className="mono block text-crimson" style={fs(1.55, 6)}>SUBJECT DOSSIER //</span>
          <span className="block font-display leading-tight font-black" style={fs(3.3, 11)}>AVLOKITA PATHANIA</span>
          <span className="mono mt-[1cqmin] block text-navy" style={fs(1.45, 6)}>B.E. CSE · BMSCE · CLASS OF 2028</span>
          <span aria-hidden="true" className="mt-[2cqmin] block space-y-[1.5cqmin]">
            {[92, 80, 86, 60].map((w, n) => <span key={n} className="block h-px bg-navy/35" style={{ width: `${w}%` }} />)}
          </span>
          <span className="mono absolute bottom-[2.4cqmin] left-[3cqmin] block -rotate-6 border-2 border-double border-crimson px-[1cqmin] py-[0.3cqmin] font-bold text-crimson" style={fs(1.5, 6)}>VERIFIED</span>
          {/* clipped polaroid */}
          <span className="absolute right-[2cqmin] bottom-[2.4cqmin] w-[15.5cqmin] rotate-[5deg] bg-white p-[0.9cqmin] pb-[2.6cqmin] shadow-[0_1cqmin_1.6cqmin_rgb(0_0_0/.45)]">
            <span aria-hidden="true" className="absolute -top-[1.6cqmin] left-1/2 h-[3.4cqmin] w-[1.2cqmin] -translate-x-1/2 rounded-full border border-[#b8923a] bg-transparent" />
            <span className="block aspect-square overflow-hidden"><Photo className="h-full w-full object-cover" /></span>
          </span>
        </span>
      </Tilt>
    </Pos>
  )
}

function Paperweight() {
  const [open, setOpen] = useState(false)
  return (
    <Pos l={28} t={88} w={23} h={14} z={13}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(true)}
        onPointerLeave={(e) => e.pointerType === 'mouse' && setOpen(false)}
        aria-expanded={open}
        aria-label="Brass paperweight, 8.69 out of 10 CGPA. Show academic details."
        className="group relative block h-full w-full cursor-pointer"
      >
        <span data-on={open} className="glint absolute inset-0 rounded-[50%_50%_14%_14%/70%_70%_14%_14%] border border-[#f0d98c]/70 bg-gradient-to-b from-[#f0d98c] via-[#b8923a] to-[#5e4512] shadow-[0_1.6cqmin_1.6cqmin_rgb(0_0_0/.7),inset_0_-1cqmin_1.4cqmin_rgb(0_0_0/.3)]">
          <span className="mono absolute inset-x-0 top-[34%] text-center font-bold tracking-wider text-[#3a2808] [text-shadow:0_1px_0_rgb(255_240_190/.7)]" style={fs(2.3, 8)}>8.69 / 10</span>
          <span className="mono absolute inset-x-0 top-[62%] text-center text-[#3a2808] [text-shadow:0_1px_0_rgb(255_240_190/.7)]" style={fs(1.5, 6)}>CGPA</span>
        </span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.span
            role="status"
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.92 }}
            className="mono pointer-events-none absolute bottom-[115%] left-1/2 z-30 w-[34cqmin] -translate-x-1/2 border border-[#f0d98c]/70 bg-[#1b1206]/95 p-[1.6cqmin] text-[#f0d98c] shadow-xl"
            style={fs(1.8, 8)}
          >
            ACADEMIC RECORD<br /><span className="text-parchment">B.E. CSE · BMSCE Bengaluru · Class of 2028</span>
          </motion.span>
        )}
      </AnimatePresence>
    </Pos>
  )
}

function Mug() {
  return (
    <Pos l={80} t={78} w={17} h={22} z={13}>
      <svg viewBox="0 0 80 100" className="h-full w-full overflow-visible drop-shadow-[0_1.4cqmin_1cqmin_rgb(0_0_0/.65)]" aria-hidden="true">
        <ellipse cx="38" cy="92" rx="26" ry="5" fill="#000" opacity=".4" />
        <path d="M54 52 C72 50 72 76 54 76" stroke="url(#g-mug)" strokeWidth="6" fill="none" strokeLinecap="round" />
        <path d="M12 42 H64 V78 Q64 90 52 90 H24 Q12 90 12 78Z" fill="url(#g-mug)" />
        <rect x="12" y="58" width="52" height="8" fill="#9e1b32" />
        <text x="38" y="64.4" textAnchor="middle" fontSize="5" fontFamily="JetBrains Mono, monospace" fill="#eae6df" letterSpacing="1.2">NIGHT SHIFT</text>
        <ellipse cx="38" cy="42" rx="26" ry="6" fill="#c9c1b2" />
        <ellipse cx="38" cy="43" rx="22" ry="4.6" fill="#2a140a" />
        {[24, 38, 52].map((x, n) => (
          <path key={x} className="steam" style={{ '--delay': `${n * 0.9}s` }} d={`M${x} 38 q-5 -9 0 -16 t0 -16`} stroke="#eae6df" strokeOpacity=".7" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        ))}
      </svg>
    </Pos>
  )
}

function Magnifier() {
  const [lens, setLens] = useState(false)
  return (
    <>
      <Pos l={62} t={90.5} w={34} z={7} className="pointer-events-none text-center" aria-hidden="true">
        <span className="mono block tracking-[0.18em] text-[#d9c08a]/25" style={fs(2.1, 7)}>{rot13('FOLLOW THE EVIDENCE')}</span>
        <motion.span className="mono block tracking-[0.12em] text-[#f0d98c]" style={fs(2.1, 7)} initial={false} animate={{ opacity: lens ? 1 : 0, filter: lens ? 'blur(0px)' : 'blur(3px)' }} >
          <span className="absolute inset-x-0 top-0">FOLLOW THE EVIDENCE</span>
          <span className="absolute inset-x-0 top-[130%] text-[#d9c08a]/80" style={fs(1.5, 6)}>12.9716° N · 77.5946° E</span>
        </motion.span>
      </Pos>
      <Pos
        as={motion.div}
        l={84}
        t={86}
        w={24}
        h={24}
        z={15}
        initial={false}
        animate={{ left: lens ? '62%' : '85%', top: lens ? '89%' : '83%', rotate: lens ? -14 : 12, scale: lens ? 1.18 : 1 }}
        transition={{ type: 'spring', stiffness: 140, damping: 16 }}
        style={{ translate: '-34% -34%' }}
      >
        <button
          type="button"
          onPointerEnter={(e) => e.pointerType === 'mouse' && setLens(true)}
          onPointerLeave={(e) => e.pointerType === 'mouse' && setLens(false)}
          onFocus={() => setLens(true)}
          onBlur={() => setLens(false)}
          onClick={() => setLens((v) => !v)}
          aria-pressed={lens}
          aria-label="Magnifying glass. Reveals a hidden cipher note on the desk blotter."
          className="group relative block h-full w-full cursor-pointer"
        >
          <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible drop-shadow-[0_1.4cqmin_1cqmin_rgb(0_0_0/.55)]">
            <rect x="52" y="58" width="12" height="40" rx="5" transform="rotate(-45 58 78)" fill="#3a2214" />
            <rect x="48" y="54" width="9" height="12" transform="rotate(-45 52 60)" fill="url(#g-brassH)" />
            <circle cx="35" cy="35" r="30" fill="none" stroke="url(#g-brass)" strokeWidth="6" />
            <circle cx="35" cy="35" r="27" fill="url(#g-glass)" />
            <path d="M16 28 A22 22 0 0 1 30 15" stroke="#fff" strokeOpacity=".7" strokeWidth="3" fill="none" strokeLinecap="round" />
          </svg>
        </button>
      </Pos>
    </>
  )
}

function DeskView() {
  const { lamp, openModal, modalFrom } = useRoom()
  return (
    <>
      <Wall i={1}>
        <NightWindow />
        <Plaque />
        {/* overhead pendant lamp + its cone */}
        <div aria-hidden="true" className="absolute top-0 left-[78%] h-[9%] w-px bg-black/60" />
        <div aria-hidden="true" className="absolute top-[8%] left-[78%] h-[3.4cqmin] w-[11cqmin] -translate-x-1/2 rounded-t-full bg-gradient-to-b from-[#c9a24a] to-[#6d5217] shadow-[0_0_3cqmin_rgb(255_190_90/.5)]" />
        <motion.div aria-hidden="true" className="absolute top-[11%] left-[78%] h-[60%] w-[52cqmin] -translate-x-1/2 [clip-path:polygon(44%_0,56%_0,100%_100%,0_100%)] [background:linear-gradient(180deg,rgb(255_200_110/.5),transparent_85%)]" animate={{ opacity: lamp ? 1 : 0.12 }} transition={{ duration: 0.5 }} style={{ mixBlendMode: 'screen' }} />
      </Wall>

      {/* desk surface (foreground plane) */}
      <Layer i={1} k={-5} m={-6} z={5} bleed={7}>
        <div className="wood-dark tex-wood absolute inset-x-0 top-[60%] bottom-0 shadow-[0_-2px_0_#8a4a2c,0_-1.2cqmin_3cqmin_rgb(0_0_0/.6)]" />
        <motion.div aria-hidden="true" className="absolute inset-x-0 top-[60%] bottom-0 [background:radial-gradient(ellipse_60%_90%_at_22%_30%,rgb(255_214_150/.3),transparent_70%),linear-gradient(180deg,rgb(255_255_255/.07),transparent_35%)]" initial={false} animate={{ opacity: lamp ? 1 : 0.15 }} transition={{ duration: 0.5 }} />
        <div className="absolute inset-x-0 top-[60%] h-[1cqmin] bg-gradient-to-b from-[#b4683f]/60 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-[5%] bg-gradient-to-t from-black/70 to-transparent" />
      </Layer>

      {/* leather blotter */}
      <Pos l={52} t={90} w={72} h={17} z={6}>
        <div className="tex-leather relative h-full w-full rounded-[0.6cqmin] border border-black/70 bg-[#1b2a22] shadow-[0_1cqmin_2cqmin_rgb(0_0_0/.6),inset_0_0_3cqmin_rgb(0_0_0/.55)]">
          <span aria-hidden="true" className="absolute top-[18%] right-[10%] size-[9cqmin] rounded-full border-[0.7cqmin] border-[#5a3a1c]/45 blur-[0.5px]" />
          <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[40%] bg-gradient-to-b from-white/[.06] to-transparent" />
          <span aria-hidden="true" className="absolute inset-[4%] rounded-[0.4cqmin] border border-[#d9c08a]/15" />
        </div>
      </Pos>

      {/* light cone from the banker's lamp */}
      <motion.div aria-hidden="true" className="pointer-events-none absolute z-[9]" style={{ left: '1%', top: '48%', width: '74%', height: '52%', clipPath: 'polygon(14% 0, 30% 0, 100% 100%, 0 100%)', background: 'radial-gradient(ellipse 85% 95% at 22% 0%, rgb(255 196 100 / .55), rgb(255 170 70 / .16) 55%, transparent 82%)', mixBlendMode: 'screen' }} animate={{ opacity: lamp ? 1 : 0 }} transition={{ duration: 0.5 }} />

      <Cast l={51} t={86} w={44} h={6} dx={5} z={8} />
      <Cast l={31} t={95} w={20} h={3.5} dx={3} z={8} />
      <Cast l={84} t={92} w={14} h={3.5} dx={3} z={8} />
      <Cast l={19} t={90} w={24} h={4} dx={7} z={8} />
      <Pos l={43} t={94.5} w={19} h={3} z={7} aria-hidden="true">
        <svg viewBox="0 0 100 14" className="h-full w-full overflow-visible drop-shadow-[0_0.8cqmin_0.5cqmin_rgb(0_0_0/.6)]">
          <rect x="2" y="3" width="86" height="8" rx="4" fill="#0e1a36" />
          <rect x="2" y="3" width="86" height="3" rx="1.5" fill="#fff" opacity=".14" />
          <rect x="58" y="3" width="4" height="8" fill="url(#g-brass)" />
          <path d="M88 4 L99 7 L88 10Z" fill="url(#g-brass)" />
          <circle cx="99" cy="7" r="1" fill="#111" />
        </svg>
      </Pos>
      {/* dust drifting through the lamp light */}
      <div aria-hidden="true" className="pointer-events-none absolute z-[10]" style={{ left: '10%', top: '48%', width: '42%', height: '46%', opacity: lamp ? 1 : 0, transition: 'opacity .5s' }}>
        {Array.from({ length: 16 }, (_, n) => (
          <span key={n} className="mote absolute rounded-full bg-[#ffe2a8]" style={{ left: `${(n * 29) % 90}%`, top: `${20 + ((n * 17) % 70)}%`, width: n % 3 ? 2 : 3, height: n % 3 ? 2 : 3, '--d': `${7 + (n % 5)}s`, '--delay': `${-(n * 0.9)}s`, '--dx': `${(n % 2 ? 1 : -1) * (8 + (n % 4) * 4)}px` }} />
        ))}
      </div>
      <Paperweight />
      <Magnifier />
      <Mug />
      <Lamp />
      <Clipboard onOpen={openModal} hidden={modalFrom === 'desk'} />
    </>
  )
}

/* ---------- VIEW 01 // CORKBOARD ---------- */
const useSize = (ref) => {
  const [s, setS] = useState({ w: 0, h: 0 })
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setS({ w: Math.round(e.contentRect.width), h: Math.round(e.contentRect.height) }))
    ro.observe(el)
    return () => ro.disconnect()
  }, [ref])
  return s
}

const CARDS = [
  { id: 'polaroid', tab: 'bio', asp: 0.84, k: 0.95, rot: -4, wide: [0.2, 0.46], narrow: [0.27, 0.25], label: 'Polaroid: Bengaluru, BMSCE 2028' },
  { id: 'gdg', tab: 'bio', asp: 1.5, k: 1.15, rot: 2, wide: [0.44, 0.27], narrow: [0.72, 0.21], label: 'GDG Management Head and Google Student Ambassador' },
  { id: 'lighthouse', tab: 'offDuty', asp: 1.5, k: 1.15, rot: -2, wide: [0.7, 0.3], narrow: [0.73, 0.52], label: 'Lighthouse storytelling and Rotaract Pragati' },
  { id: 'tensor', tab: 'bio', asp: 1.5, k: 1.15, rot: 3, wide: [0.47, 0.74], narrow: [0.5, 0.86], label: '8th of 35 teams at TENSOR 2026' },
  { id: 'map', tab: 'offDuty', asp: 1, k: 0.9, rot: -3, wide: [0.82, 0.7], narrow: [0.27, 0.58], label: 'Map of Bengaluru, 12.9716 north' },
]
const LINKS_WIDE = [[0, 1], [1, 2], [0, 3], [3, 4], [2, 4]]
const LINKS_NARROW = [[0, 1], [1, 2], [0, 4], [4, 3], [2, 3]]

function Pin() {
  return <span aria-hidden="true" className="absolute -top-[5px] left-1/2 z-10 size-3.5 -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_35%_30%,#ff8796,#9e1b32_55%,#38070f)] shadow-[0_3px_4px_rgb(0_0_0/.6)]" />
}

function Yarn({ a, b }) {
  const d = useTransform([a.x, a.y, b.x, b.y], ([ax, ay, bx, by]) => {
    const x1 = a.pin[0] + ax, y1 = a.pin[1] + ay, x2 = b.pin[0] + bx, y2 = b.pin[1] + by
    const sag = Math.min(46, Math.hypot(x2 - x1, y2 - y1) * 0.16)
    return `M${x1} ${y1} Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + sag} ${x2} ${y2}`
  })
  return <motion.path d={d} className="yarn" fill="none" stroke="#b3202f" strokeWidth="2.4" strokeLinecap="round" />
}

function CardBody({ id, f }) {
  const t = { fontSize: f }
  if (id === 'polaroid')
    return (
      <div className="flex h-full flex-col bg-white p-[6%] pb-0 text-ink">
        <span className="block aspect-square w-full overflow-hidden bg-navy"><Photo className="h-full w-full object-cover" /></span>
        <span className="mono flex flex-1 items-center justify-center text-center text-navy" style={{ fontSize: f * 0.72 }}>BENGALURU // BMSCE 2028</span>
      </div>
    )
  if (id === 'gdg')
    return (
      <div className="h-full bg-[#f1ecdf] p-[7%] text-ink">
        <span className="mono block text-crimson" style={{ fontSize: f * 0.72 }}>GDG ON CAMPUS</span>
        <span className="mt-1 block font-display leading-tight font-black" style={t}>Management Head</span>
        <span className="block h-px w-1/3 bg-crimson my-[5%]" />
        <span className="block leading-tight" style={{ fontSize: f * 0.95 }}>Google Student Ambassador · 200+ peers</span>
      </div>
    )
  if (id === 'lighthouse')
    return (
      <div className="h-full bg-[#f1ecdf] p-[7%] text-ink [background-image:repeating-linear-gradient(180deg,transparent_0_1.1em,rgb(18_35_69/.18)_1.1em_calc(1.1em+1px))]" style={{ fontSize: f }}>
        <span className="mono block text-crimson" style={{ fontSize: f * 0.72 }}>STORYTELLING</span>
        <span className="mt-1 block font-display leading-tight font-black">Lighthouse</span>
        <span className="block leading-tight" style={{ fontSize: f * 0.95 }}>Rotaract <em>Pragati</em> · editor</span>
      </div>
    )
  if (id === 'tensor')
    return (
      <div className="flex h-full flex-col justify-center bg-[#f1ecdf] p-[7%] text-ink">
        <span className="mono block text-crimson" style={{ fontSize: f * 0.72 }}>DEEPFAKE HACKATHON</span>
        <span className="font-display leading-none font-black" style={{ fontSize: f * 2.1 }}>8<sup style={{ fontSize: f }}>th</sup> <span style={{ fontSize: f * 1.1 }}>/ 35</span></span>
        <span className="mono block text-navy" style={{ fontSize: f * 0.8 }}>TEAMS @ TENSOR 2026</span>
      </div>
    )
  return (
    <div className="relative h-full overflow-hidden bg-[#dfe5ef] text-ink">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <g stroke="#8A99B5" strokeWidth="1" fill="none"><path d="M0 28H100M0 62H100M24 0V100M70 0V100M0 90L100 40" /></g>
        <path d="M0 78C30 70 50 88 100 74" stroke="#7aa0d6" strokeWidth="5" fill="none" opacity=".55" />
        <circle cx="52" cy="46" r="11" fill="none" stroke="#9e1b32" strokeWidth="1.6" className="dash-flow" />
        <circle cx="52" cy="46" r="3.4" fill="#9e1b32" />
      </svg>
      <span className="mono absolute inset-x-0 bottom-0 bg-ink/85 py-[3%] text-center text-parchment" style={{ fontSize: f * 0.7 }}>12.9716° N · BENGALURU</span>
    </div>
  )
}

function CorkView() {
  const { openModal } = useRoom()
  const boardRef = useRef(null)
  const { w, h } = useSize(boardRef)
  const narrow = w < 560
  const moved = useRef(false)
  const mv = CARDS.map(() => ({ x: useMotionValue(0), y: useMotionValue(0) })) // eslint-disable-line react-hooks/rules-of-hooks
  const b = narrow ? w * 0.3 : Math.min(w * 0.2, h * 0.36)
  const f = Math.max(8, b * 0.085)
  const geo = CARDS.map((c) => {
    const cw = c.k * b * (narrow && c.asp === 1.5 ? 1.13 : 1)
    const ch = cw / c.asp
    const [px, py] = narrow ? c.narrow : c.wide
    const cx = px * w, cy = py * h
    return { cw, ch, left: cx - cw / 2, top: cy - ch / 2, pin: [cx, cy - ch / 2 + 2] }
  })
  const links = narrow ? LINKS_NARROW : LINKS_WIDE

  return (
    <>
      <Wall i={0} />
      <Layer i={0} k={-2} m={-4} z={5}>
        <div className="wood-oak absolute inset-x-[3%] top-[4%] bottom-[11%] rounded-[0.8cqmin] p-[1.8cqmin] shadow-[0_2.4cqmin_4cqmin_rgb(0_0_0/.75),inset_0_0_0_0.4cqmin_rgb(255_235_200/.2)]">
          <div ref={boardRef} className="cork relative h-full w-full overflow-hidden rounded-[0.4cqmin] shadow-[inset_0_0_5cqmin_rgb(40_16_4/.8)]">
            {w > 0 && (
              <>
                <svg key={`${w}x${h}`} className="pointer-events-none absolute inset-0 z-[5] h-full w-full" width={w} height={h} aria-hidden="true">
                  {links.map(([i, j]) => <Yarn key={`${i}-${j}`} a={{ ...mv[i], pin: geo[i].pin }} b={{ ...mv[j], pin: geo[j].pin }} />)}
                </svg>
                {CARDS.map((c, i) => (
                  <motion.div
                    key={c.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`${c.label}. Click to open the dossier, drag to move.`}
                    drag
                    dragConstraints={boardRef}
                    dragElastic={0.12}
                    dragMomentum={false}
                    onDragStart={() => { moved.current = true }}
                    onDragEnd={() => setTimeout(() => { moved.current = false }, 60)}
                    onClick={(e) => { if (!moved.current) openModal(c.tab, e.currentTarget) }}
                    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(c.tab, e.currentTarget) } }}
                    whileHover={{ scale: 1.06, zIndex: 20 }}
                    whileDrag={{ scale: 1.09, zIndex: 30, cursor: 'grabbing' }}
                    style={{ x: mv[i].x, y: mv[i].y, left: geo[i].left, top: geo[i].top, width: geo[i].cw, height: geo[i].ch, rotate: c.rot, zIndex: 10 }}
                    className="absolute cursor-grab shadow-[0_8px_14px_rgb(0_0_0/.5)] focus-visible:outline-offset-4"
                  >
                    <Pin />
                    <CardBody id={c.id} f={f} />
                  </motion.div>
                ))}
              </>
            )}
          </div>
        </div>
        <p aria-hidden="true" className="mono absolute inset-x-0 bottom-[3%] text-center text-slate" style={fs(1.7, 8)}>DRAG THE CARDS · CLICK ONE TO OPEN THE FILE</p>
      </Layer>
    </>
  )
}

/* ---------- VIEW 03 // LAB BENCH ---------- */
function Folder() {
  const [open, setOpen] = useState(false)
  const { openModal } = useRoom()
  const bullets = ['MediaPipe Face Landmarker', 'EAR / MOR signals', 'Sliding-window PERCLOS', 'CLAHE low-light adaptation']
  return (
    <>
      <Pos as={motion.div} l={27} t={76} w={44} h={31} z={open ? 22 : 12} animate={{ scale: open ? 1.3 : 1, y: open ? '-14%' : 0 }} transition={{ type: 'spring', stiffness: 170, damping: 18 }} style={{ perspective: 900 }}>
        <Tilt onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label="Manila research folder: Real-Time Driver Fatigue Detection. Open or close." className="group relative block h-full w-full cursor-pointer text-left">
          <Tag show={open}>{open ? '[ CLOSE FOLDER ]' : '[ OPEN FOLDER ]'}</Tag>
          {/* back leaf + inner sheet */}
          <span className="absolute inset-0 rounded-[0.6cqmin] bg-[#b9955a] shadow-[0_2cqmin_2.4cqmin_rgb(0_0_0/.65)]" />
          <span className="absolute inset-[5%] bg-[#eae6df] p-[3.2%] text-ink shadow-inner">
            <span className="mono block text-crimson" style={fs(1.5, 6)}>RE: DRIVER FATIGUE · ACTIVE PAPER</span>
            <ul className="mt-[1cqmin] space-y-[0.4cqmin]" style={fs(1.9, 7)}>
              {bullets.map((x) => <li key={x} className="flex gap-1 leading-tight"><span aria-hidden="true" className="text-crimson">▸</span>{x}</li>)}
            </ul>
          </span>
          {/* cover */}
          <motion.span
            className="absolute inset-0 origin-left rounded-[0.6cqmin] border border-[#8a6a35]/70 bg-gradient-to-br from-[#e1c488] to-[#c9a565] [backface-visibility:hidden] shadow-[inset_0_0_3cqmin_rgb(120_80_20/.35)]"
            animate={{ rotateY: open ? -158 : 0 }}
            transition={{ type: 'spring', stiffness: 120, damping: 17 }}
          >
            <span aria-hidden="true" className="absolute -top-[2.2cqmin] left-[8%] h-[2.6cqmin] w-[30%] rounded-t-[0.6cqmin] bg-[#d6b676]" />
            <span className="mono absolute top-[12%] left-[8%] w-[62%] border border-ink/40 bg-[#f4efe6] px-[1.2cqmin] py-[0.8cqmin] leading-tight text-ink" style={fs(1.6, 6)}>
              REAL-TIME DRIVER<br />FATIGUE DETECTION
            </span>
            <span className="mono absolute right-[6%] bottom-[10%] -rotate-12 border-[0.4cqmin] border-double border-crimson px-[1.4cqmin] py-[0.4cqmin] font-bold text-crimson" style={fs(2, 7)}>ACTIVE PAPER</span>
          </motion.span>
        </Tilt>
      </Pos>
      <AnimatePresence>
        {open && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            onClick={(e) => openModal('desk', e.currentTarget)}
            className="mono absolute z-30 cursor-pointer border border-crimson bg-crimson px-[1.6cqmin] py-[0.8cqmin] whitespace-nowrap text-parchment hover:bg-ink"
            style={{ left: '27%', top: '95%', translate: '-50% -50%', ...fs(1.8, 8) }}
          >
            Full file →
          </motion.button>
        )}
      </AnimatePresence>
    </>
  )
}

const NODES = [
  { id: 'git', label: 'GIT PUSH', x: 6, y: 6, w: 42, text: 'Every commit fires a webhook, so the pipeline wakes up on its own.' },
  { id: 'jenkins', label: 'JENKINS CI/CD', x: 70, y: 6, w: 60, text: 'A Jenkins pipeline checks out, builds, tests and ships the images.' },
  { id: 'cloud', label: 'CLOUD DEPLOY', x: 150, y: 6, w: 48, text: 'The tested containers roll out to the cloud host automatically.' },
  { id: 'web', label: 'WEB TIER', x: 34, y: 42, w: 52, text: 'Tier one: the web / API service in its own Docker container.' },
  { id: 'data', label: 'DATA TIER', x: 112, y: 42, w: 52, text: 'Tier two: the database in a separate container on a private network.' },
]

function Blueprint() {
  const [active, setActive] = useState('jenkins')
  const node = NODES.find((n) => n.id === active)
  return (
    <Pos l={57} t={34} w={62} h={43} z={8} style={{ rotate: '-1.2deg' }}>
      <div className="flex h-full w-full flex-col overflow-hidden border border-white/40 bg-[#1b3f86] shadow-[0_2cqmin_3cqmin_rgb(0_0_0/.65)] [background-image:linear-gradient(rgb(255_255_255/.12)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/.12)_1px,transparent_1px)] [background-size:2.4cqmin_2.4cqmin]">
        <p className="mono bg-[#10306d] px-[1.4cqmin] py-[0.7cqmin] whitespace-nowrap text-[#cfe0ff]" style={fs(1.5, 6)}>BLUEPRINT // TWO-TIER CONTAINER PIPELINE</p>
        <svg viewBox="0 0 200 72" className="min-h-0 flex-1" role="group" aria-label="Pipeline diagram. Select a stage to read its spec.">
          <g stroke="#cfe0ff" strokeWidth="1" fill="none" markerEnd="url(#m-arrow)" className="dash-flow">
            <path d="M48 18H70" markerEnd="url(#m-arrow)" /><path d="M130 18H152" markerEnd="url(#m-arrow)" />
            <path d="M92 30L66 42" markerEnd="url(#m-arrow)" /><path d="M86 54H112" markerEnd="url(#m-arrow)" />
          </g>
          {NODES.map((n) => (
            <g
              key={n.id}
              role="button"
              tabIndex={0}
              aria-label={`${n.label}: ${n.text}`}
              onPointerEnter={() => setActive(n.id)}
              onFocus={() => setActive(n.id)}
              onClick={() => setActive(n.id)}
              className="cursor-pointer outline-offset-2"
            >
              <rect x={n.x} y={n.y} width={n.w} height="24" rx="1.5" fill={active === n.id ? '#9e1b32' : '#10306d'} stroke="#cfe0ff" strokeWidth={active === n.id ? 1.6 : 1} />
              <text x={n.x + n.w / 2} y={n.y + 14.5} textAnchor="middle" fontSize="6.3" fill="#fff" fontFamily="JetBrains Mono, monospace">{n.label}</text>
              {n.id === 'web' || n.id === 'data' ? <text x={n.x + n.w / 2} y={n.y + 22} textAnchor="middle" fontSize="4.6" fill="#cfe0ff" fontFamily="JetBrains Mono, monospace">DOCKER</text> : null}
            </g>
          ))}
        </svg>
        <p className="mono border-t border-white/30 bg-[#10306d]/80 px-[1.4cqmin] py-[0.8cqmin] leading-snug text-parchment" style={{ ...fs(1.7, 7), minHeight: '3.2em' }} aria-live="polite">
          <span className="text-[#ffb3be]">{node.label} //</span> {node.text}
        </p>
      </div>
    </Pos>
  )
}

const SECRETS = ['German, between semesters', 'Pottery in Bengaluru', 'Genshin Impact runs', 'Late-night debug sprints']

function Sticky() {
  const [shown, setShown] = useState(() => new Set())
  const flip = (i, v) => setShown((s) => { const n = new Set(s); (v ?? !n.has(i)) ? n.add(i) : n.delete(i); return n })
  return (
    <Pos l={81} t={72} w={32} h={38} z={13} style={{ rotate: '3deg' }}>
      <Tilt as={motion.div} lift={-6} className="relative h-full w-full bg-[#f2e28b] p-[9%] pt-[14%] text-ink shadow-[0_1.6cqmin_2cqmin_rgb(0_0_0/.6)]">
        <span aria-hidden="true" className="absolute -top-[1.6cqmin] left-1/2 h-[3.4cqmin] w-[40%] -translate-x-1/2 rotate-2 bg-white/50 shadow-sm" />
        <p className="mono font-bold text-crimson" style={fs(1.6, 6)}>CLASSIFIED // EYES ONLY</p>
        <ul className="mt-[1.4cqmin] space-y-[1.1cqmin]">
          {SECRETS.map((s, i) => (
            <li key={s}>
              <button
                type="button"
                onPointerEnter={(e) => e.pointerType === 'mouse' && flip(i, true)}
                onPointerLeave={(e) => e.pointerType === 'mouse' && flip(i, false)}
                onClick={() => flip(i)}
                aria-pressed={shown.has(i)}
                aria-label={shown.has(i) ? s : 'Redacted line. Reveal it.'}
                className="relative block w-full cursor-pointer text-left leading-tight"
                style={{ ...fs(2, 8), fontFamily: 'var(--font-mono)' }}
              >
                <span>{s}</span>
                <motion.span aria-hidden="true" className="absolute -inset-x-[2%] inset-y-0 origin-right bg-ink" initial={false} animate={{ scaleX: shown.has(i) ? 0 : 1 }} transition={{ type: 'spring', stiffness: 260, damping: 24 }} />
              </button>
            </li>
          ))}
        </ul>
      </Tilt>
    </Pos>
  )
}

function Shelf() {
  return (
    <Pos l={13} t={27} w={22} h={14} z={4} aria-hidden="true">
      <svg viewBox="0 0 100 60" className="h-full w-full overflow-visible drop-shadow-[0_1cqmin_0.8cqmin_rgb(0_0_0/.6)]">
        <rect x="0" y="50" width="100" height="6" fill="url(#g-brass)" opacity=".0" />
        <rect x="0" y="50" width="100" height="6" fill="#4a2e1b" />
        {[['#38070f', 6, 24], ['#122345', 15, 30], ['#8A99B5', 24, 20], ['#9e1b32', 32, 28]].map(([c, x, h], n) => <rect key={n} x={x} y={50 - h} width="8" height={h} fill={c} stroke="#000" strokeOpacity=".4" />)}
        <path d="M66 50 V30 L58 14 V8 H78 V14 L70 30 V50Z" fill="#bcd4ee" fillOpacity=".35" stroke="#cfe0ff" strokeOpacity=".7" />
        <path d="M62 38 H74 V50 H62Z" fill="#9e1b32" fillOpacity=".55" />
      </svg>
    </Pos>
  )
}

function LabView() {
  return (
    <>
      <Wall i={2}>
        <Shelf />
      </Wall>
      <Layer i={2} k={-5} m={-6} z={5} bleed={7}>
        <div className="absolute inset-x-0 top-[62%] bottom-0 bg-gradient-to-b from-[#34436a] to-[#151d33] shadow-[0_-2px_0_#8A99B5,0_-1.2cqmin_3cqmin_rgb(0_0_0/.6)]" />
        <div className="absolute inset-x-0 top-[62%] h-[1cqmin] bg-gradient-to-b from-white/25 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-[5%] bg-gradient-to-t from-black/70 to-transparent" />
      </Layer>
      <Blueprint />
      <Folder />
      <Sticky />
    </>
  )
}

function View({ i, children }) {
  const { lamp } = useRoom()
  return (
    <div className="relative h-full w-1/3 shrink-0 overflow-hidden bg-[#0b1530]" style={{ containerType: 'size' }} data-view={i} aria-hidden={undefined}>
      {children}
      <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 z-40 bg-black" initial={false} animate={{ opacity: lamp ? 0.06 : 0.58 }} transition={{ duration: 0.5 }} />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-40 [background:radial-gradient(ellipse_at_50%_40%,transparent_55%,rgb(0_0_0/.55))]" />
    </div>
  )
}

const VIEW_LABELS = ['VIEW 01 // EVIDENCE CORKBOARD', 'VIEW 02 // MAIN DESK & CLIPBOARD', 'VIEW 03 // RESEARCH & LAB BENCH']

export function Profile() {
  // 0 = Corkboard wall, 1 = Main desk (default), 2 = Lab bench
  const [view, setView] = useState(1)
  const [modal, setModal] = useState(null) // { tab, origin, from }
  const [plainMode, setPlainMode] = useState(false)
  const [lamp, setLamp] = useState(true)
  const reduce = useReducedMotion()

  const cam = useMotionValue(1)
  const stageX = useTransform(cam, (c) => `${-c * 33.3333}%`)
  const mx = useSpring(useMotionValue(0), { stiffness: 70, damping: 18 })
  const my = useSpring(useMotionValue(0), { stiffness: 70, damping: 18 })

  useEffect(() => {
    if (reduce) { cam.set(view); return }
    const c = animate(cam, view, { type: 'spring', stiffness: 120, damping: 22, mass: 0.9 })
    return () => c.stop()
  }, [view, cam, reduce])

  const pan = (next) => { if (next >= 0 && next <= 2) setView(next) }
  const onKeyDown = (e) => {
    if (modal || plainMode) return
    if (e.key === 'ArrowLeft') pan(view - 1)
    if (e.key === 'ArrowRight') pan(view + 1)
  }
  const onPointer = (e) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 2)
    my.set(((e.clientY - r.top) / r.height - 0.5) * 2)
  }
  // Open the dossier, growing out of whatever object was clicked.
  const openModal = (tab, el) => {
    let origin = null
    if (el) {
      const r = el.getBoundingClientRect()
      origin = { dx: r.left + r.width / 2 - window.innerWidth / 2, dy: r.top + r.height / 2 - window.innerHeight / 2 }
    }
    setModal({ tab, origin, from: tab === 'bio' && el?.getAttribute('aria-label')?.startsWith('Open the investigator') ? 'desk' : null })
  }

  const ctx = { cam, mx, my, lamp, setLamp, openModal, modalFrom: modal?.from }

  return (
    <section id="profile" aria-label="Investigator office and profile" onKeyDown={onKeyDown} tabIndex={0} className="mx-auto max-w-6xl px-5 py-24 focus:outline-none sm:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHead kicker="Investigator office" title="Detective Profile" />
        <button type="button" onClick={() => setPlainMode((v) => !v)} className="cta cta-ghost mb-10 px-4 py-2 text-[0.65rem]">
          {plainMode ? <Eye size={14} /> : <FileText size={14} />}
          {plainMode ? '[ Enter Detective Room ]' : '[ Plain Dossier View ]'}
        </button>
      </div>

      {plainMode ? (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="paper on-paper border border-slate/40 p-6 text-ink sm:p-10">
          <p className="mono text-crimson">PLAIN DOSSIER SUMMARY // A. PATHANIA</p>
          <p className="mt-3 text-xl leading-snug font-semibold">{DOSSIER_DATA.bio.lead}</p>
          {DOSSIER_DATA.bio.paragraphs.map((p, i) => <p key={i} className="mt-3 text-base leading-relaxed text-ink/90">{p}</p>)}
          <div className="mt-6 grid gap-4 border-t border-ink/20 pt-6 sm:grid-cols-3">
            {DOSSIER_DATA.bio.highlights.map((h) => (
              <div key={h.label} className="border border-ink/25 bg-ink/5 p-3">
                <p className="mono text-[0.62rem] text-crimson">{h.label}</p>
                <p className="mt-1 font-mono text-xs font-semibold">{h.value}</p>
              </div>
            ))}
          </div>
        </motion.div>
      ) : (
        <RoomCtx.Provider value={ctx}>
          <motion.div {...reveal} className="relative overflow-hidden border border-slate/45 bg-ink shadow-[0_30px_90px_#000]">
            <Defs />
            <div className="relative z-50 flex flex-wrap items-center justify-between gap-2 border-b border-slate/30 bg-ink/95 px-4 py-2.5 backdrop-blur-xs">
              <span className="mono text-[0.65rem] text-parchment" aria-live="polite">{VIEW_LABELS[view]}</span>
              <div className="flex items-center gap-2">
                {[0, 1, 2].map((i) => (
                  <button key={i} type="button" aria-label={`Pan to ${VIEW_LABELS[i]}`} aria-current={view === i} onClick={() => setView(i)} className={`h-2 cursor-pointer transition-all ${view === i ? 'w-7 bg-crimson' : 'w-2 bg-slate/45 hover:bg-slate'}`} />
                ))}
              </div>
              <span className="mono hidden text-[0.6rem] text-slate sm:inline">CLICK OBJECTS TO INSPECT · ← → TO PAN</span>
            </div>

            <div onPointerMove={onPointer} className="relative h-[480px] w-full overflow-hidden sm:h-[540px]">
              <motion.div style={{ x: stageX }} className="flex h-full w-[300%]">
                <View i={0}><CorkView /></View>
                <View i={1}><DeskView /></View>
                <View i={2}><LabView /></View>
              </motion.div>

              <button type="button" onClick={() => pan(view - 1)} disabled={view === 0} aria-label="Pan room left" className="cta absolute top-3 left-3 z-50 border-slate/60 bg-ink/85 px-3 py-2.5 text-[0.65rem] backdrop-blur-xs hover:border-crimson hover:bg-crimson disabled:pointer-events-none disabled:opacity-25 sm:top-[14%] sm:left-5">
                <ChevronLeft size={16} /> <span className="hidden sm:inline">Pan Left</span>
              </button>
              <button type="button" onClick={() => pan(view + 1)} disabled={view === 2} aria-label="Pan room right" className="cta absolute top-3 right-3 z-50 border-slate/60 bg-ink/85 px-3 py-2.5 text-[0.65rem] backdrop-blur-xs hover:border-crimson hover:bg-crimson disabled:pointer-events-none disabled:opacity-25 sm:top-[14%] sm:right-5">
                <span className="hidden sm:inline">Pan Right</span> <ChevronRight size={16} />
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate/30 bg-ink/95 px-4 py-3">
              <div className="flex flex-wrap gap-2">
                {['01. Corkboard', '02. Desk & Clipboard', '03. Lab Bench'].map((l, i) => (
                  <button key={l} type="button" onClick={() => setView(i)} className={`mono cursor-pointer px-2.5 py-1 text-[0.62rem] transition ${view === i ? 'bg-crimson text-parchment' : 'text-slate hover:text-parchment'}`}>{l}</button>
                ))}
              </div>
              <Magnetic onClick={() => openModal('bio', null)} className="cta cta-primary px-4 py-2 text-[0.65rem]">
                <FileText size={14} /> Open Clipboard Dossier
              </Magnetic>
            </div>
          </motion.div>
        </RoomCtx.Provider>
      )}

      <AnimatePresence>
        {modal && <ClipboardModal initialTab={modal.tab} origin={modal.origin} onClose={() => setModal(null)} />}
      </AnimatePresence>
    </section>
  )
}

export function Field() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] })
  const draw = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
  return (
    <section id="field" aria-label="Field experience and leadership" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <SectionHead kicker="Field service log" title="Field Experience" />
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div ref={ref} className="relative pl-8">
          <span aria-hidden="true" className="absolute top-2 bottom-2 left-0 w-px bg-slate/25" />
          <motion.span aria-hidden="true" style={{ scaleY: draw }} className="absolute top-2 bottom-2 left-0 w-0.5 origin-top bg-crimson" />
          <motion.ol initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }} variants={{ show: { transition: { staggerChildren: 0.18 } } }} className="space-y-5">
            {field.map((f) => (
              <motion.li key={f.role} variants={{ hidden: { opacity: 0, x: -40 }, show: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 100, damping: 16 } } }} whileHover={{ x: 8 }} className="relative border border-slate/40 bg-navy p-5">
                <span aria-hidden="true" className="absolute top-7 -left-[2.4rem] size-3 rounded-full border-2 border-parchment bg-crimson" />
                <p className="mono text-slate">{f.org}</p>
                <h3 className="mt-1 font-display text-lg font-bold sm:text-xl">{f.role}</h3>
              </motion.li>
            ))}
          </motion.ol>
        </div>
        <motion.div {...reveal} className="self-start border border-slate/40 bg-navy p-6">
          <h3 className="mono text-slate">Certifications</h3>
          <ul className="mt-4 space-y-3">
            {certifications.map((c) => <li key={c} className="flex gap-3 text-xl"><Award size={20} className="mt-1 shrink-0 text-slate" /> {c}</li>)}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}

const group = { hidden: {}, show: { transition: { staggerChildren: 0.04 } } }
const pill = { hidden: { opacity: 0, scale: 0.6, y: 14 }, show: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 380, damping: 18 } } }

export function Arsenal() {
  return (
    <section id="arsenal" aria-label="Tech arsenal" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <SectionHead kicker="Forensic tech stack matrix" title="Tech Arsenal" />
      <div className="grid gap-5 sm:grid-cols-2">
        {Object.entries(arsenal).map(([name, items]) => (
          <motion.div key={name} {...reveal} className="border border-slate/40 bg-navy p-6">
            <h3 className="mono border-b border-slate/30 pb-3 text-parchment">{name}</h3>
            <motion.ul variants={group} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-40px' }} className="mt-5 flex flex-wrap gap-2">
              {items.map((t) => (
                <motion.li key={t} variants={pill} whileHover={{ y: -4, scale: 1.06 }} className="pill">{t}</motion.li>
              ))}
            </motion.ul>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
