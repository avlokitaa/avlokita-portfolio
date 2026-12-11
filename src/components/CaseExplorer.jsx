import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { cases } from '../data/content'
import { Magnetic, SectionHead, reveal } from '../lib'
import { GithubIcon } from './Art'
import Evidence from './Evidence'

const sheet = {
  enter: (d) => ({ opacity: 0, x: d * 90, rotateY: d * -16, transformPerspective: 1400 }),
  center: { opacity: 1, x: 0, rotateY: 0, transformPerspective: 1400, transition: { type: 'spring', stiffness: 220, damping: 26 } },
  exit: (d) => ({ opacity: 0, x: d * -90, rotateY: d * 16, transformPerspective: 1400, transition: { duration: 0.22 } }),
}

export default function CaseExplorer() {
  const [index, setIndex] = useState(0)
  const [dir, setDir] = useState(1)
  const tabs = useRef(null)
  const first = useRef(true)
  const c = cases[index]

  const go = (i) => {
    if (i < 0 || i >= cases.length || i === index) return
    setDir(i > index ? 1 : -1)
    setIndex(i)
  }

  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    const strip = tabs.current
    const tab = strip.children[index]
    strip.scrollTo({ left: tab.offsetLeft - (strip.clientWidth - tab.clientWidth) / 2, behavior: 'smooth' })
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
              className={`relative cursor-pointer rounded-t-lg border border-b-0 px-5 py-2.5 font-mono text-xs tracking-widest whitespace-nowrap ${i === index ? 'border-crimson text-parchment' : 'border-slate/40 bg-navy text-parchment/85 hover:border-slate'}`}
            >
              {i === index && <motion.span layoutId="activeTab" className="absolute inset-0 -z-0 rounded-t-lg bg-crimson" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />}
              <span className="relative">{x.id.replace('-', ' ')}</span>
            </button>
          ))}
        </div>

        <div className="relative z-10 [perspective:1600px]">
          <AnimatePresence mode="wait" custom={dir} initial={false}>
            <motion.article
              key={c.id}
              id="case-sheet"
              role="tabpanel"
              aria-labelledby={`tab-${index}`}
              custom={dir}
              variants={sheet}
              initial="enter"
              animate="center"
              exit="exit"
              className="grid overflow-hidden border border-slate/40 lg:grid-cols-[1.05fr_1fr]"
            >
              <div className="paper on-paper flex flex-col p-6 text-ink sm:p-10">
                <motion.span
                  initial={{ opacity: 0, scale: 2.4, rotate: -16 }}
                  animate={{ opacity: 1, scale: 1, rotate: -3 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 15, delay: 0.3 }}
                  className="mono self-start border-[3px] border-double border-crimson px-3 py-1.5 text-[0.7rem] font-medium text-crimson"
                >
                  {c.status}
                </motion.span>
                <p className="mono mt-6 text-navy">{c.id} / 05</p>
                <h3 className="mt-2 font-display text-2xl leading-tight font-black sm:text-4xl">{c.title}</h3>
                <p className="mono mt-6 text-navy">Investigation summary</p>
                <p className="mt-2 text-xl leading-snug">{c.details}</p>
                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech stack">
                  {c.tech.map((t) => <li key={t} className="tag">{t}</li>)}
                </ul>
                <Magnetic as="a" href={c.repo} target="_blank" rel="noreferrer" className="cta mt-8 self-start border-ink bg-ink text-parchment hover:shadow-[0_0_26px_rgb(158_27_50/.6)]">
                  <GithubIcon /> GitHub repository
                </Magnetic>
              </div>
              <div className="min-w-0 bg-navy p-6 sm:p-10">
                <p className="mono mb-5 text-slate">Evidence board</p>
                <Evidence media={c.media} />
              </div>
            </motion.article>
          </AnimatePresence>
        </div>

        <div className="mt-6 flex items-center justify-between gap-3">
          <Magnetic onClick={() => go(index - 1)} disabled={index === 0} className="cta cta-ghost disabled:cursor-default disabled:opacity-35"><ArrowLeft size={15} /> Previous case</Magnetic>
          <p className="mono hidden text-slate md:block">← → keys also turn the page</p>
          <Magnetic onClick={() => go(index + 1)} disabled={index === cases.length - 1} className="cta cta-primary disabled:cursor-default disabled:opacity-35">Next case <ArrowRight size={15} /></Magnetic>
        </div>
      </motion.div>
    </section>
  )
}
