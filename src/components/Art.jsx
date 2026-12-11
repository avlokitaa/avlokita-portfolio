import { useState } from 'react'

const P = '#EAE6DF'
const S = '#8A99B5'
const C = '#9E1B32'
const O = '#38070F'
const N = '#122345'

// Shows `fallback` until the image at `src` loads. A missing file never leaves a broken icon.
export function Slot({ src, alt = '', className = '', fallback }) {
  const [ok, setOk] = useState(false)
  return (
    <>
      <img src={src} alt={alt} onLoad={() => setOk(true)} onError={() => setOk(false)} className={ok ? className : 'hidden'} />
      {!ok && fallback}
    </>
  )
}

export function Silhouette() {
  return (
    <svg viewBox="0 0 200 260" className="h-full w-full" role="img" aria-label="Portrait placeholder silhouette">
      <defs>
        <linearGradient id="rim" x1="0" x2="1">
          <stop offset="0" stopColor={S} stopOpacity=".7" />
          <stop offset="1" stopColor={N} stopOpacity=".2" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="98" rx="42" ry="52" fill="#000" stroke="url(#rim)" strokeWidth="2" />
      <path d="M12 260c0-62 34-92 88-92s88 30 88 92z" fill="#000" stroke="url(#rim)" strokeWidth="2" />
    </svg>
  )
}

function Drawn() {
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full" role="img" aria-label="Sherlock Holmes emblem">
      <circle cx="60" cy="60" r="56" fill={O} stroke={C} strokeWidth="4" />
      <circle cx="60" cy="60" r="49" fill="none" stroke={P} strokeOpacity=".5" strokeDasharray="2 5" />
      <path d="M44 46h32l1 12 9 11-8 3 1 7-4 3 1 8c-3 6-11 4-15 3l1 8 17 12c-12 6-29 7-43 0l12-15V82c-8-8-10-22-4-36z" fill={P} />
      <path d="M32 50c0-19 13-29 29-29 15 0 25 9 27 25l13 7c-8 3-17 1-22-2H48l-17 12-8-1c2-6 5-10 9-12z" fill={S} />
      <path d="M44 23c-4 9-5 18-4 29M70 22c4 8 6 17 6 27M33 48h53" fill="none" stroke={O} strokeWidth="1.5" />
      <path d="M55 21l-8-6 12 3 2-6 3 7 11-3-9 7z" fill={S} />
      <circle cx="87" cy="85" r="15" fill={N} stroke={P} strokeWidth="4" />
      <path d="M98 96l13 13" stroke={P} strokeWidth="6" strokeLinecap="round" />
      <path className="shimmer" d="M78 83a10 10 0 0 1 8-8" fill="none" stroke={P} strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

export function SherlockMotif({ className = '' }) {
  return (
    <div className={className}>
      <Slot src="/sherlock-motif.png" alt="Sherlock Holmes emblem" className="h-full w-full object-contain" fallback={<Drawn />} />
    </div>
  )
}

function DrawnEnvelope() {
  return (
    <svg viewBox="0 0 160 120" className="h-full w-full" role="img" aria-label="Wax-sealed envelope">
      <rect x="8" y="18" width="144" height="90" rx="4" fill={P} stroke={S} strokeWidth="3" />
      <path d="M9 20l71 52 71-52M9 106l52-48M151 106l-52-48" fill="none" stroke={S} strokeWidth="2.5" />
      <circle cx="80" cy="70" r="18" fill={C} stroke={O} strokeWidth="3" />
      <circle cx="80" cy="70" r="12" fill="none" stroke={P} strokeOpacity=".5" />
      <text x="80" y="75" textAnchor="middle" fontSize="14" fontFamily="serif" fill={P}>AP</text>
    </svg>
  )
}

export function Envelope({ className = '' }) {
  return (
    <div className={className}>
      <Slot src="/envelope.png" alt="Wax-sealed envelope" className="h-full w-full object-contain" fallback={<DrawnEnvelope />} />
    </div>
  )
}

export function GithubIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65S8.93 17.38 9 18v4M9 18c-4.51 2-5-2-7-2" />
    </svg>
  )
}
