import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, Play, RotateCcw, Trophy } from 'lucide-react';

type GamePhase = 'idle' | 'playing' | 'gameover';

interface Obstacle {
  x: number;
  kind: 'hay' | 'hurdle' | 'stone';
  width: number;
  height: number;
  passed: boolean;
}

interface Collectible {
  x: number;
  yOffset: number; // height above ground
  collected: boolean;
  phase: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

interface FloatingText {
  x: number;
  y: number;
  text: string;
  life: number;
}

const BEST_SCORE_KEY = 'casein_rind_best_roll';
const GROUND_Y_RATIO = 0.78;
const WHEEL_X_RATIO = 0.19;
const WHEEL_RADIUS = 23;

export function CheeseRollGame() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [phase, setPhase] = useState<GamePhase>('idle');
  const [hud, setHud] = useState({
    score: 0,
    distance: 0,
    mph: 18,
    combo: 1,
    best: (() => {
      try {
        return Number(localStorage.getItem(BEST_SCORE_KEY) || 0);
      } catch {
        return 0;
      }
    })(),
  });
  const [newBest, setNewBest] = useState(false);

  // Mutable simulation state kept in a ref for smooth 60fps loop
  const simRef = useRef({
    phase: 'idle' as GamePhase,
    width: 820,
    height: 340,
    wheelY: 0, // offset above ground (>= 0)
    wheelVy: 0,
    wheelAngle: 0,
    squash: 1,
    jumpsUsed: 0,
    speed: 330, // px/sec
    distancePx: 0,
    bonusScore: 0,
    combo: 1,
    streak: 0,
    obstacles: [] as Obstacle[],
    collectibles: [] as Collectible[],
    particles: [] as Particle[],
    popups: [] as FloatingText[],
    spawnTimer: 1.1,
    collectTimer: 0.7,
    hillOffset: 0,
    gameOverAt: 0,
    bestScore: hud.best,
  });

  const emitDust = (x: number, groundY: number, count: number, color = 'rgba(184, 121, 36, 0.38)') => {
    const s = simRef.current;
    for (let i = 0; i < count; i++) {
      s.particles.push({
        x: x - 8 + (Math.random() - 0.5) * 14,
        y: groundY - 3 - Math.random() * 8,
        vx: -s.speed * (0.25 + Math.random() * 0.25),
        vy: -30 - Math.random() * 75,
        life: 0.4 + Math.random() * 0.25,
        maxLife: 0.65,
        size: 3 + Math.random() * 3.5,
        color,
      });
    }
  };

  const startGame = useCallback(() => {
    const s = simRef.current;
    s.phase = 'playing';
    s.wheelY = 0;
    s.wheelVy = 0;
    s.wheelAngle = 0;
    s.squash = 1;
    s.jumpsUsed = 0;
    s.speed = 340;
    s.distancePx = 0;
    s.bonusScore = 0;
    s.combo = 1;
    s.streak = 0;
    s.obstacles = [];
    s.collectibles = [];
    s.particles = [];
    s.popups = [];
    s.spawnTimer = 0.95;
    s.collectTimer = 0.55;
    setNewBest(false);
    setPhase('playing');
    setHud((prev) => ({
      ...prev,
      score: 0,
      distance: 0,
      mph: 18,
      combo: 1,
    }));
  }, []);

  const triggerJump = useCallback(() => {
    const s = simRef.current;
    if (s.phase === 'idle') {
      startGame();
      return;
    }
    if (s.phase === 'gameover') {
      if (performance.now() - s.gameOverAt > 360) {
        startGame();
      }
      return;
    }
    if (s.jumpsUsed < 2) {
      const isDouble = s.jumpsUsed === 1;
      s.wheelVy = isDouble ? 540 : 620;
      s.jumpsUsed += 1;
      s.squash = 1.18;
      const groundY = s.height * GROUND_Y_RATIO;
      const wheelX = s.width * WHEEL_X_RATIO;
      emitDust(
        wheelX,
        groundY - s.wheelY,
        isDouble ? 7 : 5,
        isDouble ? 'rgba(212, 148, 53, 0.5)' : 'rgba(92, 84, 73, 0.35)'
      );
    }
  }, [startGame]);

  const triggerDrop = useCallback(() => {
    const s = simRef.current;
    if (s.phase !== 'playing') return;
    if (s.wheelY > 2) {
      s.wheelVy = Math.min(s.wheelVy, -760);
    }
  }, []);

  // Keyboard support (Space / Up / W to jump, Down / S to drop)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
        const el = containerRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const inView = rect.top < window.innerHeight && rect.bottom > 0;
        if (inView || simRef.current.phase === 'playing') {
          e.preventDefault();
          triggerJump();
        }
      } else if (e.code === 'ArrowDown' || e.code === 'KeyS') {
        if (simRef.current.phase === 'playing') {
          e.preventDefault();
          triggerDrop();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [triggerJump, triggerDrop]);

  // Responsive canvas sizing + 60fps animation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    const wrapper = containerRef.current;
    if (!canvas || !wrapper) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(300, Math.floor(wrapper.clientWidth));
      const h = w < 540 ? 270 : 340;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      simRef.current.width = w;
      simRef.current.height = h;
    };

    resize();
    window.addEventListener('resize', resize);

    let rafId = 0;
    let lastTime = performance.now();
    let hudSyncAccum = 0;

    const drawWheel = (ctx: CanvasRenderingContext2D, x: number, y: number, angle: number, squash: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(2 - squash, squash);
      ctx.rotate(angle);

      // Outer aged rind
      ctx.beginPath();
      ctx.arc(0, 0, WHEEL_RADIUS, 0, Math.PI * 2);
      ctx.fillStyle = '#D99B38';
      ctx.fill();
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = '#1E1B16';
      ctx.stroke();

      // Inner Double Gloucester paste
      ctx.beginPath();
      ctx.arc(0, 0, WHEEL_RADIUS - 4.5, 0, Math.PI * 2);
      ctx.fillStyle = '#F2C15A';
      ctx.fill();

      // Subtle rind holes/spots so spin is super satisfying to watch
      ctx.fillStyle = '#DF9E38';
      const spots = [
        [7, -6, 3.2],
        [-8, -5, 2.5],
        [-5, 9, 3],
        [8, 7, 2.2],
      ];
      for (const [sx, sy, sr] of spots) {
        ctx.beginPath();
        ctx.arc(sx, sy, sr, 0, Math.PI * 2);
        ctx.fill();
      }

      // Highlight arc
      ctx.beginPath();
      ctx.arc(0, 0, WHEEL_RADIUS - 7, -Math.PI * 0.8, -Math.PI * 0.25);
      ctx.strokeStyle = 'rgba(255, 253, 248, 0.55)';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.restore();
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const s = simRef.current;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const dpr = canvas.width / s.width;
      const groundY = s.height * GROUND_Y_RATIO;
      const wheelX = s.width * WHEEL_X_RATIO;

      if (s.phase === 'playing') {
        // Accelerate smoothly from 340 up to ~820 px/s
        s.speed = Math.min(820, s.speed + dt * 11.5);
        s.distancePx += s.speed * dt;
        s.hillOffset = (s.hillOffset + s.speed * dt) % 160;
        s.wheelAngle += (s.speed * dt) / WHEEL_RADIUS;

        // Vertical jump physics
        s.wheelVy -= 1750 * dt;
        s.wheelY += s.wheelVy * dt;
        if (s.wheelY <= 0) {
          if (s.jumpsUsed > 0) {
            s.squash = 0.82;
            emitDust(wheelX, groundY, 4);
          }
          s.wheelY = 0;
          s.wheelVy = 0;
          s.jumpsUsed = 0;
        }
        s.squash += (1 - s.squash) * Math.min(1, dt * 14);

        // Occasional ground dust while rolling fast
        if (s.wheelY === 0 && Math.random() < dt * 16) {
          emitDust(wheelX, groundY, 1);
        }

        // Spawn obstacles
        s.spawnTimer -= dt;
        if (s.spawnTimer <= 0) {
          const roll = Math.random();
          const kind: Obstacle['kind'] = roll < 0.42 ? 'hay' : roll < 0.74 ? 'stone' : 'hurdle';
          const width = kind === 'hay' ? 36 : kind === 'stone' ? 42 : 24;
          const height = kind === 'hay' ? 32 : kind === 'stone' ? 24 : 48;
          s.obstacles.push({
            x: s.width + 40,
            kind,
            width,
            height,
            passed: false,
          });
          const minGap = Math.max(0.68, 1.32 - (s.speed - 340) / 880);
          s.spawnTimer = minGap + Math.random() * 0.55;
        }

        // Spawn floating bonus wedges / herbs
        s.collectTimer -= dt;
        if (s.collectTimer <= 0) {
          s.collectibles.push({
            x: s.width + 40,
            yOffset: 42 + Math.random() * 64,
            collected: false,
            phase: Math.random() * Math.PI * 2,
          });
          s.collectTimer = 1.05 + Math.random() * 1.1;
        }

        // Move & collide obstacles
        const wheelCenterY = groundY - WHEEL_RADIUS - s.wheelY;
        const hitR = WHEEL_RADIUS * 0.76;

        for (const ob of s.obstacles) {
          ob.x -= s.speed * dt;
          if (!ob.passed && ob.x + ob.width < wheelX - WHEEL_RADIUS) {
            ob.passed = true;
          }

          // Closest point on obstacle box to wheel center
          const rx = ob.x;
          const ry = groundY - ob.height;
          const closestX = Math.max(rx, Math.min(wheelX, rx + ob.width));
          const closestY = Math.max(ry, Math.min(wheelCenterY, groundY));
          const dx = wheelX - closestX;
          const dy = wheelCenterY - closestY;

          if (dx * dx + dy * dy < hitR * hitR) {
            s.phase = 'gameover';
            s.gameOverAt = performance.now();
            emitDust(wheelX, wheelCenterY + WHEEL_RADIUS * 0.5, 14, 'rgba(176, 78, 55, 0.55)');
            const finalScore = Math.floor(s.distancePx / 18) + s.bonusScore;
            if (finalScore > s.bestScore) {
              s.bestScore = finalScore;
              setNewBest(true);
              try {
                localStorage.setItem(BEST_SCORE_KEY, String(finalScore));
              } catch {
                // ignore storage errors
              }
            }
            setPhase('gameover');
            setHud({
              score: finalScore,
              distance: Math.floor(s.distancePx / 14),
              mph: Math.min(72, Math.round(18 + (s.speed - 340) * 0.11)),
              combo: s.combo,
              best: s.bestScore,
            });
            break;
          }
        }
        s.obstacles = s.obstacles.filter((o) => o.x + o.width > -40);

        // Move & collect bonuses
        for (const c of s.collectibles) {
          c.x -= s.speed * dt;
          c.phase += dt * 4;
          if (!c.collected) {
            const cy = groundY - c.yOffset + Math.sin(c.phase) * 5;
            const dx = wheelX - c.x;
            const dy = wheelCenterY - cy;
            if (dx * dx + dy * dy < (WHEEL_RADIUS + 16) * (WHEEL_RADIUS + 16)) {
              c.collected = true;
              s.streak += 1;
              s.combo = Math.min(4, 1 + Math.floor(s.streak / 2));
              const pts = 50 * s.combo;
              s.bonusScore += pts;
              s.popups.push({ x: c.x, y: cy - 12, text: `+${pts}`, life: 0.75 });
              emitDust(c.x, cy, 6, 'rgba(79, 107, 80, 0.55)');
            }
          }
        }
        s.collectibles = s.collectibles.filter((c) => !c.collected && c.x > -30);

        hudSyncAccum += dt;
        if (hudSyncAccum >= 0.08 && s.phase === 'playing') {
          hudSyncAccum = 0;
          const liveScore = Math.floor(s.distancePx / 18) + s.bonusScore;
          setHud((prev) => ({
            ...prev,
            score: liveScore,
            distance: Math.floor(s.distancePx / 14),
            mph: Math.min(72, Math.round(18 + (s.speed - 340) * 0.11)),
            combo: s.combo,
          }));
        }
      } else if (s.phase === 'idle') {
        s.wheelAngle += dt * 1.6;
        s.hillOffset = (s.hillOffset + 60 * dt) % 160;
      }

      // Update particles & popups even after gameover
      for (const p of s.particles) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 260 * dt;
        p.life -= dt;
      }
      s.particles = s.particles.filter((p) => p.life > 0);

      for (const pop of s.popups) {
        pop.y -= 36 * dt;
        pop.life -= dt;
      }
      s.popups = s.popups.filter((p) => p.life > 0);

      // --- RENDER ---
      ctx.save();
      ctx.scale(dpr, dpr);

      // Sky background (warm cream gradient)
      const skyGrad = ctx.createLinearGradient(0, 0, 0, s.height);
      skyGrad.addColorStop(0, '#FAF7F0');
      skyGrad.addColorStop(1, '#F1E9D8');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, s.width, s.height);

      // Distant parallax Cooper's Hill silhouette
      ctx.fillStyle = '#E8DFCC';
      ctx.beginPath();
      ctx.moveTo(0, groundY);
      for (let x = 0; x <= s.width + 40; x += 40) {
        const wave = Math.sin((x + s.hillOffset * 0.4) * 0.008) * 18;
        ctx.lineTo(x, groundY - 42 + wave);
      }
      ctx.lineTo(s.width, groundY);
      ctx.closePath();
      ctx.fill();

      // Meadow ground strip
      ctx.fillStyle = '#E2D6BD';
      ctx.fillRect(0, groundY, s.width, s.height - groundY);

      ctx.beginPath();
      ctx.moveTo(0, groundY);
      ctx.lineTo(s.width, groundY);
      ctx.strokeStyle = '#9D8C70';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Moving turf dashes for sensation of speed
      ctx.strokeStyle = '#C9B99B';
      ctx.lineWidth = 1.5;
      for (let x = -s.hillOffset; x < s.width + 40; x += 54) {
        ctx.beginPath();
        ctx.moveTo(x, groundY + 14);
        ctx.lineTo(x + 22, groundY + 14);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(x + 26, groundY + 28);
        ctx.lineTo(x + 40, groundY + 28);
        ctx.stroke();
      }

      // Draw collectibles (Golden milk drops / curd nuggets)
      for (const c of s.collectibles) {
        const cy = groundY - c.yOffset + Math.sin(c.phase) * 5;
        ctx.save();
        ctx.translate(c.x, cy);
        ctx.fillStyle = '#5C735B';
        ctx.beginPath();
        ctx.arc(0, 0, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFFDF8';
        ctx.lineWidth = 1.6;
        ctx.stroke();
        // Tiny golden wedge mark inside
        ctx.fillStyle = '#F6D889';
        ctx.beginPath();
        ctx.moveTo(-4, 3);
        ctx.lineTo(5, -2);
        ctx.lineTo(4, 4);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // Draw obstacles
      for (const ob of s.obstacles) {
        const ox = ob.x;
        const oy = groundY - ob.height;
        if (ob.kind === 'hay') {
          ctx.fillStyle = '#D9B86C';
          ctx.strokeStyle = '#7C6134';
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.roundRect(ox, oy, ob.width, ob.height, 6);
          ctx.fill();
          ctx.stroke();
          // Straw cross lines
          ctx.beginPath();
          ctx.moveTo(ox + 6, oy + 11);
          ctx.lineTo(ox + ob.width - 6, oy + 11);
          ctx.moveTo(ox + 6, oy + 21);
          ctx.lineTo(ox + ob.width - 6, oy + 21);
          ctx.strokeStyle = '#9D7B40';
          ctx.lineWidth = 1.2;
          ctx.stroke();
        } else if (ob.kind === 'stone') {
          ctx.fillStyle = '#9E9484';
          ctx.strokeStyle = '#5C5449';
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(ox, groundY);
          ctx.lineTo(ox + 8, oy + 4);
          ctx.lineTo(ox + ob.width * 0.62, oy);
          ctx.lineTo(ox + ob.width, groundY);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        } else {
          // Wooden hurdle
          ctx.fillStyle = '#8F6A42';
          ctx.strokeStyle = '#3B2D1F';
          ctx.lineWidth = 1.5;
          ctx.fillRect(ox + 7, oy, 10, ob.height);
          ctx.strokeRect(ox + 7, oy, 10, ob.height);
          ctx.fillStyle = '#B88954';
          ctx.fillRect(ox, oy + 8, ob.width, 8);
          ctx.strokeRect(ox, oy + 8, ob.width, 8);
          ctx.fillRect(ox, oy + 24, ob.width, 8);
          ctx.strokeRect(ox, oy + 24, ob.width, 8);
        }
      }

      // Shadow under wheel
      const shadowScale = Math.max(0.35, 1 - s.wheelY / 180);
      ctx.fillStyle = `rgba(30, 27, 22, ${0.18 * shadowScale})`;
      ctx.beginPath();
      ctx.ellipse(wheelX, groundY + 2, WHEEL_RADIUS * shadowScale, 5 * shadowScale, 0, 0, Math.PI * 2);
      ctx.fill();

      // Particles
      for (const p of s.particles) {
        ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Rolling Cheese Wheel
      drawWheel(ctx, wheelX, groundY - WHEEL_RADIUS - s.wheelY, s.wheelAngle, s.squash);

      // Floating score popups
      ctx.font = '600 13px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      for (const pop of s.popups) {
        ctx.globalAlpha = Math.min(1, pop.life * 1.4);
        ctx.fillStyle = '#4F6B50';
        ctx.fillText(pop.text, pop.x, pop.y);
      }
      ctx.globalAlpha = 1;

      ctx.restore();
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const getRank = (distance: number) => {
    if (distance >= 400) return 'Cooper’s Hill Legend';
    if (distance >= 220) return '70 mph Contender';
    if (distance >= 100) return 'Steady Wheel';
    return 'Tumbled at the Crest';
  };

  return (
    <section className="section" id="roll">
      <div className="container">
        <div className="section-header reveal">
          <span className="eyebrow">03 · Cooper’s Hill Arcade</span>
          <h2 className="section-title">Roll the Double Gloucester</h2>
          <p className="section-subtitle">
            Inspired by Gloucestershire’s 70 mph cheese-rolling race. Tap or press Space to jump and double-jump over obstacles, snag pasture herbs for multipliers, and chase a new record.
          </p>
        </div>

        <div className="roll-shell reveal">
          <div className="roll-hud">
            <div className="roll-stat">
              <span className="roll-stat-label">Score</span>
              <span className="roll-stat-val">{hud.score}</span>
            </div>
            <div className="roll-stat">
              <span className="roll-stat-label">Distance</span>
              <span className="roll-stat-val">{hud.distance} m</span>
            </div>
            <div className="roll-stat">
              <span className="roll-stat-label">Speed</span>
              <span className="roll-stat-val">{hud.mph} mph</span>
            </div>
            <div className="roll-stat">
              <span className="roll-stat-label">Streak</span>
              <span className="roll-stat-val">×{hud.combo}</span>
            </div>
            <div className="roll-stat">
              <span className="roll-stat-label">
                <Trophy size={11} style={{ verticalAlign: '-1px', marginRight: '3px' }} />
                Best
              </span>
              <span className="roll-stat-val">{hud.best}</span>
            </div>
          </div>

          <div
            ref={containerRef}
            className="roll-canvas-wrap"
            onPointerDown={(e) => {
              // Avoid double-triggering if clicking overlay button
              if ((e.target as HTMLElement).closest('button')) return;
              e.preventDefault();
              triggerJump();
            }}
          >
            <canvas ref={canvasRef} className="roll-canvas" />

            {phase === 'idle' && (
              <div className="roll-overlay">
                <span className="roll-overlay-kicker">Ready on the Crest</span>
                <h3>Outrun the Hill</h3>
                <p>Tap anywhere or press Space to jump. Tap mid-air for a double-jump.</p>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={(e) => {
                    e.currentTarget.blur();
                    startGame();
                  }}
                >
                  <Play size={15} />
                  <span>Start Roll</span>
                </button>
              </div>
            )}

            {phase === 'gameover' && (
              <div className="roll-overlay">
                <span className="roll-overlay-kicker">
                  {newBest ? '★ New High Score!' : getRank(hud.distance)}
                </span>
                <h3>{hud.score} pts · {hud.distance} m</h3>
                <p>Top speed reached: {hud.mph} mph down Cooper’s Hill.</p>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={(e) => {
                    e.currentTarget.blur();
                    startGame();
                  }}
                >
                  <RotateCcw size={15} />
                  <span>Roll Again</span>
                </button>
              </div>
            )}
          </div>

          <div className="roll-touch-controls">
            <button
              type="button"
              className="roll-touch-btn primary-touch"
              onPointerDown={(e) => {
                e.preventDefault();
                triggerJump();
              }}
            >
              <ArrowUp size={17} />
              <span>{phase === 'playing' ? 'Jump / Double-Jump' : 'Tap to Roll'}</span>
            </button>

            <button
              type="button"
              className="roll-touch-btn"
              onPointerDown={(e) => {
                e.preventDefault();
                triggerDrop();
              }}
              disabled={phase !== 'playing'}
            >
              <ArrowDown size={17} />
              <span>Fast Drop</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
