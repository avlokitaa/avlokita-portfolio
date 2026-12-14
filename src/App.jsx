import { useCallback, useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from 'framer-motion'
import { LayoutGrid } from 'lucide-react'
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
      <header className="fixed top-[3px] right-0 left-0 z-[60] bg-ink/70 backdrop-blur">
        <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3 sm:px-8">
          <a href={profile.pinterest || 'https://pin.it/3uGczSFWT'} target="_blank" rel="noreferrer" className="hidden cursor-pointer font-display text-xl font-black tracking-widest transition hover:text-crimson sm:block" aria-label="Pinterest profile" title="Pinterest">A.P.</a>
          <ul className="ml-auto flex items-center gap-4 text-base font-semibold sm:gap-9 sm:text-xl">
            {[['About me', 'profile'], ['Resume', 'dispatch'], ['Work', 'cases']].map(([label, id]) => (
              <li key={id}>
                <button type="button" onClick={() => scroll.scrollTo(id)} className="cursor-pointer py-1 underline-offset-8 hover:text-slate hover:underline hover:decoration-crimson hover:decoration-2">{label}</button>
              </li>
            ))}
            <li>
              <button type="button" onClick={() => setMenu(true)} aria-haspopup="dialog" aria-label="Open the evidence wall" title="Evidence wall" className="grid size-10 cursor-pointer place-items-center rounded-full border border-slate/60 hover:border-parchment hover:text-slate"><LayoutGrid size={18} /></button>
            </li>
            <li>
              <motion.a href={`mailto:${profile.email}`} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }} className="block rounded-full bg-crimson px-4 py-2 text-base text-parchment hover:bg-[#b3213a] sm:px-6 sm:text-lg">Get in touch</motion.a>
            </li>
          </ul>
        </nav>
      </header>
      <main id="main">
        <Hero onMenu={() => setMenu(true)} scrollTo={scroll.scrollTo} />
        <CaseExplorer />
        <Profile />
        <Field />
        <Arsenal />
        <Dispatch />
      </main>
      <footer className="border-t border-slate/30 py-10 text-center"><p className="mono text-slate">Avlokita Pathania · Bengaluru · Case closed</p></footer>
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