import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { cases } from '../data/content'
import { Magnetic, SectionHead, reveal } from '../lib'
import { GithubIcon } from './Art'
import Evidence from './Evidence'

function CaseSheet({ c, total }) {
  return (
    <div className="grid border border-slate/40 bg-navy shadow-[0_25px_60px_rgba(0,0,0,0.8)] lg:grid-cols-[1.05fr_1fr]">
      {/* Left Binder Spine Crease */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-20 w-5 bg-gradient-to-r from-black/45 via-black/15 to-transparent"
      />

      <div className="paper on-paper flex flex-col p-6 text-ink sm:p-10">
        <span className="mono self-start -rotate-2 border-[3px] border-double border-crimson px-3 py-1.5 text-[0.7rem] font-medium text-crimson">
          {c.status}
        </span>
        <p className="mono mt-6 text-navy">
          {c.id} / 0{total}
        </p>
        <h3 className="mt-2 font-display text-2xl leading-tight font-black sm:text-4xl">{c.title}</h3>
        <p className="mono mt-6 text-navy">Investigation summary</p>
        <p className="mt-2 text-xl leading-snug">{c.details}</p>
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech stack">
          {c.tech.map((t) => (
            <li key={t} className="tag">
              {t}
            </li>
          ))}
        </ul>
        <Magnetic
          as="a"
          href={c.repo}
          target="_blank"
          rel="noreferrer"
          className="cta mt-8 self-start border-ink bg-ink text-parchment hover:shadow-[0_0_26px_rgb(158_27_50/.6)]"
        >
          <GithubIcon /> GitHub repository
        </Magnetic>
      </div>

      <div className="min-w-0 bg-navy p-6 sm:p-10">
        <p className="mono mb-5 text-slate">Evidence board</p>
        <Evidence media={c.media} />
      </div>
    </div>
  )
}

export default function CaseExplorer() {
  const [index, setIndex] = useState(0)
  const [flipping, setFlipping] = useState(null) // { from: number, dir: 1 | -1 }
  const tabs = useRef(null)
  const first = useRef(true)

  const go = (next) => {
    if (next < 0 || next >= cases.length || next === index || flipping) return
    const dir = next > index ? 1 : -1
    if (dir === 1) {
      // Forward: reveal next page underneath while old page swings open to the left
      setFlipping({ caseData: cases[index], dir: 1 })
      setIndex(next)
    } else {
      // Backward: swing previous page back from the left onto the stack
      setFlipping({ caseData: cases[next], dir: -1, target: next })
    }
  }

  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    const strip = tabs.current
    const tab = strip?.children[index]
    if (strip && tab) {
      strip.scrollTo({ left: tab.offsetLeft - (strip.clientWidth - tab.clientWidth) / 2, behavior: 'smooth' })
    }
  }, [index])

  const onKey = (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.target.closest('input, textarea, video, iframe')) return
    if (e.key === 'ArrowRight') go(index + 1)
    if (e.key === 'ArrowLeft') go(index - 1)
  }

  return (
    <section id="cases" aria-label="Case files" className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8" onKeyDown={onKey}>
      <SectionHead kicker="The filing cabinet" title="Case Files" />
      <motion.div {...reveal}>
        <div ref={tabs} role="tablist" aria-label="Case folders" className="flex gap-1 overflow-x-auto px-1 pt-2">
          {cases.map((x, i) => (
            <button
              key={x.id}
              id={`tab-${i}`}
              role="tab"
              type="button"
              aria-selected={i === index}
              aria-controls="case-sheet"
              tabIndex={i === index ? 0 : -1}
              onClick={() => go(i)}
              className={`relative cursor-pointer rounded-t-lg border border-b-0 px-5 py-2.5 font-mono text-xs tracking-widest whitespace-nowrap ${
                i === index ? 'border-crimson text-parchment' : 'border-slate/40 bg-navy text-parchment/85 hover:border-slate'
              }`}
            >
              {i === index && (
                <motion.span
                  layoutId="activeTab"
                  className="absolute inset-0 -z-0 rounded-t-lg bg-crimson"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative">{x.id.replace('-', ' ')}</span>
            </button>
          ))}
        </div>

        {/* 3D Binder Stage */}
        <div className="relative z-10" style={{ perspective: '2400px' }}>
          {/* Physical stacked folder edges underneath */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-2 -bottom-2 h-full translate-y-1 border border-slate/25 bg-navy/60" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-1 -bottom-1 h-full translate-y-0.5 border border-slate/35 bg-navy/80" />

          {/* Base Sheet (Always sitting flat underneath so it's uncovered as top page peels) */}
          <article id="case-sheet" role="tabpanel" aria-labelledby={`tab-${index}`} className="relative">
            <CaseSheet c={cases[index]} total={cases.length} />
          </article>

          {/* Animated Turning Leaf Overlay */}
          <AnimatePresence>
            {flipping && (
              <motion.div
                key={`flip-${flipping.caseData.id}-${flipping.dir}`}
                initial={{ rotateY: flipping.dir === 1 ? 0 : -115 }}
                animate={{ rotateY: flipping.dir === 1 ? -115 : 0 }}
                transition={{ duration: 0.65, ease: [0.42, 0, 0.2, 1] }}
                onAnimationComplete={() => {
                  if (flipping.dir === -1 && flipping.target !== undefined) {
                    setIndex(flipping.target)
                  }
                  setFlipping(null)
                }}
                style={{
                  transformOrigin: 'left center',
                  transformStyle: 'preserve-3d',
                }}
                className="pointer-events-none absolute inset-0 z-30"
              >
                {/* Front Face of the Turning Page */}
                <div style={{ backfaceVisibility: 'hidden' }} className="relative h-full w-full">
                  <CaseSheet c={flipping.caseData} total={cases.length} />
                  {/* Dynamic highlight/shadow sweep as page bends */}
                  <motion.div
                    initial={{ opacity: flipping.dir === 1 ? 0 : 0.65 }}
                    animate={{ opacity: flipping.dir === 1 ? 0.65 : 0 }}
                    transition={{ duration: 0.65 }}
                    className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent"
                  />
                </div>

                {/* Back Face of the Turning Page (visible once rotated past 90deg) */}
                <div
                  style={{
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                  }}
                  className="absolute inset-0 flex items-center justify-center border border-slate/40 bg-gradient-to-l from-[#1c1917] via-[#0f172a] to-ink shadow-[0_30px_80px_rgba(0,0,0,0.9)]"
                >
                  <span className="mono -rotate-90 text-xs tracking-[0.35em] text-slate/40">
                    CLASSIFIED DOSSIER // {flipping.caseData.id}
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-8 flex items-center justify-between gap-3">
          <Magnetic
            onClick={() => go(index - 1)}
            disabled={index === 0 || Boolean(flipping)}
            className="cta cta-ghost disabled:cursor-default disabled:opacity-35"
          >
            <ArrowLeft size={15} /> Previous case
          </Magnetic>
          <p className="mono hidden text-slate md:block">← → keys also turn the page</p>
          <Magnetic
            onClick={() => go(index + 1)}
            disabled={index === cases.length - 1 || Boolean(flipping)}
            className="cta cta-primary disabled:cursor-default disabled:opacity-35"
          >
            Next case <ArrowRight size={15} />
          </Magnetic>
        </div>
      </motion.div>
    </section>
  )
}