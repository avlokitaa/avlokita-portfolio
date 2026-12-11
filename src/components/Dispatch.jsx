import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Copy, Download, ExternalLink, FileText, Mail, Send, X } from 'lucide-react'
import { cases, certifications, field, profile, arsenal } from '../data/content'
import { Magnetic, SectionHead, reveal, useModal } from '../lib'
import { Envelope, GithubIcon } from './Art'

function ResumeModal({ onClose }) {
  const ref = useRef(null)
  useModal(ref, onClose)
  return (
    <motion.div ref={ref} role="dialog" aria-modal="true" aria-labelledby="resume-title" data-lenis-prevent onClick={(e) => e.target === e.currentTarget && onClose()} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[85] overflow-y-auto bg-ink/90 p-4 sm:p-8">
      <motion.div initial={{ y: 60, rotate: 2, opacity: 0 }} animate={{ y: 0, rotate: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }} transition={{ type: 'spring', stiffness: 160, damping: 20 }} className="paper on-paper mx-auto max-w-3xl p-6 text-ink sm:p-10">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="mono text-navy">Resume dossier · preview</p>
            <h2 id="resume-title" className="font-display text-3xl font-black sm:text-4xl">{profile.name}</h2>
            <p className="mono mt-1 text-navy">B.E. CSE · BMSCE Bengaluru · CGPA 8.69/10 · {profile.github.replace('https://', '')}</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close preview (Esc)" className="cta border-ink px-2 py-2"><X size={16} /></button>
        </div>
        <h3 className="mono mt-8 border-b border-ink/30 pb-1 text-crimson">Projects</h3>
        <ul className="mt-3 space-y-2">{cases.map((c) => <li key={c.id}><b>{c.title}</b> <span className="mono text-navy">· {c.status}</span></li>)}</ul>
        <h3 className="mono mt-6 border-b border-ink/30 pb-1 text-crimson">Leadership</h3>
        <ul className="mt-3 space-y-1">{field.map((f) => <li key={f.role}><b>{f.role}</b>, {f.org}</li>)}</ul>
        <h3 className="mono mt-6 border-b border-ink/30 pb-1 text-crimson">Skills</h3>
        <ul className="mt-3 space-y-1">{Object.entries(arsenal).map(([k, v]) => <li key={k}><b>{k}:</b> {v.join(', ')}</li>)}</ul>
        <h3 className="mono mt-6 border-b border-ink/30 pb-1 text-crimson">Certifications</h3>
        <p className="mt-3">{certifications.join(' · ')}</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href={profile.resume} download={profile.resumeName} className="cta border-crimson bg-crimson text-parchment"><Download size={15} /> Download PDF</a>
          <a href={profile.resume} target="_blank" rel="noreferrer" className="cta border-ink"><ExternalLink size={15} /> Open PDF in new tab</a>
        </div>
        <p className="mono mt-4 text-[0.62rem] text-navy">This preview is a summary of the site. The PDF is the full resume.</p>
      </motion.div>
    </motion.div>
  )
}

function EmailModal({ onClose, copyEmail, copy }) {
  const ref = useRef(null)
  useModal(ref, onClose)
  const [subject, setSubject] = useState('')
  const [body, setBody] = useState('')

  const encodedTo = encodeURIComponent(profile.email)
  const encodedSubject = encodeURIComponent(subject || 'Case Dispatch // Portfolio Inquiry')
  const encodedBody = encodeURIComponent(body)

  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodedTo}&su=${encodedSubject}&body=${encodedBody}`
  const mailtoHref = `mailto:${profile.email}?subject=${encodedSubject}&body=${encodedBody}`

  return (
    <motion.div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-labelledby="dispatch-modal-title"
      data-lenis-prevent
      onClick={(e) => e.target === e.currentTarget && onClose()}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[85] grid place-items-center overflow-y-auto bg-ink/90 p-4 sm:p-8"
    >
      <motion.div
        initial={{ y: 50, rotate: -1.5, opacity: 0 }}
        animate={{ y: 0, rotate: 0, opacity: 1 }}
        exit={{ y: 30, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 170, damping: 20 }}
        className="paper on-paper w-full max-w-xl p-6 text-ink sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="mono text-navy">Direct wire · correspondence</p>
            <h2 id="dispatch-modal-title" className="font-display text-2xl font-black sm:text-3xl">Send a Dispatch</h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Close mail modal (Esc)" className="cta border-ink px-2 py-2">
            <X size={16} />
          </button>
        </div>

        {/* Visible Email Address + One-Click Copy */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border border-ink/30 bg-ink/5 px-4 py-3">
          <div>
            <span className="mono block text-[0.65rem] text-navy">RECIPIENT ADDRESS</span>
            <span className="font-mono text-sm font-semibold select-all">{profile.email}</span>
          </div>
          <button type="button" onClick={copyEmail} className="cta border-ink px-3 py-1.5 text-xs">
            {copy === 'done' ? <Check size={14} /> : <Copy size={14} />}
            <span>{copy === 'done' ? 'Copied' : 'Copy ID'}</span>
          </button>
        </div>

        {/* Compose Fields */}
        <div className="mt-5 space-y-4">
          <label className="block">
            <span className="mono text-xs text-navy">Subject</span>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Internship opportunity / Project collaboration"
              className="mt-1 w-full border border-ink/40 bg-transparent px-3 py-2 font-mono text-sm text-ink placeholder:text-ink/40 focus:border-crimson focus:outline-none"
            />
          </label>

          <label className="block">
            <span className="mono text-xs text-navy">Message</span>
            <textarea
              rows={4}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Hi Avlokita, I came across your case files and wanted to connect..."
              className="mt-1 w-full border border-ink/40 bg-transparent px-3 py-2 text-sm text-ink placeholder:text-ink/40 focus:border-crimson focus:outline-none"
            />
          </label>
        </div>

        {/* Send Actions */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a href={gmailHref} target="_blank" rel="noreferrer" className="cta border-crimson bg-crimson text-parchment">
            <Send size={14} /> Open in Gmail
          </a>
          <a href={mailtoHref} className="cta border-ink">
            <Mail size={14} /> Open Mail App
          </a>
        </div>

        <p className="mono mt-4 text-[0.62rem] text-navy">
          Opens your pre-filled draft in Gmail or your default mail client.
        </p>
      </motion.div>
    </motion.div>
  )
}

export default function Dispatch() {
  const [open, setOpen] = useState(false)
  const [mailOpen, setMailOpen] = useState(false)
  const [copy, setCopy] = useState('idle')
  const timer = useRef()
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopy('done')
    } catch {
      setCopy('failed')
    }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopy('idle'), 2500)
  }

  return (
    <section id="dispatch" aria-label="Resume and contact" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <SectionHead kicker="Sealed correspondence" title="Resume & Dispatch" />
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.6fr]">
        <motion.div {...reveal} whileHover={{ rotate: -4, scale: 1.04 }} data-hover className="mx-auto w-56 sm:w-72"><Envelope className="aspect-[4/3] w-full drop-shadow-[0_20px_30px_#000]" /></motion.div>
        <motion.div {...reveal} className="border border-slate/40 bg-navy p-6 sm:p-10">
          <p className="text-xl">Open the resume dossier, download the full PDF, or send a dispatch directly.</p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Magnetic onClick={() => setOpen(true)} className="cta cta-primary"><FileText size={15} /> Preview resume dossier</Magnetic>
            <Magnetic as="a" href={profile.resume} download={profile.resumeName} className="cta cta-ghost"><Download size={15} /> Download PDF</Magnetic>
            <Magnetic as="a" href={profile.github} target="_blank" rel="noreferrer" className="cta cta-ghost"><GithubIcon /> github.com/avlokitaa</Magnetic>
            <Magnetic onClick={() => setMailOpen(true)} className="cta cta-ghost"><Mail size={15} /> Email dispatch</Magnetic>
            <Magnetic onClick={copyEmail} className="cta cta-ghost">{copy === 'done' ? <Check size={15} /> : <Copy size={15} />} <span aria-live="polite">{copy === 'done' ? 'Copied' : copy === 'failed' ? profile.email : 'Copy email'}</span></Magnetic>
          </div>
        </motion.div>
      </div>
      <AnimatePresence>{open && <ResumeModal onClose={() => setOpen(false)} />}</AnimatePresence>
      <AnimatePresence>{mailOpen && <EmailModal onClose={() => setMailOpen(false)} copyEmail={copyEmail} copy={copy} />}</AnimatePresence>
    </section>
  )
}