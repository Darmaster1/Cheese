import { useEffect, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { HeroWheelGraphic } from './CheeseArt';

export function HeroSection() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setScrollY(window.scrollY);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const wheelOffset = Math.min(scrollY * 0.22, 140);
  const wheelRotate = Math.min(scrollY * 0.04, 24);
  const orbitOffset = Math.min(scrollY * -0.14, 0);
  const textOpacity = Math.max(1 - scrollY / 580, 0.2);

  return (
    <header className="hero" id="top">
      <div
        className="hero-bg-wheel"
        style={{
          transform: `translateY(calc(-50% + ${wheelOffset}px)) rotate(${wheelRotate}deg)`,
        }}
      >
        <HeroWheelGraphic />
      </div>

      <div
        className="hero-bg-orbit"
        style={{
          transform: `translateY(${orbitOffset}px)`,
        }}
      >
        <svg viewBox="0 0 240 240" fill="none" aria-hidden="true">
          <circle cx="120" cy="120" r="104" stroke="#D2C4AA" strokeWidth="1" strokeDasharray="3 8" />
          <circle cx="120" cy="120" r="64" stroke="#E2D7C3" strokeWidth="1" />
        </svg>
      </div>

      <div className="hero-inner" style={{ opacity: textOpacity }}>
        <div className="hero-kicker">Casein &amp; Rind · An Interactive Monograph</div>
        <h1 className="hero-title">
          Milk, time, and <em>patient</em> microbiology.
        </h1>
        <p className="hero-lead">
          Eight millennia of curds, limestone caves, and edible alchemy—distilled into four tactile experiments you can click, drag, and age yourself.
        </p>
        <div className="hero-actions">
          <a href="#facts" className="btn-primary">
            Start Exploring
          </a>
          <a href="#timeline" className="btn-ghost">
            8,000-Year Timeline
          </a>
        </div>
      </div>

      <a href="#facts" className="hero-scroll-cue" aria-label="Scroll to content">
        <span>Scroll</span>
        <span className="scroll-line" />
        <ArrowDown size={13} strokeWidth={1.6} />
      </a>
    </header>
  );
}
