import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { HeroSection } from './components/HeroSection';
import { FactGenerator } from './components/FactGenerator';
import { BoardBuilder } from './components/BoardBuilder';
import { CheeseRollGame } from './components/CheeseRollGame';
import { HistoryTimeline } from './components/HistoryTimeline';

const NAV_ITEMS = [
  { id: 'facts', label: 'Trivia' },
  { id: 'board', label: 'Board' },
  { id: 'roll', label: 'Cheese Roll' },
  { id: 'timeline', label: 'History' },
];

export function App() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll-reveal observer for sections and cards
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Active section spy for minimal top navigation (tracks section crossing viewport midpoint)
  useEffect(() => {
    const updateActive = () => {
      const mid = window.innerHeight * 0.42;
      let current = '';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= mid && rect.bottom >= mid) {
          current = item.id;
          break;
        }
      }
      if (!current && window.scrollY > 200) {
        for (const item of NAV_ITEMS) {
          const el = document.getElementById(item.id);
          if (el && el.getBoundingClientRect().top <= mid) {
            current = item.id;
          }
        }
      }
      setActiveSection(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    return () => window.removeEventListener('scroll', updateActive);
  }, []);

  return (
    <>
      <nav
        className={`site-nav ${scrolled || mobileMenuOpen ? 'scrolled' : ''}`}
        aria-label="Primary navigation"
      >
        <a href="#top" className="nav-brand" onClick={() => setMobileMenuOpen(false)}>
          <svg width="22" height="22" viewBox="0 0 28 28" fill="none" aria-hidden="true">
            <path d="M4 19 L23 10 L24 19 L5 24 Z" fill="#E8B959" stroke="#1E1B16" strokeWidth="1.6" />
            <path d="M4 19 L16 6 L23 10 Z" fill="#F6D889" stroke="#1E1B16" strokeWidth="1.6" />
          </svg>
          <span>Casein &amp; Rind</span>
        </a>

        <div className="nav-links">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={activeSection === item.id ? 'active' : ''}
            >
              {item.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          className="nav-mobile-toggle"
          onClick={() => setMobileMenuOpen((v) => !v)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        {mobileMenuOpen && (
          <div className="nav-mobile-drawer">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={activeSection === item.id ? 'active' : ''}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </nav>

      <main>
        <HeroSection />

        <div className="divider-rule" />
        <FactGenerator />

        <div className="divider-rule" />
        <BoardBuilder />

        <div className="divider-rule" />
        <CheeseRollGame />

        <div className="divider-rule" />
        <HistoryTimeline />
      </main>

      <footer className="site-footer">
        <span>Casein &amp; Rind</span> — Built for cheese enthusiasts, curd nerds, and patient affineurs.
      </footer>
    </>
  );
}

export default App;
