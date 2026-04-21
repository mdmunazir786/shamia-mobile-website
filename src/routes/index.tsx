import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: ShamiaMobile,
})

// ── SVG Icons ──────────────────────────────────────────────────────────────

function IconPhone() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/>
      <line x1="12" y1="18" x2="12.01" y2="18"/>
    </svg>
  )
}

function IconWrench() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
    </svg>
  )
}

function IconCable() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 9a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9z"/>
      <path d="M8 7V5"/>
      <path d="M16 7V5"/>
      <path d="M12 12v7"/>
      <path d="M9 19h6"/>
    </svg>
  )
}

function IconAccessory() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
    </svg>
  )
}

function IconDelivery() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <rect x="1" y="3" width="15" height="13" rx="1"/>
      <path d="M16 8h4l3 5v3h-7V8z"/>
      <circle cx="5.5" cy="18.5" r="2.5"/>
      <circle cx="18.5" cy="18.5" r="2.5"/>
    </svg>
  )
}

function IconMap() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>
  )
}

function IconPhone2() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.49 12a19.79 19.79 0 0 1-3-8.68A2 2 0 0 1 3.48 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.4a16 16 0 0 0 6.69 6.69l1.76-1.76a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
    </svg>
  )
}

function IconStar() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>
  )
}

function IconCheck() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  )
}

function IconArrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12"/>
      <polyline points="12 5 19 12 12 19"/>
    </svg>
  )
}

// ── Main Component ─────────────────────────────────────────────────────────

export default function ShamiaMobile() {
  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>

      {/* ── Navigation ── */}
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: '0 2rem',
        height: '64px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: 'rgba(9, 9, 12, 0.85)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid var(--border-soft)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '32px',
            height: '32px',
            background: 'linear-gradient(135deg, var(--gold-dark), var(--gold))',
            borderRadius: '2px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/>
              <line x1="12" y1="18" x2="12.01" y2="18"/>
            </svg>
          </div>
          <span className="font-display" style={{ fontSize: '1.1rem', fontWeight: 500, letterSpacing: '0.04em', color: 'var(--text)' }}>
            Shamia<span style={{ color: 'var(--gold)' }}> Mobile</span>
          </span>
        </div>

        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          {['Services', 'About', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="nav-link">
              {item}
            </a>
          ))}
        </div>
      </nav>

      {/* ── Hero ── */}
      <section style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '80px 2rem 0',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Background orbs */}
        <div className="hero-orb" style={{
          width: '600px', height: '600px',
          background: 'radial-gradient(circle, rgba(201,169,110,0.08) 0%, transparent 70%)',
          top: '10%', right: '-10%',
        }} />
        <div className="hero-orb" style={{
          width: '400px', height: '400px',
          background: 'radial-gradient(circle, rgba(201,169,110,0.05) 0%, transparent 70%)',
          bottom: '15%', left: '-5%',
        }} />

        {/* Grid lines */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(201,169,110,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(201,169,110,0.03) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
          pointerEvents: 'none',
        }} />

        <div style={{ maxWidth: '1100px', margin: '0 auto', width: '100%', position: 'relative' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>

            {/* Left content */}
            <div>
              <div className="animate-fade-up" style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '2rem' }}>
                <span className="section-label">Est. Purnia</span>
                <div style={{ display: 'flex', gap: '2px' }}>
                  {[...Array(5)].map((_, i) => (
                    <span key={i} style={{ color: 'var(--gold)' }}><IconStar /></span>
                  ))}
                </div>
              </div>

              <h1 className="font-display animate-fade-up delay-200" style={{
                fontSize: 'clamp(3rem, 6vw, 5.5rem)',
                fontWeight: 300,
                lineHeight: 1.05,
                marginBottom: '1.5rem',
                letterSpacing: '-0.01em',
              }}>
                <span className="text-gold-gradient">Shamia</span>
                <br />
                <span style={{ color: 'var(--text)' }}>Mobile</span>
              </h1>

              <p className="animate-fade-up delay-300" style={{
                fontSize: '1.05rem',
                color: 'var(--text-muted)',
                lineHeight: 1.75,
                maxWidth: '420px',
                marginBottom: '2.5rem',
                fontWeight: 300,
              }}>
                Your trusted destination for premium smartphones, professional repairs, and accessories — serving Purnia with excellence.
              </p>

              <div className="animate-fade-up delay-400" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <a href="#services" className="btn-gold">
                  Explore Services <IconArrow />
                </a>
                <a href="#contact" className="btn-gold" style={{ borderColor: 'var(--border-soft)', color: 'var(--text-muted)' }}>
                  Find Us <IconMap />
                </a>
              </div>

              <div className="animate-fade-up delay-500" style={{
                marginTop: '3rem',
                paddingTop: '2rem',
                borderTop: '1px solid var(--border-soft)',
                display: 'flex',
                gap: '2.5rem',
              }}>
                {[
                  { value: '500+', label: 'Happy Customers' },
                  { value: '4.9★', label: 'Customer Rating' },
                  { value: 'Same Day', label: 'Repair Service' },
                ].map(({ value, label }) => (
                  <div key={label}>
                    <div className="font-display" style={{ fontSize: '1.6rem', color: 'var(--gold)', fontWeight: 400 }}>{value}</div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-dim)', letterSpacing: '0.08em', textTransform: 'uppercase', marginTop: '2px' }}>{label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — decorative phone visual */}
            <div className="animate-fade-in delay-400" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <div style={{ position: 'relative', width: '280px', height: '480px' }}>
                {/* Glow */}
                <div style={{
                  position: 'absolute',
                  inset: '-40px',
                  background: 'radial-gradient(circle at 50% 50%, rgba(201,169,110,0.12) 0%, transparent 70%)',
                  animation: 'pulse-glow 3s ease-in-out infinite',
                  borderRadius: '50%',
                }} />
                {/* Phone frame */}
                <div style={{
                  width: '100%',
                  height: '100%',
                  background: 'linear-gradient(160deg, var(--surface-3) 0%, var(--surface) 100%)',
                  borderRadius: '36px',
                  border: '1px solid rgba(201,169,110,0.25)',
                  boxShadow: '0 40px 80px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.08)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  animation: 'float 4s ease-in-out infinite',
                  position: 'relative',
                  overflow: 'hidden',
                }}>
                  {/* Screen glare */}
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '50%',
                    background: 'linear-gradient(160deg, rgba(255,255,255,0.04) 0%, transparent 100%)',
                    borderRadius: '36px 36px 0 0',
                    pointerEvents: 'none',
                  }} />
                  {/* Dynamic island */}
                  <div style={{
                    position: 'absolute',
                    top: '16px',
                    width: '80px',
                    height: '24px',
                    background: 'var(--bg)',
                    borderRadius: '20px',
                  }} />
                  {/* Logo area */}
                  <div style={{ textAlign: 'center', padding: '1rem' }}>
                    <div style={{
                      width: '60px',
                      height: '60px',
                      background: 'linear-gradient(135deg, var(--gold-dark), var(--gold))',
                      borderRadius: '16px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 12px',
                    }}>
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/>
                        <line x1="12" y1="18" x2="12.01" y2="18"/>
                      </svg>
                    </div>
                    <div className="font-display" style={{ fontSize: '0.9rem', color: 'var(--gold)', letterSpacing: '0.1em' }}>SHAMIA</div>
                    <div style={{ fontSize: '0.6rem', color: 'var(--text-dim)', letterSpacing: '0.2em', marginTop: '4px' }}>MOBILE</div>
                  </div>
                  {/* Bottom bar */}
                  <div style={{
                    position: 'absolute',
                    bottom: '12px',
                    width: '120px',
                    height: '4px',
                    background: 'rgba(255,255,255,0.15)',
                    borderRadius: '2px',
                  }} />
                </div>

                {/* Floating badges */}
                <div style={{
                  position: 'absolute',
                  top: '15%',
                  right: '-60px',
                  background: 'var(--surface-2)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                  padding: '8px 14px',
                  fontSize: '0.72rem',
                  color: 'var(--gold)',
                  whiteSpace: 'nowrap',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
                }}>
                  Home Delivery Repair
                </div>
                <div style={{
                  position: 'absolute',
                  bottom: '25%',
                  left: '-80px',
                  background: 'var(--surface-2)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                  padding: '8px 14px',
                  fontSize: '0.72rem',
                  color: 'var(--text-muted)',
                  whiteSpace: 'nowrap',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
                }}>
                  All Brands Serviced
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
          opacity: 0.4,
        }}>
          <span style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Scroll</span>
          <div style={{
            width: '1px',
            height: '40px',
            background: 'linear-gradient(to bottom, var(--gold), transparent)',
            animation: 'fadeUp 1.5s ease infinite',
          }} />
        </div>
      </section>

      {/* ── Services ── */}
      <section id="services" style={{ padding: '8rem 2rem', maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span className="section-label animate-fade-up">What We Offer</span>
          <h2 className="font-display animate-fade-up delay-200" style={{
            fontSize: 'clamp(2.2rem, 4vw, 3.5rem)',
            fontWeight: 300,
            marginTop: '1rem',
            marginBottom: '1rem',
            lineHeight: 1.1,
          }}>
            Our <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Services</em>
          </h2>
          <div className="gold-line animate-fade-up delay-300" style={{ margin: '0 auto' }} />
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '1.5px',
          background: 'var(--border-soft)',
          border: '1px solid var(--border-soft)',
        }}>
          {[
            {
              icon: <IconPhone />,
              title: 'Mobile Phones',
              subtitle: 'Latest models & brands',
              desc: 'Explore a curated range of smartphones — from flagship models to reliable budget picks. All major brands, latest releases, genuine devices.',
              features: ['All major brands', 'Latest releases', 'Genuine products', 'Competitive pricing'],
            },
            {
              icon: <IconWrench />,
              title: 'Repair Service',
              subtitle: 'Home delivery available',
              desc: 'Expert technicians handle screen replacements, battery issues, water damage, and more. Book a pickup from your home — no travel needed.',
              features: ['Home pickup & delivery', 'Screen replacement', 'Battery replacement', 'Water damage repair'],
              highlight: true,
            },
            {
              icon: <IconCable />,
              title: 'Cables & Chargers',
              subtitle: 'All types available',
              desc: 'Original and high-quality cables for every device. USB-C, Lightning, Micro-USB, fast-charging adapters — everything to keep you powered.',
              features: ['USB-C & Lightning', 'Fast charging', 'Braided cables', 'Wall adapters'],
            },
            {
              icon: <IconAccessory />,
              title: 'Accessories',
              subtitle: 'Style meets protection',
              desc: 'Premium cases, tempered glass, wireless earbuds, power banks, and more. Protect and personalize your device with top-quality accessories.',
              features: ['Phone cases', 'Screen protectors', 'Earphones & buds', 'Power banks'],
            },
          ].map(({ icon, title, subtitle, desc, features, highlight }) => (
            <div
              key={title}
              className="service-card"
              style={{
                padding: '2.5rem 2rem',
                background: highlight ? 'var(--surface-2)' : 'var(--surface)',
                position: 'relative',
              }}
            >
              {highlight && (
                <div style={{
                  position: 'absolute',
                  top: '1.5rem',
                  right: '1.5rem',
                  background: 'rgba(201,169,110,0.12)',
                  border: '1px solid rgba(201,169,110,0.3)',
                  borderRadius: '2px',
                  padding: '3px 10px',
                  fontSize: '0.62rem',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: 'var(--gold)',
                }}>
                  Popular
                </div>
              )}
              <div style={{ color: 'var(--gold)', marginBottom: '1.25rem' }}>{icon}</div>
              <h3 className="font-display" style={{ fontSize: '1.5rem', fontWeight: 400, marginBottom: '0.25rem', color: 'var(--text)' }}>
                {title}
              </h3>
              <p style={{ fontSize: '0.72rem', color: 'var(--gold)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1rem' }}>
                {subtitle}
              </p>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                {desc}
              </p>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {features.map((f) => (
                  <li key={f} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    <span style={{ color: 'var(--gold)', flexShrink: 0 }}><IconCheck /></span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ── Why Choose Us ── */}
      <section id="about" style={{
        padding: '6rem 2rem',
        background: 'var(--surface)',
        borderTop: '1px solid var(--border-soft)',
        borderBottom: '1px solid var(--border-soft)',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute',
          top: 0, right: 0,
          width: '500px', height: '500px',
          background: 'radial-gradient(circle at 80% 20%, rgba(201,169,110,0.05) 0%, transparent 60%)',
          pointerEvents: 'none',
        }} />

        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }}>

            <div>
              <span className="section-label">Why Shamia Mobile</span>
              <h2 className="font-display" style={{
                fontSize: 'clamp(2rem, 3.5vw, 3rem)',
                fontWeight: 300,
                margin: '1rem 0 1.5rem',
                lineHeight: 1.15,
              }}>
                Trusted by the people<br />
                <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>of Purnia</em>
              </h2>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: '2rem', fontSize: '0.95rem', fontWeight: 300 }}>
                At Shamia Mobile, we've built our reputation on honesty, quality, and genuine care for our customers. Whether you need a new phone or a fast repair, we deliver with no compromise on quality.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {[
                  'Genuine products only — no counterfeits',
                  'Certified technicians with years of experience',
                  'Transparent pricing, no hidden charges',
                  'Fast turnaround on all repairs',
                ].map((point) => (
                  <div key={point} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                    <span style={{ color: 'var(--gold)', marginTop: '1px', flexShrink: 0 }}><IconCheck /></span>
                    {point}
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1px', background: 'var(--border-soft)' }}>
              {[
                { num: '01', title: 'Expert Repair', desc: 'Trained technicians for all phone models and damage types.' },
                { num: '02', title: 'Home Delivery', desc: 'Book a pickup from home — your phone returns fixed, fast.' },
                { num: '03', title: 'Wide Selection', desc: 'Phones, cables, accessories — all under one roof.' },
                { num: '04', title: 'Trusted Quality', desc: 'Only genuine parts and products, always.' },
              ].map(({ num, title, desc }) => (
                <div key={num} style={{
                  padding: '2rem 1.5rem',
                  background: 'var(--surface)',
                  position: 'relative',
                  transition: 'background 0.3s ease',
                }}>
                  <div className="feature-number">{num}</div>
                  <h4 className="font-display" style={{ fontSize: '1.15rem', fontWeight: 400, margin: '0.75rem 0 0.5rem', color: 'var(--text)' }}>
                    {title}
                  </h4>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.6, margin: 0 }}>{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Home Delivery Banner ── */}
      <section style={{
        padding: '5rem 2rem',
        maxWidth: '1100px',
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'center',
      }}>
        <div style={{
          background: 'linear-gradient(135deg, rgba(201,169,110,0.08) 0%, rgba(201,169,110,0.04) 100%)',
          border: '1px solid rgba(201,169,110,0.2)',
          borderRadius: '2px',
          padding: '3rem 4rem',
          display: 'flex',
          alignItems: 'center',
          gap: '3rem',
          width: '100%',
          flexWrap: 'wrap',
        }}>
          <div style={{ color: 'var(--gold)', flexShrink: 0 }}>
            <IconDelivery />
          </div>
          <div style={{ flex: 1, minWidth: '200px' }}>
            <h3 className="font-display" style={{ fontSize: '1.8rem', fontWeight: 300, marginBottom: '0.5rem' }}>
              Repair at Your <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>Doorstep</em>
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.7, margin: 0, fontWeight: 300 }}>
              Can't visit us? No problem. Book a home pickup and our technician will collect your phone, repair it, and return it to you — all without you stepping out.
            </p>
          </div>
          <div style={{ flexShrink: 0 }}>
            <a href="#contact" className="btn-gold">
              Book Repair <IconArrow />
            </a>
          </div>
        </div>
      </section>

      {/* ── Contact / Location ── */}
      <section id="contact" style={{
        padding: '6rem 2rem',
        background: 'var(--surface)',
        borderTop: '1px solid var(--border-soft)',
      }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span className="section-label">Visit Us</span>
            <h2 className="font-display" style={{
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 300,
              margin: '1rem 0',
            }}>
              Find <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>Shamia Mobile</em>
            </h2>
            <div className="gold-line" style={{ margin: '0 auto' }} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2rem' }}>

            {/* Address Card */}
            <div style={{
              background: 'var(--surface-2)',
              border: '1px solid var(--border-soft)',
              borderRadius: '2px',
              padding: '2.5rem 2rem',
            }}>
              <div style={{
                width: '44px',
                height: '44px',
                background: 'rgba(201,169,110,0.1)',
                border: '1px solid rgba(201,169,110,0.2)',
                borderRadius: '2px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.25rem',
                color: 'var(--gold)',
              }}>
                <IconMap />
              </div>
              <h4 className="font-display" style={{ fontSize: '1.2rem', fontWeight: 400, marginBottom: '1rem' }}>Address</h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.8, margin: 0, fontWeight: 300 }}>
                JVR Plaza, Purnia<br />
                Near Girja Chowk<br />
                Bihar, India
              </p>
            </div>

            {/* Hours Card */}
            <div style={{
              background: 'var(--surface-2)',
              border: '1px solid var(--border-soft)',
              borderRadius: '2px',
              padding: '2.5rem 2rem',
            }}>
              <div style={{
                width: '44px',
                height: '44px',
                background: 'rgba(201,169,110,0.1)',
                border: '1px solid rgba(201,169,110,0.2)',
                borderRadius: '2px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.25rem',
                color: 'var(--gold)',
              }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
              </div>
              <h4 className="font-display" style={{ fontSize: '1.2rem', fontWeight: 400, marginBottom: '1rem' }}>Opening Hours</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {[
                  { day: 'Monday — Saturday', time: '9:00 AM – 8:00 PM' },
                  { day: 'Sunday', time: '10:00 AM – 6:00 PM' },
                ].map(({ day, time }) => (
                  <div key={day} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem' }}>
                    <span style={{ color: 'var(--text-muted)', fontWeight: 300 }}>{day}</span>
                    <span style={{ color: 'var(--gold)', fontSize: '0.8rem' }}>{time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Card */}
            <div style={{
              background: 'var(--surface-2)',
              border: '1px solid var(--border-soft)',
              borderRadius: '2px',
              padding: '2.5rem 2rem',
            }}>
              <div style={{
                width: '44px',
                height: '44px',
                background: 'rgba(201,169,110,0.1)',
                border: '1px solid rgba(201,169,110,0.2)',
                borderRadius: '2px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.25rem',
                color: 'var(--gold)',
              }}>
                <IconPhone2 />
              </div>
              <h4 className="font-display" style={{ fontSize: '1.2rem', fontWeight: 400, marginBottom: '1rem' }}>Get In Touch</h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: 1.8, fontWeight: 300, margin: 0 }}>
                Visit our store or call us to enquire about products, repair bookings, or home delivery service.
              </p>
              <div style={{ marginTop: '1.25rem', padding: '0.75rem 1rem', background: 'rgba(201,169,110,0.06)', border: '1px solid rgba(201,169,110,0.15)', borderRadius: '2px', fontSize: '0.78rem', color: 'var(--gold)', letterSpacing: '0.05em' }}>
                Walk in — we're always happy to help.
              </div>
            </div>
          </div>

          {/* Map placeholder */}
          <div style={{
            marginTop: '2rem',
            height: '200px',
            background: 'var(--surface-3)',
            border: '1px solid var(--border-soft)',
            borderRadius: '2px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}>
            {/* Decorative grid map effect */}
            <div style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: `
                linear-gradient(rgba(201,169,110,0.06) 1px, transparent 1px),
                linear-gradient(90deg, rgba(201,169,110,0.06) 1px, transparent 1px)
              `,
              backgroundSize: '40px 40px',
            }} />
            <div style={{ position: 'relative', textAlign: 'center' }}>
              <div style={{ color: 'var(--gold)', marginBottom: '8px', display: 'flex', justifyContent: 'center' }}>
                <IconMap />
              </div>
              <div className="font-display" style={{ fontSize: '1.1rem', color: 'var(--text-muted)', fontWeight: 300 }}>JVR Plaza, Near Girja Chowk, Purnia</div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-dim)', marginTop: '4px', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Bihar, India</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer style={{
        padding: '3rem 2rem',
        borderTop: '1px solid var(--border-soft)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1.5rem',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '28px',
            height: '28px',
            background: 'linear-gradient(135deg, var(--gold-dark), var(--gold))',
            borderRadius: '2px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="5" y="2" width="14" height="20" rx="2"/>
              <line x1="12" y1="18" x2="12.01" y2="18"/>
            </svg>
          </div>
          <span className="font-display" style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>
            Shamia Mobile
          </span>
        </div>
        <p style={{ fontSize: '0.78rem', color: 'var(--text-dim)', letterSpacing: '0.08em', textTransform: 'uppercase', margin: 0 }}>
          JVR Plaza, Near Girja Chowk, Purnia · Bihar, India
        </p>
        <p style={{ fontSize: '0.75rem', color: 'var(--text-dim)', margin: 0 }}>
          © {new Date().getFullYear()} Shamia Mobile. All rights reserved.
        </p>
      </footer>
    </div>
  )
}
