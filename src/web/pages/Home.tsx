import { useEffect, useRef, useState } from 'react'
import ParticleField from '../components/ParticleField'
import CarViewer from '../components/CarViewer'

const SPECS = [
  { label: 'ENGINE', value: '2.0L Turbo', sub: '4-cylinder' },
  { label: 'POWER', value: '204 HP', sub: '300 Nm torque' },
  { label: '0 – 100', value: '7.2s', sub: 'km/h' },
  { label: 'TOP SPEED', value: '240', sub: 'km/h' },
  { label: 'TRANSMISSION', value: '9G-TRONIC', sub: 'Automatic' },
  { label: 'DRIVE', value: 'RWD', sub: 'Rear wheel' },
]

const COLORS = [
  { name: 'Obsidian Black', hex: '#1a1a1a' },
  { name: 'Polar White', hex: '#f0f0ef' },
  { name: 'Selenite Grey', hex: '#6e717a' },
  { name: 'Mojave Silver', hex: '#b4b8ba' },
  { name: 'Cavansite Blue', hex: '#2e4a6e' },
  { name: 'Patagonia Red', hex: '#7a1a1a' },
]

const FEATURES = [
  {
    title: 'MBUX Infotainment',
    desc: 'Dual 11.9" touchscreen displays with voice control and AI-powered personalization.',
    icon: '◈',
  },
  {
    title: 'Burmester® Sound',
    desc: '13-speaker premium audio system delivering concert-hall acoustics.',
    icon: '◎',
  },
  {
    title: 'Air Body Control',
    desc: 'Adaptive air suspension that reads the road ahead for unmatched ride comfort.',
    icon: '◇',
  },
  {
    title: 'Driver Assistance+',
    desc: 'Active lane change assist, automatic emergency braking, and adaptive cruise control.',
    icon: '◉',
  },
]

function useInView(elRef: React.RefObject<Element | null>) {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    if (!elRef.current) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.15 }
    )
    obs.observe(elRef.current)
    return () => obs.disconnect()
  }, [])
  return visible
}

function AnimSection({ children, className = '', delay = 0 }: { children: React.ReactNode, className?: string, delay?: number }) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const visible = useInView(sectionRef)
  return (
    <div
      ref={sectionRef}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(30px)',
        transition: `opacity 0.9s ease ${delay}ms, transform 0.9s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  )
}

export default function Home() {
  const [activeColor, setActiveColor] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div style={{ background: '#050505', minHeight: '100vh', color: '#e8e8e8' }}>

      {/* NAV */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6"
        style={{ background: 'linear-gradient(to bottom, rgba(5,5,5,0.95), transparent)' }}
      >
        <div className="flex items-center gap-3">
          {/* Star logo SVG */}
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <circle cx="14" cy="14" r="13" stroke="#c9a96e" strokeWidth="1"/>
            <path d="M14 3 L14 25 M3 14 L25 14 M5.5 5.5 L22.5 22.5 M22.5 5.5 L5.5 22.5" stroke="#c9a96e" strokeWidth="1" opacity="0.4"/>
            <path d="M14 4 L16.5 11.5 L24.5 11.5 L18 16.5 L20.5 24 L14 19.5 L7.5 24 L10 16.5 L3.5 11.5 L11.5 11.5 Z" fill="#c9a96e" opacity="0.9"/>
          </svg>
          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.35em', color: '#e8e8e8' }}>
            MERCEDES
          </span>
        </div>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {['MODEL', 'SPECS', 'FEATURES', 'COLORS'].map(item => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="nav-link"
              style={{ fontFamily: 'Inter, sans-serif', fontSize: '10px', letterSpacing: '0.2em', color: '#999', textDecoration: 'none' }}
            >
              {item}
            </a>
          ))}
        </div>

        <a
          href="#colors"
          className="hidden md:block"
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '10px',
            letterSpacing: '0.2em',
            color: '#050505',
            background: '#c9a96e',
            padding: '8px 20px',
            textDecoration: 'none',
            transition: 'all 0.3s ease',
          }}
          onMouseEnter={e => (e.currentTarget.style.background = '#f0d898')}
          onMouseLeave={e => (e.currentTarget.style.background = '#c9a96e')}
        >
          CONFIGURE
        </a>

        {/* Mobile menu button */}
        <button
          className="md:hidden flex flex-col gap-1.5"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: 'none', border: 'none', cursor: 'pointer' }}
        >
          <span style={{ width: 24, height: 1, background: '#e8e8e8', display: 'block', transition: 'all 0.3s', transform: menuOpen ? 'rotate(45deg) translate(3px, 3px)' : 'none' }}/>
          <span style={{ width: 24, height: 1, background: '#e8e8e8', display: 'block', opacity: menuOpen ? 0 : 1, transition: 'all 0.3s' }}/>
          <span style={{ width: 24, height: 1, background: '#e8e8e8', display: 'block', transition: 'all 0.3s', transform: menuOpen ? 'rotate(-45deg) translate(3px, -3px)' : 'none' }}/>
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8"
          style={{ background: 'rgba(5,5,5,0.97)' }}
        >
          {['MODEL', 'SPECS', 'FEATURES', 'COLORS'].map(item => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '32px', letterSpacing: '0.2em', color: '#e8e8e8', textDecoration: 'none' }}
            >
              {item}
            </a>
          ))}
        </div>
      )}

      {/* HERO */}
      <section
        id="model"
        className="relative min-h-screen flex flex-col justify-center overflow-hidden"
        style={{ paddingTop: '80px' }}
      >
        <ParticleField />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-8">
          {/* Top label */}
          <div
            className="mb-8 animate-fade-in"
            style={{ opacity: 0, animationDelay: '0.2s', animationFillMode: 'forwards' }}
          >
            <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '10px', letterSpacing: '0.4em', color: '#c9a96e' }}>
              2024 · THE NEW
            </span>
          </div>

          {/* Title */}
          <div
            className="animate-fade-up"
            style={{ opacity: 0, animationDelay: '0.4s', animationFillMode: 'forwards' }}
          >
            <h1
              className="font-display"
              style={{
                fontSize: 'clamp(56px, 10vw, 140px)',
                lineHeight: '0.9',
                fontWeight: 300,
                letterSpacing: '-0.02em',
                color: '#fff',
              }}
            >
              E 200
            </h1>
            <p
              className="mt-2"
              style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: 'clamp(18px, 2.5vw, 28px)',
                fontWeight: 300,
                fontStyle: 'italic',
                color: '#c9a96e',
                letterSpacing: '0.05em',
              }}
            >
              The Art of Driving
            </p>
          </div>

          {/* Car Viewer */}
          <div
            className="mt-8 md:mt-4 animate-fade-in"
            style={{ opacity: 0, animationDelay: '0.6s', animationFillMode: 'forwards' }}
          >
            <CarViewer />
          </div>

          {/* Bottom stats row */}
          <div
            className="grid grid-cols-3 gap-4 mt-8 md:mt-6 animate-fade-up"
            style={{ opacity: 0, animationDelay: '0.8s', animationFillMode: 'forwards' }}
          >
            {[
              { value: '204', unit: 'HP' },
              { value: '7.2', unit: 'SEC' },
              { value: '240', unit: 'KM/H' },
            ].map(stat => (
              <div key={stat.unit} className="text-center" style={{ borderTop: '1px solid rgba(201,169,110,0.2)', paddingTop: '16px' }}>
                <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 300, color: '#fff', lineHeight: 1 }}>
                  {stat.value}
                </div>
                <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '9px', letterSpacing: '0.3em', color: '#666', marginTop: '4px' }}>
                  {stat.unit}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in"
          style={{ opacity: 0, animationDelay: '1.5s', animationFillMode: 'forwards' }}
        >
          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '9px', letterSpacing: '0.3em', color: '#444' }}>SCROLL</span>
          <div
            style={{ width: '1px', height: '40px', background: 'linear-gradient(to bottom, #c9a96e, transparent)', animation: 'fadeIn 2s ease infinite alternate' }}
          />
        </div>
      </section>

      {/* DIVIDER */}
      <div className="divider" />

      {/* SPECS */}
      <section id="specs" style={{ padding: '100px 0', maxWidth: '1200px', margin: '0 auto', paddingLeft: '32px', paddingRight: '32px' }}>
        <AnimSection>
          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '10px', letterSpacing: '0.4em', color: '#c9a96e' }}>
            PERFORMANCE
          </span>
          <h2
            className="font-display mt-3"
            style={{ fontSize: 'clamp(32px, 5vw, 64px)', fontWeight: 300, color: '#fff', lineHeight: 1.1 }}
          >
            Engineered<br />
            <span style={{ fontStyle: 'italic', color: '#c9a96e' }}>to perfection</span>
          </h2>
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', color: '#666', marginTop: '16px', maxWidth: '440px', lineHeight: '1.8' }}>
            The E 200 delivers a seamless blend of performance and efficiency with its turbocharged inline-four engine.
          </p>
        </AnimSection>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-px mt-16" style={{ border: '1px solid rgba(255,255,255,0.05)' }}>
          {SPECS.map((spec, i) => (
            <AnimSection key={spec.label} delay={i * 80}>
              <div className="spec-card p-6 md:p-8" style={{ background: '#080808' }}>
                <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '9px', letterSpacing: '0.35em', color: '#555', marginBottom: '12px' }}>
                  {spec.label}
                </div>
                <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(28px, 3.5vw, 42px)', fontWeight: 300, color: '#fff', lineHeight: 1 }}>
                  {spec.value}
                </div>
                <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', color: '#c9a96e', marginTop: '6px', letterSpacing: '0.05em' }}>
                  {spec.sub}
                </div>
              </div>
            </AnimSection>
          ))}
        </div>
      </section>

      {/* DIVIDER */}
      <div className="divider" />

      {/* FEATURES */}
      <section id="features" style={{ padding: '100px 0', maxWidth: '1200px', margin: '0 auto', paddingLeft: '32px', paddingRight: '32px' }}>
        <AnimSection>
          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '10px', letterSpacing: '0.4em', color: '#c9a96e' }}>
            INNOVATION
          </span>
          <h2
            className="font-display mt-3"
            style={{ fontSize: 'clamp(32px, 5vw, 64px)', fontWeight: 300, color: '#fff', lineHeight: 1.1 }}
          >
            Intelligence<br />
            <span style={{ fontStyle: 'italic', color: '#c9a96e' }}>built in</span>
          </h2>
        </AnimSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-16">
          {FEATURES.map((feature, i) => (
            <AnimSection key={feature.title} delay={i * 100}>
              <div
                className="spec-card p-8 rounded-sm"
                style={{ background: '#080808' }}
              >
                <div style={{ fontFamily: 'monospace', fontSize: '20px', color: '#c9a96e', marginBottom: '16px' }}>
                  {feature.icon}
                </div>
                <h3 style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.25em', color: '#e8e8e8', marginBottom: '10px' }}>
                  {feature.title}
                </h3>
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', color: '#666', lineHeight: '1.8' }}>
                  {feature.desc}
                </p>
              </div>
            </AnimSection>
          ))}
        </div>

        {/* Interior image strip */}
        <AnimSection delay={200}>
          <div
            className="mt-16 overflow-hidden rounded-sm"
            style={{ border: '1px solid rgba(255,255,255,0.06)' }}
          >
            <img
              src="/car-studio.jpg"
              alt="Mercedes E200 studio"
              style={{ width: '100%', height: '300px', objectFit: 'cover', objectPosition: 'center 30%', filter: 'brightness(0.8)' }}
            />
            <div
              className="p-6 flex flex-wrap items-center justify-between gap-4"
              style={{ background: '#080808' }}
            >
              <div>
                <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '22px', fontWeight: 300, color: '#fff' }}>
                  The New E-Class
                </div>
                <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', color: '#666', marginTop: '4px', letterSpacing: '0.1em' }}>
                  Where luxury meets technology
                </div>
              </div>
              <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '10px', letterSpacing: '0.2em', color: '#c9a96e' }}>
                E 200 · 2024
              </div>
            </div>
          </div>
        </AnimSection>
      </section>

      {/* DIVIDER */}
      <div className="divider" />

      {/* COLORS */}
      <section id="colors" style={{ padding: '100px 0', maxWidth: '1200px', margin: '0 auto', paddingLeft: '32px', paddingRight: '32px' }}>
        <AnimSection>
          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '10px', letterSpacing: '0.4em', color: '#c9a96e' }}>
            EXTERIOR
          </span>
          <h2
            className="font-display mt-3"
            style={{ fontSize: 'clamp(32px, 5vw, 64px)', fontWeight: 300, color: '#fff', lineHeight: 1.1 }}
          >
            Your colour,<br />
            <span style={{ fontStyle: 'italic', color: '#c9a96e' }}>your story</span>
          </h2>
        </AnimSection>

        <div className="mt-16 flex flex-col md:flex-row gap-12 items-start">
          {/* Color Preview */}
          <AnimSection className="flex-1">
            <div
              className="relative overflow-hidden rounded-sm"
              style={{ background: '#080808', border: '1px solid rgba(255,255,255,0.06)', padding: '32px' }}
            >
              <img
                src="/car-side.jpg"
                alt="Mercedes E200"
                style={{
                  width: '100%',
                  objectFit: 'contain',
                  maxHeight: '280px',
                  filter: `brightness(0.85) saturate(1.1) hue-rotate(0deg)`,
                  mixBlendMode: 'screen',
                  transition: 'all 0.6s ease',
                }}
              />
              {/* Color overlay */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: COLORS[activeColor].hex === '#1a1a1a' ? 'none' : `${COLORS[activeColor].hex}22`,
                  mixBlendMode: 'multiply',
                  transition: 'background 0.6s ease',
                  pointerEvents: 'none',
                }}
              />
              <div
                className="mt-4 text-center"
                style={{ fontFamily: 'Inter, sans-serif', fontSize: '10px', letterSpacing: '0.3em', color: '#666' }}
              >
                {COLORS[activeColor].name.toUpperCase()}
              </div>
            </div>
          </AnimSection>

          {/* Color Swatches */}
          <AnimSection delay={150} className="flex-shrink-0">
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.2em', color: '#555', marginBottom: '20px' }}>
              SELECT COLOUR
            </p>
            <div className="flex flex-wrap gap-4">
              {COLORS.map((color, i) => (
                <button
                  key={color.name}
                  className="color-swatch"
                  onClick={() => setActiveColor(i)}
                  title={color.name}
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    background: color.hex,
                    border: i === activeColor ? '2px solid #c9a96e' : '2px solid rgba(255,255,255,0.1)',
                    cursor: 'pointer',
                    padding: 0,
                    outline: 'none',
                  }}
                />
              ))}
            </div>

            <div className="mt-12 flex flex-col gap-3">
              <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '28px', fontWeight: 300, color: '#fff' }}>
                From EGP 2,200,000
              </div>
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', color: '#555', lineHeight: '1.6' }}>
                Pricing includes standard equipment.<br />Options and packages available.
              </p>
              <button
                style={{
                  marginTop: '12px',
                  background: 'transparent',
                  border: '1px solid #c9a96e',
                  color: '#c9a96e',
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '10px',
                  letterSpacing: '0.25em',
                  padding: '14px 28px',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  width: 'fit-content',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = '#c9a96e'; e.currentTarget.style.color = '#050505' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#c9a96e' }}
              >
                REQUEST A TEST DRIVE
              </button>
            </div>
          </AnimSection>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        style={{ borderTop: '1px solid rgba(255,255,255,0.06)', padding: '48px 32px', maxWidth: '1200px', margin: '0 auto' }}
      >
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="flex items-center gap-3">
            <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
              <circle cx="14" cy="14" r="13" stroke="#c9a96e" strokeWidth="1"/>
              <path d="M14 4 L16.5 11.5 L24.5 11.5 L18 16.5 L20.5 24 L14 19.5 L7.5 24 L10 16.5 L3.5 11.5 L11.5 11.5 Z" fill="#c9a96e" opacity="0.9"/>
            </svg>
            <div>
              <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '10px', letterSpacing: '0.35em', color: '#e8e8e8' }}>MERCEDES</div>
              <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '9px', letterSpacing: '0.2em', color: '#555' }}>THE BEST OR NOTHING</div>
            </div>
          </div>

          <div className="flex gap-8">
            {['Privacy', 'Legal', 'Contact', 'Dealers'].map(link => (
              <a
                key={link}
                href="#"
                style={{ fontFamily: 'Inter, sans-serif', fontSize: '10px', letterSpacing: '0.15em', color: '#444', textDecoration: 'none', transition: 'color 0.3s' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#c9a96e')}
                onMouseLeave={e => (e.currentTarget.style.color = '#444')}
              >
                {link}
              </a>
            ))}
          </div>

          <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '10px', color: '#333', letterSpacing: '0.1em' }}>
            © 2024 Mercedes-Benz
          </div>
        </div>
      </footer>

    </div>
  )
}
