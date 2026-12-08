import { useState } from 'react';
import { CHEESE_FACTS, SECRET_EASTER_EGG_FACT } from '../data/cheeseFacts';

export function FactGenerator() {
  const [index, setIndex] = useState(0);
  const [seenIds, setSeenIds] = useState<number[]>([CHEESE_FACTS[0].id]);
  const [clicks, setClicks] = useState(0);
  const [showingSecret, setShowingSecret] = useState(false);
  const [secretFound, setSecretFound] = useState(false);

  const current = showingSecret ? SECRET_EASTER_EGG_FACT : CHEESE_FACTS[index];

  const handleNextFact = () => {
    const nextClicks = clicks + 1;
    setClicks(nextClicks);

    // Surprise easter egg pops naturally on the 7th click
    if (nextClicks === 7 && !secretFound) {
      setShowingSecret(true);
      setSecretFound(true);
      return;
    }

    setShowingSecret(false);

    const unseenIndices = CHEESE_FACTS.map((f, i) => ({ id: f.id, i })).filter(
      (item) => !seenIds.includes(item.id)
    );

    let nextIdx: number;
    if (unseenIndices.length > 0) {
      const pick = unseenIndices[Math.floor(Math.random() * unseenIndices.length)];
      nextIdx = pick.i;
      setSeenIds((prev) => [...prev, pick.id]);
    } else {
      do {
        nextIdx = Math.floor(Math.random() * CHEESE_FACTS.length);
      } while (nextIdx === index && CHEESE_FACTS.length > 1);
      setSeenIds([CHEESE_FACTS[nextIdx].id]);
    }

    setIndex(nextIdx);
  };

  const triggerSecretDirectly = () => {
    setShowingSecret(true);
    setSecretFound(true);
  };

  return (
    <section className="section" id="facts">
      <div className="container">
        <div className="section-header reveal">
          <span className="eyebrow">01 · Dairy Trivia</span>
          <h2 className="section-title">The Cheese Fact Generator</h2>
          <p className="section-subtitle">
            Oddly true stories from vaults, caves, and prehistoric pottery. Press the wheel for another curiosity.
          </p>
        </div>

        <div className="reveal">
          <div className={`fact-stage ${showingSecret ? 'secret-active' : ''}`}>
          <div>
            <div className="fact-meta">
              <span className={`fact-pill ${showingSecret ? 'secret-pill' : ''}`}>
                {current.category}
              </span>
              <span className="fact-stat">{current.stat}</span>
            </div>

            <div className="fact-quote-wrap" key={current.id}>
              <p className="fact-quote">
                {showingSecret ? current.fact : `“${current.fact}”`}
              </p>
              <p className="fact-detail">{current.detail}</p>
            </div>
          </div>

          <div className="fact-trigger-col">
            <button
              type="button"
              className="big-cheese-btn"
              onClick={handleNextFact}
              aria-label="Generate another cheese fact"
            >
              <svg width="42" height="42" viewBox="0 0 48 48" fill="none" aria-hidden="true">
                <path
                  d="M6 31 L40 16 L42 29 L8 40 Z"
                  fill="#E8B959"
                  stroke="#1E1B16"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path
                  d="M6 31 L27 11 L40 16 Z"
                  fill="#F6D889"
                  stroke="#1E1B16"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <circle cx="23" cy="29" r="2.6" fill="#FAF7F0" stroke="#1E1B16" strokeWidth="1.2" />
                <circle cx="33" cy="25" r="2" fill="#FAF7F0" stroke="#1E1B16" strokeWidth="1.2" />
              </svg>
              <span>Another Fact</span>
            </button>
            <button
              type="button"
              className="fact-counter-btn"
              onClick={triggerSecretDirectly}
              title="Facts discovered"
              aria-label={`${seenIds.length} of ${CHEESE_FACTS.length} facts discovered`}
            >
              {seenIds.length} / {CHEESE_FACTS.length} discovered
              {secretFound ? ' · ★' : ''}
            </button>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
