'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CarSVG from './CarSVG';

gsap.registerPlugin(ScrollTrigger);

// ── Data ──────────────────────────────────────────────────────
const HEADLINE = 'WELCOME ITZFIZZ';

const STATS = [
  { value: '58%', label: 'Increase in pick up point use' },
  { value: '23%', label: 'Decreased in customer phone calls' },
  { value: '27%', label: 'Increase in pick up point use' },
  { value: '40%', label: 'Decreased in customer phone calls' },
];

// ── Component ─────────────────────────────────────────────────
export default function HeroSection() {
  const stickyRef  = useRef(null);
  const carRef     = useRef(null);
  const carGlowRef = useRef(null);
  const hintRef    = useRef(null);
  const lettersRef = useRef([]);
  const statsRef   = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {

      /* ── 1. Intro timeline ─────────────────────────────── */
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Corner labels
      tl.to('.corner-label', {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.12,
        delay: 0.2,
      });

      // Accent h-lines
      tl.to('.h-line', {
        opacity: 1,
        duration: 0.7,
        stagger: 0.1,
      }, '-=0.5');

      // Car springs in
      tl.fromTo(
        carRef.current,
        { opacity: 0, scale: 0.68, rotation: -7 },
        { opacity: 1, scale: 1,    rotation: 0, duration: 1.1, ease: 'back.out(1.4)' },
        '-=0.4',
      );

      // Headline letters stagger
      tl.to(lettersRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.05,
        stagger: 0.055,
        ease: 'power2.out',
      }, '-=0.75');

      // Stats stagger in
      tl.to(statsRef.current, {
        opacity: 1,
        x: 0,
        duration: 0.5,
        stagger: 0.11,
        ease: 'power3.out',
      }, '-=0.5');

      // Scroll hint
      tl.to(hintRef.current, { opacity: 1, duration: 0.5 }, '-=0.2');

      /* ── 2. Scroll-driven animation ────────────────────── */
      ScrollTrigger.create({
        trigger: document.body,
        start: 'top top',
        end: '+=200%',
        scrub: 1.2,
        onUpdate(self) {
          const p = self.progress; // 0 → 1
          const lerp = (a, b, t) => a + (b - a) * t;

          // Car glides right, tilts, shrinks
          gsap.set(carRef.current, {
            x:        lerp(0,  260, p),
            y:        lerp(0,  -40, p),
            rotation: lerp(0,  -12, p),
            scale:    lerp(1, 0.75, p),
          });

          // Glow follows car
          gsap.set(carGlowRef.current, {
            x:     lerp(0, 130, p),
            scale: lerp(1, 1.3, p),
            opacity: lerp(1, 0.35, p),
          });

          // Letters parallax left + fade
          gsap.set(lettersRef.current, {
            x:       lerp(0, -28, p),
            opacity: lerp(1, 0.25, p),
          });

          // Stats drift right + fade fast
          gsap.set(statsRef.current, {
            x:       lerp(0, 60, p),
            opacity: lerp(1, 0, Math.min(p * 2, 1)),
          });

          // Scroll hint fades immediately
          gsap.set(hintRef.current, {
            opacity: lerp(1, 0, Math.min(p * 5, 1)),
          });
        },
      });

      /* ── 3. Idle glow float ─────────────────────────────── */
      gsap.to(carGlowRef.current, {
        y: -14,
        duration: 3,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      });

    }, stickyRef); // scoped to hero

    return () => ctx.revert();
  }, []);

  // Letter ref collector
  const addLetterRef = (el, i) => { lettersRef.current[i] = el; };
  const addStatRef   = (el, i) => { statsRef.current[i]   = el; };

  return (
    <>
      {/* ══ STICKY HERO ══════════════════════════════════════════ */}
      <div
        ref={stickyRef}
        className="sticky top-0 h-screen w-full overflow-hidden flex items-center"
        style={{ height: '100vh' }}
      >
        {/* Ghost brand watermark */}
        <span
          className="brand-ghost absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                     text-[clamp(80px,12vw,160px)] tracking-widest3 select-none pointer-events-none z-0"
        >
          ITZFIZZ
        </span>

        {/* Radial ambient ring */}
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
                     w-[900px] h-[900px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle at center, #1a1a20 0%, transparent 70%)',
            border: '1px solid rgba(200,240,60,0.05)',
          }}
        />

        {/* Accent horizontal lines */}
        <div className="h-line absolute top-[88px] left-[10%] right-[10%] h-px"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(200,240,60,0.2), transparent)' }} />
        <div className="h-line absolute bottom-[88px] left-[10%] right-[10%] h-px"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(200,240,60,0.2), transparent)' }} />

        {/* Corner labels */}
        <span className="corner-label absolute top-8 left-12 text-[10px] uppercase tracking-widest text-muted">
          Est. 2024 &nbsp;/&nbsp; Premium Mobility
        </span>
        <span className="corner-label absolute top-8 right-12 text-[10px] uppercase tracking-widest text-muted text-right">
          Model 720S &nbsp;·&nbsp; Top View
        </span>
        <span className="corner-label absolute bottom-8 right-12 text-[10px] uppercase tracking-widest text-muted">
          Scroll to Explore ↓
        </span>

        {/* ── Main grid ── */}
        <div className="relative w-full h-full grid items-center px-10 z-10"
          style={{ gridTemplateColumns: '100px 1fr 1fr 100px' }}
        >

          {/* Vertical headline */}
          <div className="flex flex-col items-center gap-0 pt-5 z-10" style={{ gridColumn: '1/2' }}>
            {HEADLINE.split('').map((ch, i) =>
              ch === ' ' ? (
                <span key={i} className="h-3 block" />
              ) : (
                <span
                  key={i}
                  ref={el => addLetterRef(el, i)}
                  className="hero-letter text-[clamp(28px,3.5vw,52px)]"
                >
                  {ch}
                </span>
              )
            )}
          </div>

          {/* Car stage */}
          <div className="relative flex items-center justify-center h-full" style={{ gridColumn: '2/4' }}>
            {/* Glow blob */}
            <div
              ref={carGlowRef}
              className="absolute w-[520px] h-[260px] rounded-full pointer-events-none"
              style={{
                background: 'radial-gradient(ellipse, rgba(200,240,60,0.12) 0%, transparent 70%)',
                filter: 'blur(20px)',
              }}
            />
            {/* Car */}
            <div ref={carRef} className="car-wrap relative z-10 opacity-0">
              <CarSVG />
            </div>
          </div>

          {/* Stats */}
          <div className="flex flex-col gap-8 items-end z-10" style={{ gridColumn: '4/5' }}>
            {STATS.map((s, i) => (
              <div
                key={i}
                ref={el => addStatRef(el, i)}
                className="stat-item text-right"
              >
                <span className="font-display text-[clamp(32px,4vw,56px)] leading-none text-accent block">
                  {s.value}
                </span>
                <p className="text-[11px] font-light text-muted uppercase tracking-wider mt-1 max-w-[140px] leading-snug">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll hint */}
        <div
          ref={hintRef}
          className="scroll-hint absolute bottom-9 left-1/2 -translate-x-1/2
                     flex flex-col items-center gap-2"
        >
          <span className="text-[9px] uppercase tracking-widest2 text-muted">Scroll</span>
          <div
            className="scroll-line w-px h-10"
            style={{ background: 'linear-gradient(to bottom, #c8f03c, transparent)' }}
          />
        </div>
      </div>

      {/* ══ AFTER-HERO SECTION ═══════════════════════════════════ */}
      <AfterHero />
    </>
  );
}

// ── After-hero ─────────────────────────────────────────────────
function AfterHero() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(ref.current.children, {
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 80%',
        },
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      className="relative h-screen flex flex-col items-center justify-center gap-5 px-16 bg-bg"
    >
      <span className="inline-block px-4 py-1.5 border border-accent/30 text-accent
                       text-[10px] uppercase tracking-widest rounded-sm">
        Performance · Design · Innovation
      </span>
      <h2 className="font-display text-[clamp(40px,7vw,100px)] tracking-wide text-center leading-none">
        BEYOND<br />LIMITS
      </h2>
      <p className="text-muted text-[15px] font-light max-w-md text-center leading-relaxed">
        ITZFIZZ redefines urban mobility — sculpted for those who demand both
        speed and precision in every journey.
      </p>
    </section>
  );
}
