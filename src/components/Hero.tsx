import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import Typed from 'typed.js'

const roles = [
  'Ambassador at Intel and Honors College',
  'AI Agents & Orchestration',
  'Agentic Software Developer',
  'Full-Stack AI Engineer',
  'Backend Systems Engineer',
  'Student Leader & Athlete',
  'Hackathon Winner',
]

function HeroPortrait({ photo, alt }: { photo: 'sunset' | 'white-shirt'; alt: string }) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.15 }}
      className={`hero-portrait portrait-${photo}`}
    >
      <div className="portrait-photo">
        <img src={`/assets/hero-${photo}.webp`} alt={alt} fetchPriority="high" />
      </div>
    </motion.figure>
  )
}

export default function Hero() {
  const typedRef = useRef<HTMLSpanElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion || !typedRef.current) return
    const typed = new Typed(typedRef.current, {
      strings: roles,
      contentType: 'text',
      typeSpeed: 25,
      backSpeed: 12,
      backDelay: 1000,
      loop: true,
      smartBackspace: true,
    })
    return () => typed.destroy()
  }, [reducedMotion])

  return (
    <section id="hero" className="hero-section">
      <div className="hero-atmosphere" aria-hidden="true" />
      <div className="section-container hero-container">
        <div className="hero-layout">
          <HeroPortrait photo="sunset" alt="Shivendra Bhagat overlooking the coast at sunset" />
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="hero-copy"
          >
            <p className="eyebrow hero-eyebrow">
              <span className="status-dot" />
              Hello, I'm
            </p>
            <h1>
              Shivendra
              <br />
              <span>Bhagat</span>
              <span className="accent-dot">.</span>
              <span className="hero-nickname">(Shiv)</span>
            </h1>
            <div className="hero-role">
              <span className="role-prefix" aria-hidden="true">
                ↳
              </span>
              <span className="sr-only">{roles.join(', ')}</span>
              <span className="role-text" aria-hidden="true">
                {reducedMotion ? 'Full-Stack AI Engineer' : <span ref={typedRef} />}
              </span>
            </div>
            <div className="hero-education">
              <p>Major: B.S. Computer Science, Minor: Applied Mathematics</p>
              <p>Honors College, Texas State University</p>
              <p className="hero-gpa">
                <span>
                  4.0 <small>CS Major GPA</small>
                </span>
                <span className="gpa-divider" />
                <span>
                  3.91 <small>Overall GPA</small>
                </span>
              </p>
            </div>
            <div className="hero-personal">
              <p>Building software that solves real problems.</p>
              <p>
                I write code. Coffee writes me. <span aria-label="coffee">☕</span>
              </p>
            </div>
          </motion.div>
          <HeroPortrait photo="white-shirt" alt="Shivendra Bhagat in a white shirt and red tie" />
        </div>
      </div>
    </section>
  )
}
