import { useCallback, useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from 'framer-motion'
import { Download, Menu as MenuIcon } from 'lucide-react'
import { profile } from './data/content'
import { SmoothScroll, useScrollApi } from './lib'
import Cursor from './components/Cursor'
import Hero from './components/Hero'
import MasterIndex from './components/MasterIndex'
import CaseExplorer from './components/CaseExplorer'
import { Arsenal, Field, Profile } from './components/Sections'
import Dispatch from './components/Dispatch'

function Shell() {
  const scroll = useScrollApi()
  const [menu, setMenu] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 })

  // Jump after the curtain has lifted, so the page lands where the visitor chose.
  const pick = useCallback((id) => {
    setMenu(false)
    setTimeout(() => scroll.scrollTo(id), 750)
  }, [scroll])

  return (
    <>
      <motion.div aria-hidden="true" style={{ scaleX: progress }} className="fixed top-0 right-0 left-0 z-[90] h-[3px] origin-left bg-crimson shadow-[0_0_12px_#9E1B32]" />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[95] focus:bg-crimson focus:p-3">Skip to content</a>
      <header className="fixed top-[3px] right-0 left-0 z-[60]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 sm:px-8">
          <a
            href={profile.pinterest}
            target="_blank"
            rel="noreferrer"
            aria-label="Pinterest profile"
            title="Pinterest"
            className="cursor-pointer font-display text-xl font-black tracking-widest transition hover:text-crimson"
          >
            A.P.
          </a>
          <div className="flex items-center gap-2">
            <a href={profile.resume} download={profile.resumeName} className="cta cta-ghost bg-ink/70 px-3 py-2 backdrop-blur"><Download size={14} /> <span className="hidden sm:inline">Resume PDF</span></a>
            <button type="button" onClick={() => setMenu(true)} className="cta cta-primary px-3 py-2" aria-haspopup="dialog"><MenuIcon size={14} /> Index</button>
          </div>
        </div>
      </header>
      <main id="main">
        <Hero onMenu={() => setMenu(true)} scrollTo={scroll.scrollTo} />
        <CaseExplorer />
        <Profile />
        <Field />
        <Arsenal />
        <Dispatch />
      </main>
      <footer className="border-t border-slate/30 px-5 py-10 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="mono text-slate">Avlokita Pathania · Bengaluru · Case closed</p>
          <div className="mono flex items-center gap-6">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="underline decoration-crimson underline-offset-4 transition hover:text-slate"
            >
              GitHub ↗
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="underline decoration-crimson underline-offset-4 transition hover:text-slate"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
      </footer>
      <AnimatePresence>{menu && <MasterIndex onClose={() => setMenu(false)} onPick={pick} />}</AnimatePresence>
      <div className="grain" aria-hidden="true" />
      <div className="vignette" aria-hidden="true" />
      <Cursor />
    </>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <Shell />
      </SmoothScroll>
    </MotionConfig>
  )
}