import { motion, useScroll, useSpring } from 'framer-motion'
import { useRef } from 'react'
import { Award } from 'lucide-react'
import { arsenal, certifications, field } from '../data/content'
import { SectionHead, reveal } from '../lib'

export function Profile() {
  return (
    <section id="profile" aria-label="Investigator profile" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <SectionHead kicker="Investigator profile" title="Detective Profile" />
      <div className="grid gap-6 md:grid-cols-[1fr_1.4fr]">
        <motion.div {...reveal} whileHover={{ y: -6 }} className="border border-slate/40 bg-navy p-8">
          <p className="mono text-slate">Cumulative GPA</p>
          <p className="font-display text-7xl font-black">8.69<span className="text-3xl text-slate">/10</span></p>
        </motion.div>
        <motion.div {...reveal} transition={{ ...reveal.transition, delay: 0.1 }} whileHover={{ y: -6 }} className="border border-slate/40 bg-navy p-8">
          <p className="mono text-slate">Education</p>
          <p className="mt-2 font-display text-2xl font-bold">B.E. Computer Science &amp; Engineering</p>
          <p className="mt-2 text-xl">BMS College of Engineering, Bengaluru · Class of 2028</p>
          <p className="mt-4 text-xl">Building full-stack systems, computer vision pipelines and cloud-automated applications.</p>
        </motion.div>
      </div>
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
