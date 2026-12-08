import { useEffect, useRef } from 'react';
import { TIMELINE_MILESTONES, type TimelineMilestone } from '../data/timeline';

function ArtifactIllustration({ type }: { type: TimelineMilestone['artifact'] }) {
  switch (type) {
    case 'sieve':
      return (
        <svg width="78" height="62" viewBox="0 0 78 62" fill="none" aria-hidden="true">
          <path d="M12 18 L20 50 C21 54 57 54 58 50 L66 18 Z" fill="#EFE4CE" stroke="#B87924" strokeWidth="1.4" />
          <ellipse cx="39" cy="18" rx="27" ry="6" fill="#FAF7F0" stroke="#B87924" strokeWidth="1.4" />
          <circle cx="30" cy="34" r="1.6" fill="#B87924" />
          <circle cx="39" cy="38" r="1.6" fill="#B87924" />
          <circle cx="48" cy="34" r="1.6" fill="#B87924" />
          <circle cx="35" cy="44" r="1.6" fill="#B87924" />
          <circle cx="44" cy="44" r="1.6" fill="#B87924" />
        </svg>
      );
    case 'jar':
      return (
        <svg width="78" height="62" viewBox="0 0 78 62" fill="none" aria-hidden="true">
          <path d="M27 12 L51 12 L48 20 C56 26 57 44 48 53 L30 53 C21 44 22 26 30 20 Z" fill="#EFE4CE" stroke="#B87924" strokeWidth="1.4" />
          <line x1="25" y1="34" x2="53" y2="34" stroke="#C8B28B" strokeWidth="1.2" />
          <ellipse cx="39" cy="12" rx="12" ry="3" fill="#FAF7F0" stroke="#B87924" strokeWidth="1.4" />
        </svg>
      );
    case 'amphora':
      return (
        <svg width="78" height="62" viewBox="0 0 78 62" fill="none" aria-hidden="true">
          <path d="M32 10 L46 10 L44 19 C53 24 53 40 43 52 L39 56 L35 52 C25 40 25 24 34 19 Z" fill="#EFE4CE" stroke="#B87924" strokeWidth="1.4" />
          <path d="M32 15 C22 15 21 27 28 30" stroke="#B87924" strokeWidth="1.4" />
          <path d="M46 15 C56 15 57 27 50 30" stroke="#B87924" strokeWidth="1.4" />
        </svg>
      );
    case 'cave':
      return (
        <svg width="78" height="62" viewBox="0 0 78 62" fill="none" aria-hidden="true">
          <path d="M10 52 C14 18 64 18 68 52 Z" fill="#EAE0CC" stroke="#B87924" strokeWidth="1.4" />
          <path d="M24 52 C26 32 52 32 54 52 Z" fill="#FAF7F0" stroke="#C8B28B" strokeWidth="1.2" />
          <ellipse cx="39" cy="48" rx="9" ry="3.5" fill="#F2D78F" stroke="#B87924" strokeWidth="1.2" />
        </svg>
      );
    case 'press':
      return (
        <svg width="78" height="62" viewBox="0 0 78 62" fill="none" aria-hidden="true">
          <rect x="18" y="46" width="42" height="6" rx="2" fill="#E3D2B2" stroke="#B87924" strokeWidth="1.3" />
          <rect x="26" y="30" width="26" height="16" rx="2" fill="#F4DFAA" stroke="#B87924" strokeWidth="1.3" />
          <line x1="39" y1="10" x2="39" y2="30" stroke="#1E1B16" strokeWidth="1.6" />
          <line x1="27" y1="13" x2="51" y2="13" stroke="#1E1B16" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'factory':
      return (
        <svg width="78" height="62" viewBox="0 0 78 62" fill="none" aria-hidden="true">
          <path d="M12 52 L12 28 L28 36 L28 28 L44 36 L44 26 L66 26 L66 52 Z" fill="#EFE4CE" stroke="#B87924" strokeWidth="1.4" />
          <rect x="53" y="12" width="6" height="14" fill="#FAF7F0" stroke="#B87924" strokeWidth="1.3" />
          <rect x="20" y="42" width="6" height="10" fill="#FAF7F0" stroke="#B87924" strokeWidth="1.1" />
          <rect x="34" y="42" width="6" height="10" fill="#FAF7F0" stroke="#B87924" strokeWidth="1.1" />
        </svg>
      );
    case 'wheel':
      return (
        <svg width="78" height="62" viewBox="0 0 78 62" fill="none" aria-hidden="true">
          <ellipse cx="39" cy="36" rx="24" ry="12" fill="#E6BE68" stroke="#B87924" strokeWidth="1.4" />
          <ellipse cx="39" cy="28" rx="24" ry="12" fill="#F6D98D" stroke="#B87924" strokeWidth="1.4" />
          <path d="M39 28 L59 22 A24 12 0 0 1 62 31 Z" fill="#FAF7F0" stroke="#B87924" strokeWidth="1.2" />
        </svg>
      );
  }
}

export function HistoryTimeline() {
  const rowRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;

    const updateParallax = () => {
      const vh = window.innerHeight;
      rowRefs.current.forEach((row, idx) => {
        if (!row) return;
        const rect = row.getBoundingClientRect();
        const centerOffset = rect.top + rect.height / 2 - vh / 2;
        const normalized = Math.max(-1, Math.min(1, centerOffset / vh));

        const visualEl = row.querySelector<HTMLElement>('.timeline-era-visual');
        const cardEl = row.querySelector<HTMLElement>('.timeline-card');

        if (visualEl) {
          const shift = normalized * (idx % 2 === 0 ? -28 : 28);
          visualEl.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
        }
        if (cardEl) {
          const cardShift = normalized * 12;
          cardEl.style.transform = `translate3d(0, ${cardShift.toFixed(1)}px, 0)`;
        }
      });
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section className="section timeline-section" id="timeline">
      <div className="container">
        <div className="section-header reveal">
          <span className="eyebrow">04 · Parallax Chronicle</span>
          <h2 className="section-title">8,000 Years of Cheese</h2>
          <p className="section-subtitle">
            From Neolithic clay strainers in northern Europe to temperature-controlled caves and modern micro-creameries.
          </p>
        </div>

        <div className="timeline-track">
          <div className="timeline-spine" aria-hidden="true" />

          {TIMELINE_MILESTONES.map((item, idx) => {
            const isReverse = idx % 2 === 1;
            return (
              <div
                key={item.id}
                ref={(el) => {
                  rowRefs.current[idx] = el;
                }}
                className={`timeline-item reveal ${isReverse ? 'reverse' : ''}`}
              >
                <div className="timeline-era-visual">
                  <div className="timeline-year-giant">{item.year}</div>
                  <div className="timeline-place" style={{ marginBottom: '0.8rem' }}>
                    {item.place}
                  </div>
                  <ArtifactIllustration type={item.artifact} />
                </div>

                <div className="timeline-node" aria-hidden="true" />

                <article className="timeline-card">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
