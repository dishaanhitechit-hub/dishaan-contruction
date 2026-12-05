'use client'

import { useEffect, useState } from 'react'
import DishaanLogo from './DishaanLogo'

const MIN_SHOW_MS = 1700 // let the logo animation finish
const MAX_SHOW_MS = 5000 // never block the page longer than this
const EXIT_MS = 650

/**
 * Full-screen logo loader for the landing page.
 * Stays up until `ready` is true (video playing) and the intro has played,
 * then fades away to reveal the hero underneath.
 */
export default function HeroLoader({ ready }) {
  const [minDone, setMinDone] = useState(false)
  const [timedOut, setTimedOut] = useState(false)
  const [phase, setPhase] = useState('show') // show | exit | gone

  useEffect(() => {
    const t1 = setTimeout(() => setMinDone(true), MIN_SHOW_MS)
    const t2 = setTimeout(() => setTimedOut(true), MAX_SHOW_MS)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [])

  const shouldExit = minDone && (ready || timedOut)

  // Depends only on shouldExit (which flips false -> true once), so the
  // removal timer isn't cancelled by the phase change it triggers.
  useEffect(() => {
    if (!shouldExit) return
    setPhase('exit')
    const t = setTimeout(() => setPhase('gone'), EXIT_MS)
    return () => clearTimeout(t)
  }, [shouldExit])

  // Lock scrolling only while the loader is fully on screen
  const locked = phase === 'show'
  useEffect(() => {
    if (!locked) return
    const html = document.documentElement
    html.style.overflow = 'hidden'
    return () => {
      html.style.overflow = ''
    }
  }, [locked])

  if (phase === 'gone') return null

  return (
    <div
      className={`dhl-overlay ${phase === 'exit' ? 'dhl-exit' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading"
    >
      <div className="dhl-inner">
        <DishaanLogo animated className="dhl-logo" />
        <div className="dhl-progress" aria-hidden="true">
          <span />
        </div>
      </div>

      <style>{`
        .dhl-overlay {
          position: fixed; inset: 0; z-index: 9999;
          display: flex; align-items: center; justify-content: center;
          background: #ffffff;
          transition: opacity ${EXIT_MS}ms cubic-bezier(.65,0,.35,1), visibility 0s linear ${EXIT_MS}ms;
        }
        .dhl-overlay.dhl-exit { opacity: 0; visibility: hidden; pointer-events: none; }
        .dhl-inner {
          display: flex; flex-direction: column; align-items: center; gap: 28px;
          transition: transform ${EXIT_MS}ms cubic-bezier(.65,0,.35,1);
        }
        .dhl-exit .dhl-inner { transform: scale(1.06) translateY(-8px); }
        .dhl-logo { width: min(400px, 74vw); height: auto; overflow: visible; }

        .dhl-progress {
          position: relative; width: min(160px, 40vw); height: 2px;
          background: rgba(17,17,17,.08); overflow: hidden; border-radius: 2px;
          opacity: 0; animation: dhl-fade .4s ease 1.2s forwards;
        }
        .dhl-progress span {
          position: absolute; inset: 0; width: 40%;
          background: #B3262B;
          animation: dhl-slide 1.1s cubic-bezier(.65,0,.35,1) infinite;
        }

        /* Box grows from the left */
        .dhl-anim .dhl-box {
          transform-box: fill-box; transform-origin: left center;
          animation: dhl-grow-x .45s cubic-bezier(.22,1,.36,1) both;
        }
        /* "Hi" rises inside the box */
        .dhl-anim .dhl-hi {
          animation: dhl-rise .45s cubic-bezier(.22,1,.36,1) .25s both;
        }
        /* Yellow dot drops in with a bounce, then breathes */
        .dhl-anim .dhl-dot {
          transform-box: fill-box; transform-origin: center;
          animation:
            dhl-drop .55s cubic-bezier(.34,1.56,.64,1) .55s both,
            dhl-pulse 1.4s ease-in-out 1.6s infinite;
        }
        .dhl-anim .dhl-word { animation: dhl-fade-out .2s ease 1.3s forwards; }
        /* Solid DISHAAN replaces the pen strokes once they finish */
        .dhl-anim .dhl-word-solid { animation: dhl-fade .25s ease 1.15s both; opacity: 0; }

        /* Stroked letters are "written" in */
        .dhl-anim .dhl-word path,
        .dhl-anim .dhl-tech path {
          stroke-dasharray: 1; stroke-dashoffset: 1;
          animation: dhl-draw .55s cubic-bezier(.65,0,.35,1) forwards;
        }
        .dhl-anim .dhl-word path:nth-child(1) { animation-delay: .15s; }
        .dhl-anim .dhl-word path:nth-child(2) { animation-delay: .22s; }
        .dhl-anim .dhl-word path:nth-child(3) { animation-delay: .29s; }
        .dhl-anim .dhl-word path:nth-child(4) { animation-delay: .36s; }
        .dhl-anim .dhl-word path:nth-child(5) { animation-delay: .43s; }
        .dhl-anim .dhl-word path:nth-child(6) { animation-delay: .50s; }
        .dhl-anim .dhl-word path:nth-child(7) { animation-delay: .57s; }
        .dhl-anim .dhl-tech path:nth-child(1) { animation-delay: .50s; }
        .dhl-anim .dhl-tech path:nth-child(2) { animation-delay: .62s; }
        .dhl-anim .dhl-tech path:nth-child(3) { animation-delay: .70s; }
        .dhl-anim .dhl-tech path:nth-child(4) { animation-delay: .82s; }
        .dhl-anim .dhl-tech path:nth-child(5) { animation-delay: .94s; }
        .dhl-anim .dhl-dash {
          transform-box: fill-box; transform-origin: left center;
          animation: dhl-grow-x .3s cubic-bezier(.22,1,.36,1) .45s both;
        }
        /* Red lines streak in from the right */
        .dhl-anim .dhl-line {
          transform-box: fill-box; transform-origin: right center;
          animation: dhl-grow-x .5s cubic-bezier(.22,1,.36,1) both;
        }
        .dhl-anim .dhl-line-1 { animation-delay: 1.00s; }
        .dhl-anim .dhl-line-2 { animation-delay: 1.08s; }
        .dhl-anim .dhl-line-3 { animation-delay: 1.16s; }

        @keyframes dhl-draw { to { stroke-dashoffset: 0; } }
        @keyframes dhl-grow-x { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        @keyframes dhl-rise { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
        @keyframes dhl-drop {
          from { opacity: 0; transform: translateY(-40px) rotate(-90deg) scale(.4); }
          to { opacity: 1; transform: none; }
        }
        @keyframes dhl-pulse { 0%,100% { transform: scale(1); } 50% { transform: scale(.82); } }
        @keyframes dhl-fade { to { opacity: 1; } }
        @keyframes dhl-fade-out { to { opacity: 0; } }
        @keyframes dhl-slide { from { transform: translateX(-100%); } to { transform: translateX(250%); } }

        @media (prefers-reduced-motion: reduce) {
          .dhl-anim *, .dhl-progress, .dhl-progress span { animation: none !important; }
          .dhl-anim .dhl-word path, .dhl-anim .dhl-tech path { stroke-dashoffset: 0; }
          .dhl-anim .dhl-word { display: none; }
          .dhl-anim .dhl-word-solid { opacity: 1; }
          .dhl-progress { opacity: 1; }
        }
      `}</style>
    </div>
  )
}
