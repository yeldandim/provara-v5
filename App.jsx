import { useState, useEffect, useRef } from 'react'

/* ─────────────────────────────────────────────
   SVG VA Monogram — rendered inline, never an image
   ───────────────────────────────────────────── */
function VAMonogram({ size = 48, color = 'currentColor', className = '' }) {
  return (
    <svg
      width={size}
      height={size * 0.6}
      viewBox="0 0 100 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="VA monogram"
    >
      {/* V */}
      <path
        d="M2 4 L22 56 L32 56 L50 10"
        stroke={color}
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* A */}
      <path
        d="M50 10 L68 56 L78 56 L98 4"
        stroke={color}
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* A crossbar */}
      <path
        d="M57 38 L91 38"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  )
}

/* ─────────────────────────────────────────────
   Scroll reveal hook
   ───────────────────────────────────────────── */
function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('visible'); obs.disconnect() } },
      { threshold: 0.12 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return ref
}

/* ─────────────────────────────────────────────
   Navbar
   ───────────────────────────────────────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const links = ['About', 'Services', 'Approach', 'Leadership', 'Contact']

  return (
    <header
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        padding: '0 48px',
        height: '72px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        transition: 'background 0.5s, border-color 0.5s',
        background: scrolled ? 'rgba(10,10,10,0.95)' : 'transparent',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
      }}
    >
      {/* Logo */}
      <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
        <VAMonogram size={36} color="#c8790a" />
        <span style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 500,
          fontSize: '20px',
          letterSpacing: '0.12em',
          color: 'var(--c-white)',
          textTransform: 'uppercase',
        }}>
          Provara
        </span>
      </a>

      {/* Desktop nav */}
      <nav style={{ display: 'flex', alignItems: 'center', gap: '40px' }} className="hidden-mobile">
        {links.map(l => (
          <a key={l} href={`#${l.toLowerCase()}`} className="nav-link">{l}</a>
        ))}
      </nav>

      {/* CTA */}
      <a href="#contact" className="btn-amber hidden-mobile" style={{ fontSize: '10px', padding: '11px 24px' }}>
        Schedule Consultation
      </a>

      {/* Mobile burger */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '8px', display: 'none' }}
        className="show-mobile"
        aria-label="Toggle menu"
      >
        <div style={{ width: '22px', display: 'flex', flexDirection: 'column', gap: '5px' }}>
          {[0,1,2].map(i => (
            <div key={i} style={{ height: '1px', background: 'var(--c-white)', transition: 'all 0.3s',
              transform: menuOpen && i === 0 ? 'rotate(45deg) translate(4px, 4px)' :
                         menuOpen && i === 2 ? 'rotate(-45deg) translate(4px, -4px)' : 'none',
              opacity: menuOpen && i === 1 ? 0 : 1,
            }} />
          ))}
        </div>
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          position: 'fixed', inset: 0, top: '72px',
          background: 'rgba(10,10,10,0.98)',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center', gap: '40px',
          zIndex: 99,
        }}>
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} className="nav-link"
               style={{ fontSize: '13px', letterSpacing: '0.22em' }}
               onClick={() => setMenuOpen(false)}>{l}</a>
          ))}
          <a href="#contact" className="btn-amber" onClick={() => setMenuOpen(false)}>
            Schedule Consultation
          </a>
        </div>
      )}
    </header>
  )
}

/* ─────────────────────────────────────────────
   Hero
   ───────────────────────────────────────────── */
function Hero() {
  return (
    <section style={{
      position: 'relative',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      overflow: 'hidden',
      background: 'var(--c-black)',
    }}>
      {/* Architectural grid lines */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)
        `,
        backgroundSize: '80px 80px',
      }} />

      {/* Giant VA bg monogram */}
      <div className="va-bg" style={{
        position: 'absolute',
        right: '-5%', top: '50%',
        transform: 'translateY(-50%)',
        pointerEvents: 'none',
      }}>
        <VAMonogram size={600} color="rgba(200,121,10,0.5)" />
      </div>

      {/* Amber side accent */}
      <div style={{
        position: 'absolute', left: 0, top: '20%', bottom: '20%',
        width: '2px',
        background: 'linear-gradient(to bottom, transparent, var(--c-amber), transparent)',
        opacity: 0.4,
      }} />

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 2, padding: '120px 80px 80px', maxWidth: '900px' }}>

        {/* Eyebrow taglines */}
        <div className="hero-word-1 tagline-pill" style={{ marginBottom: '40px' }}>
          <span className="dot" />
          Vision Aligned
          <span className="dot" />
          Value Assured
          <span className="dot" />
        </div>

        {/* Main headline */}
        <h1 style={{ margin: '0 0 32px' }}>
          <div className="hero-word-2 display-heading" style={{ fontSize: 'clamp(52px, 7vw, 96px)', color: 'var(--c-white)' }}>
            Strategic
          </div>
          <div className="hero-word-3 display-heading" style={{
            fontSize: 'clamp(52px, 7vw, 96px)',
            color: 'var(--c-amber)',
            fontStyle: 'italic',
          }}>
            Construction
          </div>
          <div className="hero-word-4 display-heading" style={{ fontSize: 'clamp(52px, 7vw, 96px)', color: 'var(--c-white)' }}>
            Leadership.
          </div>
        </h1>

        {/* Animated divider line */}
        <div className="hero-line" style={{
          height: '1px', width: '80px',
          background: 'var(--c-amber)',
          marginBottom: '32px',
        }} />

        {/* Subheadline */}
        <p className="hero-word-4" style={{
          fontFamily: 'var(--font-body)',
          fontWeight: 300,
          fontSize: 'clamp(15px, 1.6vw, 18px)',
          lineHeight: 1.8,
          color: 'var(--c-silk)',
          maxWidth: '560px',
          marginBottom: '48px',
        }}>
          Construction management, owner's representation, development advisory,
          and operational strategy for projects that cannot afford failure.
        </p>

        {/* CTAs */}
        <div className="hero-word-5" style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          <a href="#contact" className="btn-amber">
            Schedule Consultation
            <span style={{ fontSize: '14px' }}>→</span>
          </a>
          <a href="#services" className="btn-ghost">
            View Services
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="scroll-dot" style={{
        position: 'absolute',
        bottom: '40px', left: '80px',
        display: 'flex', alignItems: 'center', gap: '12px',
      }}>
        <div style={{ width: '1px', height: '48px', background: 'linear-gradient(to bottom, transparent, var(--c-mid))' }} />
        <span style={{
          fontFamily: 'var(--font-body)', fontSize: '9px',
          letterSpacing: '0.25em', textTransform: 'uppercase',
          color: 'var(--c-mid)', transform: 'rotate(90deg) translateX(8px)',
          whiteSpace: 'nowrap',
        }}>Scroll</span>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   Tagline Ribbon
   ───────────────────────────────────────────── */
function TaglineRibbon() {
  return (
    <div style={{
      background: 'var(--c-charcoal)',
      borderTop: '1px solid rgba(255,255,255,0.06)',
      borderBottom: '1px solid rgba(255,255,255,0.06)',
      padding: '20px 0',
      overflow: 'hidden',
    }}>
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        gap: '48px', flexWrap: 'wrap', padding: '0 48px',
      }}>
        {[
          'Vision Aligned.',
          'Value Assured.',
          'Execution Without Blind Spots.',
          'Where Vision Meets Accountability.',
        ].map((t, i) => (
          <div key={t} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {i > 0 && <VAMonogram size={16} color="var(--c-amber)" />}
            <span style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 400,
              fontStyle: i % 2 === 1 ? 'italic' : 'normal',
              fontSize: '13px',
              letterSpacing: '0.12em',
              color: i < 2 ? 'var(--c-bone)' : 'var(--c-mid)',
            }}>{t}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────────
   About
   ───────────────────────────────────────────── */
function About() {
  const r1 = useReveal(), r2 = useReveal()
  return (
    <section id="about" style={{ background: 'var(--c-ink)', padding: '140px 80px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '100px', alignItems: 'center' }}>

        {/* Left: VA large + taglines */}
        <div ref={r1} className="reveal">
          <div style={{ position: 'relative', display: 'inline-block', marginBottom: '48px' }}>
            <VAMonogram size={160} color="var(--c-amber)" />
            <div style={{
              position: 'absolute', bottom: '-12px', right: '-12px',
              width: '120px', height: '120px',
              border: '1px solid rgba(200,121,10,0.2)',
              zIndex: -1,
            }} />
          </div>

          <div style={{ marginBottom: '16px' }} className="section-label">About Provara</div>

          <h2 className="display-heading" style={{ fontSize: 'clamp(36px, 4vw, 56px)', color: 'var(--c-white)', marginBottom: '24px' }}>
            Built on precision.<br />
            <em style={{ color: 'var(--c-amber)' }}>Delivered with authority.</em>
          </h2>

          <blockquote style={{
            margin: '40px 0 0',
            padding: '24px 0 24px 24px',
            borderLeft: '2px solid var(--c-amber)',
          }}>
            <p style={{
              fontFamily: 'var(--font-display)',
              fontStyle: 'italic',
              fontWeight: 400,
              fontSize: '20px',
              lineHeight: 1.7,
              color: 'var(--c-bone)',
              margin: 0,
            }}>
              "Projects fail in the gaps between responsibility and accountability.
              We close those gaps."
            </p>
          </blockquote>
        </div>

        {/* Right: copy */}
        <div ref={r2} className="reveal reveal-delay-2">
          <p style={{
            fontFamily: 'var(--font-body)', fontWeight: 300,
            fontSize: '16px', lineHeight: 2, color: 'var(--c-silk)',
            marginBottom: '32px',
          }}>
            Provara was founded to fill the gap between owners who need results and
            construction teams that need direction. We bring owner-side leadership,
            systems thinking, and field-level accountability to every engagement.
          </p>
          <p style={{
            fontFamily: 'var(--font-body)', fontWeight: 300,
            fontSize: '16px', lineHeight: 2, color: 'var(--c-silk)',
            marginBottom: '48px',
          }}>
            Every project we touch benefits from a disciplined framework —
            rigorous documentation, proactive risk management, and an unwavering
            commitment to the owner's interests from pre-development through closeout.
          </p>

          {/* Credentials */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {[
              { abbr: 'PMP', full: 'Project Management Professional' },
              { abbr: 'CCM', full: 'Certified Construction Manager' },
              { abbr: 'OAC', full: "Owner's Representative · Multi-State" },
              { abbr: 'CPX', full: 'Capital Project & Facilities Specialist' },
            ].map(c => (
              <div key={c.abbr} style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                <div style={{
                  width: '48px', height: '32px',
                  border: '1px solid rgba(200,121,10,0.4)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'var(--font-body)', fontWeight: 500,
                  fontSize: '10px', letterSpacing: '0.12em',
                  color: 'var(--c-amber)', flexShrink: 0,
                }}>
                  {c.abbr}
                </div>
                <span style={{
                  fontFamily: 'var(--font-body)', fontWeight: 300,
                  fontSize: '13px', letterSpacing: '0.06em',
                  color: 'var(--c-mid)',
                }}>
                  {c.full}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   Services
   ───────────────────────────────────────────── */
const SERVICES = [
  {
    num: '01',
    title: "Owner's Representation",
    copy: "Independent advocacy for owners throughout design, procurement, and construction. Your interests, protected at every decision point.",
  },
  {
    num: '02',
    title: 'Construction Management',
    copy: "Hands-on program oversight, contractor coordination, schedule control, and quality assurance from groundbreaking through closeout.",
  },
  {
    num: '03',
    title: 'Capital Project Advisory',
    copy: "Strategic guidance on project delivery methods, budget structuring, procurement strategy, and risk allocation for major capital investments.",
  },
  {
    num: '04',
    title: 'Facilities & Asset Strategy',
    copy: "Long-range planning, operational readiness, and asset management frameworks that protect the value of built environments over time.",
  },
  {
    num: '05',
    title: 'Development Consulting',
    copy: "Pre-development advisory covering feasibility, entitlement strategy, design management, and delivery planning for ground-up development.",
  },
  {
    num: '06',
    title: 'Due Diligence & Risk Oversight',
    copy: "Independent technical review, project audits, and risk assessments for investors, lenders, and acquirers evaluating construction exposure.",
  },
  {
    num: '07',
    title: 'Contractor Coordination',
    copy: "Structured coordination frameworks, RFI and submittal management, and interface management between multiple trade contractors.",
  },
  {
    num: '08',
    title: 'Program Management',
    copy: "Enterprise-level oversight of multi-site, multi-phase construction programs with standardized reporting, governance, and controls.",
  },
]

function Services() {
  const ref = useReveal()
  return (
    <section id="services" style={{ background: 'var(--c-black)', padding: '140px 80px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        <div ref={ref} className="reveal" style={{ marginBottom: '80px' }}>
          <div className="section-label" style={{ marginBottom: '20px' }}>What We Do</div>
          <h2 className="display-heading" style={{ fontSize: 'clamp(36px, 4.5vw, 64px)', color: 'var(--c-white)', maxWidth: '560px' }}>
            Services built for<br />
            <em style={{ color: 'var(--c-amber)' }}>owners who demand more.</em>
          </h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '1px',
          border: '1px solid rgba(255,255,255,0.06)',
        }}>
          {SERVICES.map((s, i) => {
            const r = useReveal()
            return (
              <div key={s.num} ref={r} className={`reveal reveal-delay-${Math.min(i % 4 + 1, 5)} service-card`}>
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 300, fontStyle: 'italic',
                  fontSize: '13px', color: 'var(--c-amber)',
                  marginBottom: '20px', letterSpacing: '0.05em',
                }}>
                  {s.num}
                </div>
                <h3 style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 500, fontSize: '22px',
                  color: 'var(--c-white)', lineHeight: 1.25,
                  marginBottom: '16px', letterSpacing: '0.01em',
                }}>
                  {s.title}
                </h3>
                <p style={{
                  fontFamily: 'var(--font-body)', fontWeight: 300,
                  fontSize: '14px', lineHeight: 1.85,
                  color: 'var(--c-mid)', margin: 0,
                }}>
                  {s.copy}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   Approach (replaces fake metrics)
   ───────────────────────────────────────────── */
function Approach() {
  const ref = useReveal()
  const steps = [
    {
      n: '01',
      title: 'Align Before You Build',
      body: "Every engagement begins with a deep diagnostic — scope, risk, team capability, and owner objectives. Misalignment at the start compounds exponentially through construction.",
    },
    {
      n: '02',
      title: 'Build Defensible Systems',
      body: "We install the reporting structures, documentation standards, and decision protocols that give owners real-time visibility and legal defensibility throughout the project.",
    },
    {
      n: '03',
      title: 'Close the Gaps',
      body: "Most projects fail in the white space between contracts. We identify those gaps early and assign ownership before they become disputes.",
    },
    {
      n: '04',
      title: 'Deliver With Accountability',
      body: "We measure success against your objectives — not industry averages. On-budget, on-schedule, and operationally ready is the standard we hold ourselves to.",
    },
  ]
  return (
    <section id="approach" style={{ background: 'var(--c-charcoal)', padding: '140px 80px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div ref={ref} className="reveal" style={{ marginBottom: '80px' }}>
          <div className="section-label" style={{ marginBottom: '20px' }}>Our Approach</div>
          <h2 className="display-heading" style={{ fontSize: 'clamp(36px, 4.5vw, 64px)', color: 'var(--c-white)' }}>
            Execution without<br />
            <em style={{ color: 'var(--c-amber)' }}>blind spots.</em>
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '2px' }}>
          {steps.map((s, i) => {
            const r = useReveal()
            return (
              <div key={s.n} ref={r} className={`reveal reveal-delay-${i + 1}`}
                style={{
                  padding: '48px 40px',
                  borderTop: '2px solid transparent',
                  background: 'rgba(255,255,255,0.02)',
                  transition: 'border-color 0.4s',
                }}
                onMouseEnter={e => e.currentTarget.style.borderTopColor = 'var(--c-amber)'}
                onMouseLeave={e => e.currentTarget.style.borderTopColor = 'transparent'}
              >
                <div style={{
                  fontFamily: 'var(--font-display)', fontStyle: 'italic',
                  fontSize: '48px', fontWeight: 300,
                  color: 'rgba(200,121,10,0.2)', lineHeight: 1,
                  marginBottom: '24px',
                }}>
                  {s.n}
                </div>
                <h3 style={{
                  fontFamily: 'var(--font-display)', fontWeight: 500,
                  fontSize: '22px', color: 'var(--c-white)',
                  marginBottom: '16px', lineHeight: 1.3,
                }}>
                  {s.title}
                </h3>
                <p style={{
                  fontFamily: 'var(--font-body)', fontWeight: 300,
                  fontSize: '14px', lineHeight: 1.9,
                  color: 'var(--c-mid)', margin: 0,
                }}>
                  {s.body}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   Sectors
   ───────────────────────────────────────────── */
function Sectors() {
  const ref = useReveal()
  const sectors = [
    'Commercial Construction',
    'Self Storage Development',
    'Capital Projects',
    'Healthcare Facilities',
    'Institutional & Education',
    'Mixed-Use Development',
    'Industrial & Logistics',
    "Owner's Representation",
  ]
  return (
    <section style={{ background: 'var(--c-black)', padding: '120px 80px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div ref={ref} className="reveal" style={{ marginBottom: '64px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '32px' }}>
          <div>
            <div className="section-label" style={{ marginBottom: '20px' }}>Sectors</div>
            <h2 className="display-heading" style={{ fontSize: 'clamp(32px, 4vw, 52px)', color: 'var(--c-white)', margin: 0 }}>
              Who we serve.
            </h2>
          </div>
          <p style={{
            fontFamily: 'var(--font-body)', fontWeight: 300,
            fontSize: '14px', lineHeight: 1.9,
            color: 'var(--c-mid)', maxWidth: '380px', margin: 0,
          }}>
            Provara works with owners, developers, general contractors,
            subcontractors, and institutional investors across a range of
            complex project types.
          </p>
        </div>

        <div style={{
          display: 'flex', flexWrap: 'wrap', gap: '2px',
        }}>
          {sectors.map((s, i) => {
            const r = useReveal()
            return (
              <div key={s} ref={r} className={`reveal reveal-delay-${(i % 5) + 1}`}
                style={{
                  padding: '18px 32px',
                  border: '1px solid rgba(255,255,255,0.07)',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 400, fontSize: '16px',
                  color: 'var(--c-silk)',
                  letterSpacing: '0.04em',
                  transition: 'color 0.3s, border-color 0.3s, background 0.3s',
                  cursor: 'default',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.color = 'var(--c-white)'
                  e.currentTarget.style.borderColor = 'rgba(200,121,10,0.4)'
                  e.currentTarget.style.background = 'rgba(200,121,10,0.05)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.color = 'var(--c-silk)'
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'
                  e.currentTarget.style.background = 'transparent'
                }}
              >
                {s}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   Leadership
   ───────────────────────────────────────────── */
function Leadership() {
  const r1 = useReveal(), r2 = useReveal()
  return (
    <section id="leadership" style={{ background: 'var(--c-ink)', padding: '140px 80px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '100px', alignItems: 'start' }}>

        {/* Portrait placeholder — architectural, no cheesy stock */}
        <div ref={r1} className="reveal">
          <div style={{
            position: 'relative',
            aspectRatio: '3/4',
            maxWidth: '440px',
            background: 'var(--c-charcoal)',
            border: '1px solid rgba(255,255,255,0.06)',
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            overflow: 'hidden',
          }}>
            {/* Geometric stand-in */}
            <div style={{ opacity: 0.15 }}>
              <VAMonogram size={160} color="var(--c-amber)" />
            </div>
            <p style={{
              position: 'absolute', bottom: '24px',
              fontFamily: 'var(--font-body)', fontWeight: 300,
              fontSize: '10px', letterSpacing: '0.22em', textTransform: 'uppercase',
              color: 'var(--c-mid)',
            }}>
              Professional portrait · Coming soon
            </p>
            {/* Corner accent */}
            <div style={{
              position: 'absolute', top: 0, right: 0,
              width: '80px', height: '80px',
              borderTop: '2px solid var(--c-amber)',
              borderRight: '2px solid var(--c-amber)',
              opacity: 0.4,
            }} />
            <div style={{
              position: 'absolute', bottom: 0, left: 0,
              width: '80px', height: '80px',
              borderBottom: '2px solid var(--c-amber)',
              borderLeft: '2px solid var(--c-amber)',
              opacity: 0.4,
            }} />
          </div>
        </div>

        {/* Bio */}
        <div ref={r2} className="reveal reveal-delay-2">
          <div className="section-label" style={{ marginBottom: '20px' }}>Leadership</div>
          <h2 className="display-heading" style={{ fontSize: 'clamp(32px, 3.5vw, 48px)', color: 'var(--c-white)', marginBottom: '8px' }}>
            The Founder
          </h2>
          <div style={{
            fontFamily: 'var(--font-display)', fontStyle: 'italic',
            fontSize: '16px', color: 'var(--c-amber)',
            letterSpacing: '0.06em', marginBottom: '40px',
          }}>
            Principal · Owner's Representative
          </div>

          <p style={{
            fontFamily: 'var(--font-body)', fontWeight: 300,
            fontSize: '15px', lineHeight: 2, color: 'var(--c-silk)', marginBottom: '28px',
          }}>
            Provara's founder brings deep owner-side construction leadership across
            commercial, healthcare, institutional, and development sectors.
            With credentials as a PMP and CCM, and a career built leading
            capital projects across multiple states, the firm was created to give
            owners the strategic and operational firepower typically reserved for
            large program managers — without the overhead.
          </p>

          <p style={{
            fontFamily: 'var(--font-body)', fontWeight: 300,
            fontSize: '15px', lineHeight: 2, color: 'var(--c-silk)', marginBottom: '48px',
          }}>
            The approach is direct, documentation-driven, and relentlessly focused
            on delivering the owner's objectives — not managing relationships
            between contractors.
          </p>

          {/* Timeline milestones */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
            {[
              { year: 'Foundation', detail: 'Owner-side project management · Capital programs' },
              { year: 'Credentials', detail: 'PMP · CCM · Construction Management' },
              { year: 'Sectors', detail: 'Commercial · Healthcare · Self Storage · Facilities' },
              { year: 'Reach', detail: 'Multi-state project leadership' },
            ].map((m, i) => (
              <div key={m.year} style={{
                display: 'flex', gap: '24px', alignItems: 'flex-start',
                padding: '16px 0',
                borderTop: i === 0 ? '1px solid rgba(255,255,255,0.08)' : 'none',
                borderBottom: '1px solid rgba(255,255,255,0.08)',
              }}>
                <div style={{
                  fontFamily: 'var(--font-body)', fontWeight: 500,
                  fontSize: '10px', letterSpacing: '0.18em', textTransform: 'uppercase',
                  color: 'var(--c-amber)', minWidth: '90px', paddingTop: '2px',
                }}>
                  {m.year}
                </div>
                <div style={{
                  fontFamily: 'var(--font-body)', fontWeight: 300,
                  fontSize: '13px', color: 'var(--c-mid)', letterSpacing: '0.04em',
                }}>
                  {m.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   Insights / Thought Leadership
   ───────────────────────────────────────────── */
const INSIGHTS = [
  {
    tag: 'Owner Advisory',
    title: 'Why Most Owners Lose Before Construction Starts',
    excerpt: 'The decisions made in pre-development determine 80% of project outcomes. Most owners don\'t discover this until change orders arrive.',
  },
  {
    tag: 'Risk Management',
    title: 'The Gap Between Contract and Execution',
    excerpt: 'A well-written contract doesn\'t guarantee a well-managed project. Understanding where accountability actually lives is the work.',
  },
  {
    tag: 'Project Execution',
    title: 'What Earned Value Management Actually Tells You',
    excerpt: 'EVM isn\'t just a reporting tool — it\'s an early warning system. Used correctly, it surfaces schedule and cost threats weeks before they become crises.',
  },
]

function Insights() {
  const ref = useReveal()
  return (
    <section style={{ background: 'var(--c-black)', padding: '140px 80px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div ref={ref} className="reveal" style={{ marginBottom: '80px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '32px' }}>
          <div>
            <div className="section-label" style={{ marginBottom: '20px' }}>Insights</div>
            <h2 className="display-heading" style={{ fontSize: 'clamp(32px, 4vw, 52px)', color: 'var(--c-white)', margin: 0 }}>
              Thinking out loud.
            </h2>
          </div>
          <a href="#contact" className="btn-ghost" style={{ fontSize: '10px' }}>
            All Insights
          </a>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2px' }}>
          {INSIGHTS.map((ins, i) => {
            const r = useReveal()
            return (
              <div key={ins.title} ref={r} className={`reveal reveal-delay-${i + 1}`}
                style={{
                  padding: '48px 40px',
                  border: '1px solid rgba(255,255,255,0.06)',
                  background: 'rgba(255,255,255,0.01)',
                  transition: 'background 0.4s, border-color 0.4s',
                  cursor: 'pointer',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'rgba(200,121,10,0.04)'
                  e.currentTarget.style.borderColor = 'rgba(200,121,10,0.25)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.01)'
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'
                }}
              >
                <div style={{
                  display: 'inline-block',
                  padding: '4px 10px',
                  border: '1px solid rgba(200,121,10,0.3)',
                  fontFamily: 'var(--font-body)', fontWeight: 400,
                  fontSize: '9px', letterSpacing: '0.2em', textTransform: 'uppercase',
                  color: 'var(--c-amber)', marginBottom: '24px',
                }}>
                  {ins.tag}
                </div>
                <h3 style={{
                  fontFamily: 'var(--font-display)', fontWeight: 500,
                  fontSize: '22px', color: 'var(--c-white)',
                  lineHeight: 1.35, marginBottom: '16px',
                }}>
                  {ins.title}
                </h3>
                <p style={{
                  fontFamily: 'var(--font-body)', fontWeight: 300,
                  fontSize: '14px', lineHeight: 1.85,
                  color: 'var(--c-mid)', margin: '0 0 32px',
                }}>
                  {ins.excerpt}
                </p>
                <div style={{
                  fontFamily: 'var(--font-body)', fontWeight: 400,
                  fontSize: '10px', letterSpacing: '0.18em', textTransform: 'uppercase',
                  color: 'var(--c-amber)',
                }}>
                  Read Article →
                </div>
              </div>
            )
          })}
        </div>

        {/* Disclaimer */}
        <p style={{
          fontFamily: 'var(--font-body)', fontWeight: 300,
          fontSize: '11px', color: 'var(--c-stone)',
          marginTop: '24px', letterSpacing: '0.04em',
          fontStyle: 'italic',
        }}>
          Insights are placeholder articles for content structure demonstration. Replace with published content before launch.
        </p>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   Contact
   ───────────────────────────────────────────── */
function Contact() {
  const r1 = useReveal(), r2 = useReveal()
  const [form, setForm] = useState({ name: '', company: '', service: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const sub = encodeURIComponent(`Provara Inquiry — ${form.name} · ${form.company}`)
    const body = encodeURIComponent(
      `Name: ${form.name}\nCompany: ${form.company}\nService Interest: ${form.service}\n\n${form.message}`
    )
    window.open(`mailto:info@provarausa.com?subject=${sub}&body=${body}`)
    setSent(true)
  }

  const field = {
    width: '100%',
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.1)',
    padding: '14px 16px',
    fontFamily: 'var(--font-body)',
    fontWeight: 300,
    fontSize: '14px',
    color: 'var(--c-white)',
    outline: 'none',
    transition: 'border-color 0.3s',
  }

  return (
    <section id="contact" style={{ background: 'var(--c-charcoal)', padding: '140px 80px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '100px', alignItems: 'start' }}>

        {/* Left */}
        <div ref={r1} className="reveal">
          <div className="section-label" style={{ marginBottom: '20px' }}>Contact</div>
          <h2 className="display-heading" style={{ fontSize: 'clamp(36px, 4.5vw, 64px)', color: 'var(--c-white)', marginBottom: '32px' }}>
            Bring control<br />
            back to the<br />
            <em style={{ color: 'var(--c-amber)' }}>project.</em>
          </h2>

          <p style={{
            fontFamily: 'var(--font-body)', fontWeight: 300,
            fontSize: '15px', lineHeight: 2, color: 'var(--c-mid)',
            marginBottom: '56px',
          }}>
            Tell us about your project. We respond within one business day
            with an honest assessment of where we can add value.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            <div>
              <div style={{
                fontFamily: 'var(--font-body)', fontWeight: 400,
                fontSize: '10px', letterSpacing: '0.22em', textTransform: 'uppercase',
                color: 'var(--c-amber)', marginBottom: '8px',
              }}>Email</div>
              <a href="mailto:info@provarausa.com" style={{
                fontFamily: 'var(--font-display)', fontWeight: 400,
                fontSize: '18px', color: 'var(--c-bone)', textDecoration: 'none',
                transition: 'color 0.3s',
              }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--c-amber)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--c-bone)'}
              >
                info@provarausa.com
              </a>
            </div>

            {/* Tagline repeat */}
            <div style={{
              padding: '24px',
              borderLeft: '2px solid var(--c-amber)',
              background: 'rgba(200,121,10,0.04)',
            }}>
              <div style={{
                fontFamily: 'var(--font-display)', fontStyle: 'italic',
                fontWeight: 400, fontSize: '18px',
                color: 'var(--c-bone)', lineHeight: 1.6,
              }}>
                Vision Aligned.<br />
                <span style={{ color: 'var(--c-amber)' }}>Value Assured.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <div ref={r2} className="reveal reveal-delay-2">
          {sent ? (
            <div style={{
              padding: '60px 40px', textAlign: 'center',
              border: '1px solid rgba(200,121,10,0.3)',
              background: 'rgba(200,121,10,0.04)',
            }}>
              <VAMonogram size={48} color="var(--c-amber)" />
              <h3 style={{
                fontFamily: 'var(--font-display)', fontWeight: 400,
                fontSize: '28px', color: 'var(--c-white)',
                margin: '24px 0 12px',
              }}>
                Email draft ready.
              </h3>
              <p style={{
                fontFamily: 'var(--font-body)', fontWeight: 300,
                fontSize: '14px', color: 'var(--c-mid)',
              }}>
                Your email client has opened. Send when ready — we'll respond within one business day.
              </p>
              <button
                onClick={() => setSent(false)}
                style={{ ...field, width: 'auto', marginTop: '24px', cursor: 'pointer', padding: '10px 24px' }}
              >
                Send another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{
                    fontFamily: 'var(--font-body)', fontWeight: 400,
                    fontSize: '10px', letterSpacing: '0.18em', textTransform: 'uppercase',
                    color: 'var(--c-mid)', display: 'block', marginBottom: '8px',
                  }}>Name</label>
                  <input
                    required type="text" placeholder="Jane Smith"
                    value={form.name} onChange={e => setForm({...form, name: e.target.value})}
                    style={field}
                    onFocus={e => e.target.style.borderColor = 'var(--c-amber)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                  />
                </div>
                <div>
                  <label style={{
                    fontFamily: 'var(--font-body)', fontWeight: 400,
                    fontSize: '10px', letterSpacing: '0.18em', textTransform: 'uppercase',
                    color: 'var(--c-mid)', display: 'block', marginBottom: '8px',
                  }}>Company</label>
                  <input
                    type="text" placeholder="Organization"
                    value={form.company} onChange={e => setForm({...form, company: e.target.value})}
                    style={field}
                    onFocus={e => e.target.style.borderColor = 'var(--c-amber)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                  />
                </div>
              </div>

              <div>
                <label style={{
                  fontFamily: 'var(--font-body)', fontWeight: 400,
                  fontSize: '10px', letterSpacing: '0.18em', textTransform: 'uppercase',
                  color: 'var(--c-mid)', display: 'block', marginBottom: '8px',
                }}>Service Interest</label>
                <select
                  value={form.service} onChange={e => setForm({...form, service: e.target.value})}
                  style={{ ...field, appearance: 'none' }}
                  onFocus={e => e.target.style.borderColor = 'var(--c-amber)'}
                  onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                >
                  <option value="">Select a service...</option>
                  <option>Owner's Representation</option>
                  <option>Construction Management</option>
                  <option>Capital Project Advisory</option>
                  <option>Facilities & Asset Strategy</option>
                  <option>Development Consulting</option>
                  <option>Due Diligence & Risk Oversight</option>
                  <option>Program Management</option>
                  <option>Other / Multiple</option>
                </select>
              </div>

              <div>
                <label style={{
                  fontFamily: 'var(--font-body)', fontWeight: 400,
                  fontSize: '10px', letterSpacing: '0.18em', textTransform: 'uppercase',
                  color: 'var(--c-mid)', display: 'block', marginBottom: '8px',
                }}>Project Description</label>
                <textarea
                  required rows={6}
                  placeholder="Tell us about your project, timeline, and where you need support..."
                  value={form.message} onChange={e => setForm({...form, message: e.target.value})}
                  style={{ ...field, resize: 'vertical', minHeight: '140px' }}
                  onFocus={e => e.target.style.borderColor = 'var(--c-amber)'}
                  onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                />
              </div>

              <button type="submit" className="btn-amber" style={{ width: '100%', justifyContent: 'center', fontSize: '11px' }}>
                Send Inquiry
                <span style={{ fontSize: '14px' }}>→</span>
              </button>

              <p style={{
                fontFamily: 'var(--font-body)', fontWeight: 300,
                fontSize: '11px', color: 'var(--c-stone)',
                textAlign: 'center', letterSpacing: '0.04em',
              }}>
                Opens your email client. We respond within one business day.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   Footer
   ───────────────────────────────────────────── */
function Footer() {
  return (
    <footer style={{
      background: 'var(--c-black)',
      borderTop: '1px solid rgba(255,255,255,0.06)',
      padding: '64px 80px 40px',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '48px', marginBottom: '64px' }}>

          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '16px' }}>
              <VAMonogram size={40} color="var(--c-amber)" />
              <span style={{
                fontFamily: 'var(--font-display)', fontWeight: 500,
                fontSize: '22px', letterSpacing: '0.12em', textTransform: 'uppercase',
                color: 'var(--c-white)',
              }}>Provara</span>
            </div>
            <p style={{
              fontFamily: 'var(--font-display)', fontStyle: 'italic',
              fontWeight: 300, fontSize: '15px',
              color: 'var(--c-mid)', maxWidth: '220px', lineHeight: 1.7,
            }}>
              Vision Aligned.<br />Value Assured.
            </p>
          </div>

          {/* Nav columns */}
          <div style={{ display: 'flex', gap: '80px', flexWrap: 'wrap' }}>
            <div>
              <div style={{
                fontFamily: 'var(--font-body)', fontWeight: 400,
                fontSize: '9px', letterSpacing: '0.25em', textTransform: 'uppercase',
                color: 'var(--c-amber)', marginBottom: '20px',
              }}>Company</div>
              {['About', 'Leadership', 'Approach', 'Insights'].map(l => (
                <a key={l} href={`#${l.toLowerCase()}`} style={{
                  display: 'block',
                  fontFamily: 'var(--font-body)', fontWeight: 300,
                  fontSize: '13px', color: 'var(--c-mid)',
                  textDecoration: 'none', marginBottom: '12px',
                  letterSpacing: '0.04em',
                  transition: 'color 0.3s',
                }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--c-white)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'var(--c-mid)'}
                >
                  {l}
                </a>
              ))}
            </div>

            <div>
              <div style={{
                fontFamily: 'var(--font-body)', fontWeight: 400,
                fontSize: '9px', letterSpacing: '0.25em', textTransform: 'uppercase',
                color: 'var(--c-amber)', marginBottom: '20px',
              }}>Services</div>
              {["Owner's Representation", 'Construction Management', 'Capital Advisory', 'Program Management'].map(l => (
                <a key={l} href="#services" style={{
                  display: 'block',
                  fontFamily: 'var(--font-body)', fontWeight: 300,
                  fontSize: '13px', color: 'var(--c-mid)',
                  textDecoration: 'none', marginBottom: '12px',
                  letterSpacing: '0.04em',
                  transition: 'color 0.3s',
                }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--c-white)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'var(--c-mid)'}
                >
                  {l}
                </a>
              ))}
            </div>

            <div>
              <div style={{
                fontFamily: 'var(--font-body)', fontWeight: 400,
                fontSize: '9px', letterSpacing: '0.25em', textTransform: 'uppercase',
                color: 'var(--c-amber)', marginBottom: '20px',
              }}>Connect</div>
              <a href="mailto:info@provarausa.com" style={{
                display: 'block',
                fontFamily: 'var(--font-body)', fontWeight: 300,
                fontSize: '13px', color: 'var(--c-mid)',
                textDecoration: 'none', marginBottom: '12px',
                letterSpacing: '0.04em',
                transition: 'color 0.3s',
              }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--c-amber)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--c-mid)'}
              >
                info@provarausa.com
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                fontFamily: 'var(--font-body)', fontWeight: 300,
                fontSize: '13px', color: 'var(--c-mid)',
                textDecoration: 'none', letterSpacing: '0.04em',
                transition: 'color 0.3s',
              }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--c-amber)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--c-mid)'}
              >
                LinkedIn →
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.06)',
          paddingTop: '24px',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: '16px',
        }}>
          <p style={{
            fontFamily: 'var(--font-body)', fontWeight: 300,
            fontSize: '11px', letterSpacing: '0.08em',
            color: 'var(--c-stone)', margin: 0,
          }}>
            © {new Date().getFullYear()} Provara. All rights reserved.
          </p>
          <div className="tagline-pill">
            <span className="dot" />
            Vision Aligned
            <span className="dot" />
            Value Assured
            <span className="dot" />
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ─────────────────────────────────────────────
   Root App
   ───────────────────────────────────────────── */
export default function App() {
  return (
    <div className="grain">
      <Navbar />
      <Hero />
      <TaglineRibbon />
      <About />
      <Services />
      <Approach />
      <Sectors />
      <Leadership />
      <Insights />
      <Contact />
      <Footer />

      {/* Responsive overrides */}
      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile   { display: flex !important; }
          section { padding: 80px 24px !important; }
          header  { padding: 0 24px !important; }
          footer  { padding: 64px 24px 40px !important; }
          div[style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
          div[style*="grid-template-columns: 1fr 1fr"] > *:first-child {
            display: none;
          }
        }
        @media (min-width: 769px) {
          .show-mobile { display: none !important; }
        }
        select option { background: #1e1e1e; color: #e8e4df; }
        * { box-sizing: border-box; }
      `}</style>
    </div>
  )
}
