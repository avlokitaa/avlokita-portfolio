import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Search } from 'lucide-react'
import { Envelope, Slot, SherlockMotif } from './Art'

/* ADDED: drawn stand-ins for the flying objects. Drop PNGs in public/ named
   magnifier.png, watch.png, key.png, envelope.png and they replace the drawings. */
const P = '#EAE6DF'
const S = '#8A99B5'
const C = '#9E1B32'
const O = '#38070F'
const N = '#122345'

function MagnifierArt() {
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
      <circle cx="48" cy="48" r="36" fill={P} fillOpacity=".1" stroke={S} strokeWidth="7" />
      <path className="shimmer" d="M27 40a24 24 0 0 1 18-17" fill="none" stroke={P} strokeWidth="3" strokeLinecap="round" />
      <path d="M75 75l32 32" stroke={S} strokeWidth="11" strokeLinecap="round" />
      <path d="M82 82l20 20" stroke={O} strokeWidth="4" strokeLinecap="round" />
    </svg>
  )
}

function WatchArt() {
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
      <circle cx="60" cy="13" r="9" fill="none" stroke={S} strokeWidth="4" />
      <rect x="54" y="19" width="12" height="9" fill={S} />
      <circle cx="60" cy="70" r="45" fill={S} />
      <circle cx="60" cy="70" r="35" fill={P} />
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d="M60 39v6" stroke="#000" strokeWidth={i % 3 ? 1.5 : 3} transform={`rotate(${i * 30} 60 70)`} />
      ))}
      <path d="M60 70V47M60 70l17 8" stroke="#000" strokeWidth="3" strokeLinecap="round" />
      <path className="tick" d="M60 78V40" stroke={C} strokeWidth="1.5" />
      <circle cx="60" cy="70" r="4" fill={C} />
    </svg>
  )
}

function KeyArt() {
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
      <g fill="none" stroke={S} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="31" cy="73" r="13" />
        <circle cx="47" cy="89" r="13" />
        <circle cx="25" cy="95" r="13" />
        <path d="M45 75l57-57M85 35l13 13M96 24l12 12" />
      </g>
      <circle cx="44" cy="76" r="5" fill={P} />
    </svg>
  )
}

/* ADDED: one object that flies in from off-screen, settles, then floats and drifts with scroll */
function Flyer({ scrollYProgress, pos, from, rotate, delay, drift, floatTime, children }) {
  const y = useTransform(scrollYProgress, [0, 1], [0, drift])
  return (
    <motion.div style={{ y }} className={`absolute ${pos}`}>
      <motion.div
        initial={{ ...from, opacity: 0, scale: 0.5 }}
        animate={{ x: 0, y: 0, rotate, opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 55, damping: 12, delay }}
      >
        <motion.div
          animate={{ y: [0, -12, 0], rotate: [0, 3, -2, 0] }}
          transition={{ duration: floatTime, repeat: Infinity, ease: 'easeInOut', delay: delay + 1.4 }}
          className="drop-shadow-[0_10px_18px_#000]"
        >
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

/* ADDED: red ink-stamp call to action. Thuds in, pulses like wet ink, presses down on click, then scrolls to the cases. */
function StampButton({ onStamp }) {
  const [thud, setThud] = useState(0)
  const press = () => {
    setThud((n) => n + 1)
    setTimeout(onStamp, 450)
  }
  return (
    <div className="relative inline-block">
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <filter id="ink-rough">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="4" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="1.6" />
        </filter>
      </svg>
      <motion.button
        type="button"
        onClick={press}
        initial={{ opacity: 0, scale: 3.2, rotate: -20 }}
        animate={{ opacity: 1, scale: 1, rotate: -4 }}
        transition={{ type: 'spring', stiffness: 240, damping: 13, delay: 2.7 }}
        whileHover={{ scale: 1.06, rotate: -2 }}
        whileTap={{ scale: 0.9, rotate: -4, y: 4 }}
        style={{ filter: 'url(#ink-rough)' }}
        className="group relative block cursor-pointer overflow-hidden border-[5px] border-double border-parchment/70 bg-crimson px-7 py-4 text-left text-parchment"
      >
        <motion.span
          aria-hidden="true"
          className="absolute inset-0 bg-parchment/20"
          animate={{ opacity: [0, 0.35, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut', delay: 3.5 }}
        />
        <motion.span
          aria-hidden="true"
          className="absolute top-0 bottom-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-parchment/45 to-transparent"
          animate={{ x: ['0%', '480%'] }}
          transition={{ duration: 1.3, repeat: Infinity, repeatDelay: 3.2, ease: 'easeInOut', delay: 3.6 }}
        />
        <span className="mono relative block text-[0.66rem] opacity-90">Case open · No. 2028-BLR</span>
        <span className="relative flex items-center gap-3 font-display text-base font-black tracking-[0.08em] uppercase sm:text-xl">
          <Search size={22} className="shrink-0 transition-transform group-hover:-rotate-12 group-hover:scale-110" />
          Start Investigating
          <ArrowRight size={20} className="shrink-0 transition-transform group-hover:translate-x-1.5" />
        </span>
      </motion.button>
      {thud > 0 && (
        <motion.span
          key={thud}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 border-4 border-crimson"
          initial={{ opacity: 0.9, scale: 1 }}
          animate={{ opacity: 0, scale: 1.5 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
      )}
    </div>
  )
}

export default function Hero({ onMenu, scrollTo }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const sheetY = useTransform(scrollYProgress, [0, 1], [0, 90])
  const spotY = useTransform(scrollYProgress, [0, 1], [0, -90])

  return (
    <section id="hero" ref={ref} className="relative flex min-h-dvh items-center overflow-hidden px-4 pt-28 pb-14 sm:px-8">
      <motion.div style={{ y: spotY }} className="spotlight absolute -inset-x-0 -top-20 -bottom-20" aria-hidden="true" />

      {/* Flying detective objects: behind the sheet, never block clicks */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <Flyer scrollYProgress={scrollYProgress} pos="top-[12%] left-[9%] hidden w-16 sm:block sm:w-20" from={{ x: -420, y: -160, rotate: -120 }} rotate={-14} delay={1.0} drift={-60} floatTime={5.5}>
          <Slot src="/magnifier.png" className="w-full" fallback={<div className="aspect-square w-full"><MagnifierArt /></div>} />
        </Flyer>
        <Flyer scrollYProgress={scrollYProgress} pos="top-[11%] right-[27%] hidden w-16 sm:block sm:w-24" from={{ x: 380, y: -200, rotate: 140 }} rotate={10} delay={1.2} drift={-110} floatTime={6.2}>
          <Slot src="/watch.png" className="w-full" fallback={<div className="aspect-square w-full"><WatchArt /></div>} />
        </Flyer>
        <Flyer scrollYProgress={scrollYProgress} pos="bottom-[3%] left-[6%] w-14 sm:bottom-[9%] sm:w-24" from={{ x: -380, y: 220, rotate: -160 }} rotate={25} delay={1.4} drift={-80} floatTime={6.8}>
          <Slot src="/key.png" className="w-full" fallback={<div className="aspect-square w-full"><KeyArt /></div>} />
        </Flyer>
        <Flyer scrollYProgress={scrollYProgress} pos="right-[6%] bottom-[3%] w-16 sm:right-[8%] sm:bottom-[8%] sm:w-28" from={{ x: 420, y: 240, rotate: 100 }} rotate={-8} delay={1.6} drift={-140} floatTime={5.8}>
          <Envelope className="aspect-[4/3] w-full" />
        </Flyer>
      </div>

      <motion.div style={{ y: sheetY }} className="relative mx-auto w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 70, rotate: 2 }}
          animate={{ opacity: 1, y: 0, rotate: -0.4 }}
          transition={{ type: 'spring', stiffness: 70, damping: 16 }}
          className="paper on-paper relative grid gap-8 p-6 pt-10 text-ink sm:p-10 sm:pt-12 md:grid-cols-[1.2fr_1fr] md:items-end"
        >
          <motion.p
            initial={{ opacity: 0, scale: 1.9, rotate: -8 }}
            animate={{ opacity: 1, scale: 1, rotate: -2 }}
            transition={{ type: 'spring', stiffness: 220, damping: 15, delay: 1.3 }}
            className="mono absolute -top-4 left-5 border-[3px] border-double border-crimson bg-parchment px-3 py-1.5 text-[0.6rem] leading-5 text-crimson sm:left-9 sm:text-xs"
          >
            CASE ARCHIVE // BENGALURU<span className="hidden sm:inline"> // 12.9716° N</span>
          </motion.p>

          <div className="@container min-w-0">
            <motion.h1
              initial={{ opacity: 0, clipPath: 'inset(0 100% 0 0)' }}
              animate={{ opacity: 1, clipPath: 'inset(-5% 0% -5% 0)' }}
              transition={{ duration: 1, delay: 1.7, ease: [0.76, 0, 0.24, 1] }}
              className="poster-name text-[26cqw]"
              aria-label="Avlokita Pathania"
            >
              <span aria-hidden="true">Avlokita<br />Pathania</span>
            </motion.h1>
          </div>

          <div>
            <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 2.3 }} className="max-w-md text-xl leading-snug font-semibold sm:text-2xl">
              Building full-stack systems, computer vision pipelines and cloud-automated applications.
            </motion.p>
            <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 2.4 }} className="mono mt-4 leading-6 text-navy">
              B.E. CSE · BMS College of Engineering · Class of 2028 · <span className="whitespace-nowrap">CGPA 8.69</span>
            </motion.p>
            {/* The two buttons are replaced by one red ink stamp */}
            <div className="mt-7 py-2">
              <StampButton onStamp={() => scrollTo('cases')} />
            </div>
          </div>

          {/* Sherlock emblem flies in from the right. Put your image at public/sherlock.webp */}
          <motion.div
            initial={{ x: 220, rotate: 14, opacity: 0 }}
            animate={{ x: 0, rotate: 0, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 70, damping: 13, delay: 0.5 }}
            className="absolute -top-9 right-0 grid size-16 place-items-center rounded-full border-2 border-crimson bg-parchment/95 p-2 shadow-[0_14px_32px_#000] sm:-top-16 sm:-right-8 sm:size-36 sm:p-4"
          >
            <Slot src="/sherlock.webp" alt="Sherlock Holmes silhouette" className="h-full w-full object-contain" fallback={<SherlockMotif className="aspect-square w-full" />} />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}
