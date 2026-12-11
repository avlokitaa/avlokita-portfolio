import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Download, Menu as MenuIcon, Search } from 'lucide-react'
import { profile } from '../data/content'
import { Magnetic } from '../lib'
import { GithubIcon, Silhouette, Slot, SherlockMotif } from './Art'

export default function Hero({ onMenu, scrollTo }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 140])
  const spotY = useTransform(scrollYProgress, [0, 1], [0, -90])

  return (
    <section id="hero" ref={ref} className="relative flex min-h-dvh items-center overflow-hidden px-5 pt-24 pb-14 sm:px-8">
      <motion.div style={{ y: spotY }} className="spotlight absolute -inset-x-0 -top-20 -bottom-20" aria-hidden="true" />
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 md:grid-cols-[1.25fr_1fr]">
        <div className="order-2 md:order-1">
          <motion.p
            initial={{ opacity: 0, scale: 1.9, rotate: -8 }}
            animate={{ opacity: 1, scale: 1, rotate: -1.5 }}
            transition={{ type: 'spring', stiffness: 220, damping: 15, delay: 1.3 }}
            className="mono inline-block border-[3px] border-double border-crimson bg-oxblood/70 px-3 py-1.5 text-[0.62rem] leading-5 sm:text-xs"
          >
            CASE ARCHIVE // BENGALURU // 12.9716° N
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, scale: 0.88, clipPath: 'inset(0 100% 0 0)' }}
            animate={{ opacity: 1, scale: 1, clipPath: 'inset(-10% 0% -10% 0)' }}
            transition={{ duration: 1, delay: 1.7, ease: [0.76, 0, 0.24, 1] }}
            className="mt-6 origin-left font-display text-[clamp(2.5rem,10.5vw,6.2rem)] leading-[0.95] font-black tracking-wide"
          >
            AVLOKITA
            <br />
            PATHANIA
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.3 }}
            className="mt-6 max-w-xl text-xl leading-snug sm:text-2xl"
          >
            B.E. Computer Science &amp; Engineering, BMSCE Bengaluru <span className="text-slate">·</span> CGPA 8.69/10. Building full-stack systems, computer vision pipelines and cloud-automated applications.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 2.5 }} className="mt-9 flex flex-wrap gap-4">
            <Magnetic onClick={() => scrollTo('cases')} className="cta cta-primary">
              <Search size={16} /> [ View Cases ]
            </Magnetic>
            <Magnetic onClick={onMenu} className="cta cta-ghost">
              <MenuIcon size={16} /> [ Go Directly to Menu ]
            </Magnetic>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.8 }} className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-base">
            <a href={profile.resume} download={profile.resumeName} className="flex items-center gap-2 py-1 underline decoration-crimson underline-offset-4 hover:text-slate">
              <Download size={16} /> Resume PDF
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 py-1 underline decoration-crimson underline-offset-4 hover:text-slate">
              <GithubIcon /> github.com/avlokitaa
            </a>
          </motion.div>
        </div>

        <motion.div style={{ y: portraitY }} className="order-1 mx-auto w-full max-w-[17rem] md:order-2 md:max-w-sm">
          {/* Portrait Frame Smooth Entrance */}
          <motion.div
            initial={{ opacity: 0, y: 36, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative aspect-[3/4] border border-slate/50 bg-navy p-3 shadow-[0_30px_80px_#000]">
              <span aria-hidden="true" className="pointer-events-none absolute inset-1.5 border border-parchment/15" />
              <motion.div
                initial={{ scale: 1.12, filter: 'brightness(0.4)' }}
                animate={{ scale: 1, filter: 'brightness(1)' }}
                transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                className="relative h-full overflow-hidden bg-gradient-to-b from-navy to-ink"
              >
                <Slot
                  src="/portrait.jpg"
                  alt="Portrait of Avlokita Pathania"
                  className="h-full w-full object-cover object-center"
                  fallback={<Silhouette />}
                />
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,transparent_45%,rgb(0_0_0/.55))]" />
              </motion.div>
              <p className="mono absolute -bottom-6 left-0 text-[0.6rem] text-slate">SUBJECT: A. PATHANIA // FILE 2028</p>
            </div>

            {/* Sherlock Silhouette Sweeping Smoothly Right -> Left */}
            <motion.div
              initial={{ x: 260, rotate: 12, opacity: 0 }}
              animate={{ x: 0, rotate: 0, opacity: 1 }}
              transition={{ duration: 1.05, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -bottom-5 -left-7 grid size-28 place-items-center rounded-full border-2 border-crimson bg-parchment/95 p-3 shadow-[0_14px_32px_#000] sm:-left-12 sm:size-36 sm:p-4"
            >
              <Slot
                src="/sherlock.webp"
                alt="Sherlock Holmes silhouette"
                className="h-full w-full object-contain"
                fallback={<SherlockMotif className="aspect-square w-full" />}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}