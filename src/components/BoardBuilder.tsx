import { useRef, useState } from 'react';
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from '@dnd-kit/core';
import { Plus, Sparkles, Shuffle, Wine, X } from 'lucide-react';
import {
  analyzeBoard,
  BOARD_CHEESES,
  BOARD_PAIRINGS,
  BOARD_SURFACES,
  type BoardItemOption,
  type BoardSurface,
} from '../data/cheeses';
import { CheeseGraphic } from './CheeseArt';

interface PlacedBoardItem {
  uid: string;
  item: BoardItemOption;
  x: number; // percentage 18-82
  y: number; // percentage 18-82
  tilt: number; // subtle -5 to +5 deg
}

const DEFAULT_SPOTS: Array<[number, number]> = [
  [25, 32],
  [50, 28],
  [75, 32],
  [25, 68],
  [50, 72],
  [75, 68],
  [38, 50],
  [62, 50],
];

const CURATED_BOARDS: Array<{ ids: string[] }> = [
  { ids: ['brie-de-meaux', 'roquefort', 'comte', 'honeycomb', 'figs'] },
  { ids: ['manchego', 'epoisses', 'stilton', 'quince', 'cornichons'] },
  { ids: ['burrata', 'parmigiano', 'chavignol', 'prosciutto', 'crostini'] },
  { ids: ['aged-gouda', 'brie-de-meaux', 'roquefort', 'apple', 'walnuts'] },
];

function TrayOptionItem({
  option,
  onQuickAdd,
}: {
  option: BoardItemOption;
  onQuickAdd: (option: BoardItemOption) => void;
}) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `tray-${option.kind}-${option.id}`,
    data: { type: 'tray', option },
  });

  return (
    <div
      ref={setNodeRef}
      className={`tray-item ${isDragging ? 'dragging' : ''}`}
      onClick={() => onQuickAdd(option)}
      {...listeners}
      {...attributes}
    >
      <CheeseGraphic shape={option.shape} size={40} />
      <div className="tray-item-info">
        <span className="tray-item-name">{option.name}</span>
        <span className="tray-item-meta">
          {option.kind === 'cheese'
            ? `${option.categoryLabel} · ${option.milk}`
            : `${option.categoryLabel} · pairing`}
        </span>
      </div>
      <button
        type="button"
        className="tray-add-btn"
        onPointerDown={(e) => e.stopPropagation()}
        onClick={(e) => {
          e.stopPropagation();
          onQuickAdd(option);
        }}
        aria-label={`Add ${option.name} to board`}
        title={`Add ${option.name}`}
      >
        <Plus size={15} strokeWidth={2.2} />
      </button>
    </div>
  );
}

function PlacedBoardNode({
  placed,
  onRemove,
}: {
  placed: PlacedBoardItem;
  onRemove: (uid: string) => void;
}) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `placed-${placed.uid}`,
    data: { type: 'placed', placed },
  });

  return (
    <div
      ref={setNodeRef}
      className="placed-cheese"
      style={{
        left: `${placed.x}%`,
        top: `${placed.y}%`,
        opacity: isDragging ? 0.3 : 1,
      }}
      {...listeners}
      {...attributes}
      title={placed.item.notes}
    >
      <div
        className="placed-cheese-visual"
        style={{ transform: `rotate(${placed.tilt}deg)` }}
      >
        <CheeseGraphic shape={placed.item.shape} size={70} />
      </div>
      <div className="placed-cheese-tag">
        <span>{placed.item.name}</span>
        <button
          type="button"
          className="placed-remove-btn"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation();
            onRemove(placed.uid);
          }}
          aria-label={`Remove ${placed.item.name}`}
        >
          <X size={12} strokeWidth={2.4} />
        </button>
      </div>
    </div>
  );
}

function PlatterDropZone({
  placed,
  surface,
  boardRef,
  onRemove,
}: {
  placed: PlacedBoardItem[];
  surface: BoardSurface;
  boardRef: React.RefObject<HTMLDivElement | null>;
  onRemove: (uid: string) => void;
}) {
  const { setNodeRef, isOver } = useDroppable({
    id: 'cheese-board',
  });

  return (
    <div
      ref={(node) => {
        setNodeRef(node);
        boardRef.current = node;
      }}
      className={`wooden-board surface-${surface} ${isOver ? 'over' : ''}`}
      aria-label="Virtual cheese and pairing board drop area"
    >
      {placed.length === 0 && (
        <div className="board-empty-state">
          <strong>Compose your tasting board</strong>
          <span>Drag or tap cheeses and pairings below, or hit Deal a Trio to start.</span>
        </div>
      )}

      {placed.map((entry) => (
        <PlacedBoardNode key={entry.uid} placed={entry} onRemove={onRemove} />
      ))}
    </div>
  );
}

export function BoardBuilder() {
  const [surface, setSurface] = useState<BoardSurface>('oak');
  const [trayTab, setTrayTab] = useState<'cheeses' | 'pairings'>('cheeses');
  const [presetIdx, setPresetIdx] = useState(0);
  const [placed, setPlaced] = useState<PlacedBoardItem[]>([
    { uid: 'init-1', item: BOARD_CHEESES[0], x: 28, y: 40, tilt: -3 },
    { uid: 'init-2', item: BOARD_CHEESES[4], x: 68, y: 38, tilt: 2 },
    { uid: 'init-3', item: BOARD_PAIRINGS[0], x: 48, y: 68, tilt: -2 },
  ]);
  const [activeOption, setActiveOption] = useState<BoardItemOption | null>(null);
  const boardRef = useRef<HTMLDivElement | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 6 },
    })
  );

  const clampPos = (x: number, y: number): [number, number] => [
    Math.min(82, Math.max(18, x)),
    Math.min(82, Math.max(18, y)),
  ];

  const handleQuickAdd = (option: BoardItemOption) => {
    let bestSpot = DEFAULT_SPOTS[0];
    let bestMinDist = -1;

    for (const candidate of DEFAULT_SPOTS) {
      const minDist =
        placed.length === 0
          ? 999
          : Math.min(
              ...placed.map((p) => Math.hypot(p.x - candidate[0], p.y - candidate[1]))
            );
      if (minDist > bestMinDist) {
        bestMinDist = minDist;
        bestSpot = candidate;
      }
    }

    const [x, y] = clampPos(bestSpot[0], bestSpot[1]);
    const tilt = Math.round((Math.random() - 0.5) * 8);
    setPlaced((prev) => [
      ...prev,
      {
        uid: `${option.id}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        item: option,
        x,
        y,
        tilt,
      },
    ]);
  };

  const handleDealBoard = () => {
    const allOptions: BoardItemOption[] = [...BOARD_CHEESES, ...BOARD_PAIRINGS];
    const preset = CURATED_BOARDS[presetIdx % CURATED_BOARDS.length];
    setPresetIdx((i) => i + 1);

    const spots: Array<[number, number]> = [
      [25, 33],
      [73, 33],
      [49, 46],
      [28, 71],
      [72, 71],
    ];

    const nextPlaced: PlacedBoardItem[] = [];
    preset.ids.forEach((id, idx) => {
      const found = allOptions.find((o) => o.id === id);
      if (!found) return;
      const [sx, sy] = spots[idx % spots.length];
      nextPlaced.push({
        uid: `deal-${id}-${Date.now()}-${idx}`,
        item: found,
        x: sx,
        y: sy,
        tilt: Math.round((Math.random() - 0.5) * 8),
      });
    });
    setPlaced(nextPlaced);
  };

  const handleRemove = (uid: string) => {
    setPlaced((prev) => prev.filter((p) => p.uid !== uid));
  };

  const handleDragStart = (event: DragStartEvent) => {
    window.getSelection()?.removeAllRanges();
    const data = event.active.data.current;
    if (data?.type === 'tray') {
      setActiveOption(data.option as BoardItemOption);
    } else if (data?.type === 'placed') {
      setActiveOption((data.placed as PlacedBoardItem).item);
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveOption(null);
    const { active, over, delta } = event;
    const data = active.data.current;
    const boardEl = boardRef.current;

    if (!data || !boardEl) return;

    const boardRect = boardEl.getBoundingClientRect();

    if (data.type === 'tray') {
      if (over?.id !== 'cheese-board') return;
      const translated = active.rect.current.translated;
      let x = 50;
      let y = 50;
      if (translated) {
        const centerX = translated.left + translated.width / 2;
        const centerY = translated.top + translated.height / 2;
        x = ((centerX - boardRect.left) / boardRect.width) * 100;
        y = ((centerY - boardRect.top) / boardRect.height) * 100;
      }
      const [clampedX, clampedY] = clampPos(x, y);
      const option = data.option as BoardItemOption;
      setPlaced((prev) => [
        ...prev,
        {
          uid: `${option.id}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          item: option,
          x: clampedX,
          y: clampedY,
          tilt: Math.round((Math.random() - 0.5) * 8),
        },
      ]);
    } else if (data.type === 'placed') {
      const entry = data.placed as PlacedBoardItem;
      const dxPct = (delta.x / boardRect.width) * 100;
      const dyPct = (delta.y / boardRect.height) * 100;
      const [clampedX, clampedY] = clampPos(entry.x + dxPct, entry.y + dyPct);
      setPlaced((prev) =>
        prev.map((p) => (p.uid === entry.uid ? { ...p, x: clampedX, y: clampedY } : p))
      );
    }
  };

  const analysis = analyzeBoard(placed.map((p) => p.item));
  const hasSoftOrFresh =
    analysis.categoriesPresent.includes('soft') || analysis.categoriesPresent.includes('fresh');
  const hasBlue = analysis.categoriesPresent.includes('blue');
  const hasHardOrSemi =
    analysis.categoriesPresent.includes('hard') || analysis.categoriesPresent.includes('semi-hard');

  const trayItems: BoardItemOption[] = trayTab === 'cheeses' ? BOARD_CHEESES : BOARD_PAIRINGS;

  return (
    <section className="section" id="board">
      <div className="container">
        <div className="section-header reveal">
          <span className="eyebrow">02 · Pairing &amp; Composition Studio</span>
          <h2 className="section-title">Build-a-Board</h2>
          <p className="section-subtitle">
            Mix cheeses with honeycomb, figs, walnuts, and charcuterie. Switch platters, spark classic flavor harmonies, and see what to pour alongside.
          </p>
        </div>

        <DndContext sensors={sensors} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
          <div className="board-workspace reveal">
            <aside className="cheese-tray">
              <div className="tray-tabs" role="tablist" aria-label="Board ingredient categories">
                <button
                  type="button"
                  role="tab"
                  aria-selected={trayTab === 'cheeses'}
                  className={`tray-tab-btn ${trayTab === 'cheeses' ? 'active' : ''}`}
                  onClick={() => setTrayTab('cheeses')}
                >
                  Cheeses ({BOARD_CHEESES.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={trayTab === 'pairings'}
                  className={`tray-tab-btn ${trayTab === 'pairings' ? 'active' : ''}`}
                  onClick={() => setTrayTab('pairings')}
                >
                  Pairings ({BOARD_PAIRINGS.length})
                </button>
              </div>

              <div className="tray-list">
                {trayItems.map((option) => (
                  <TrayOptionItem key={option.id} option={option} onQuickAdd={handleQuickAdd} />
                ))}
              </div>
            </aside>

            <div className="board-stage">
              <div className="board-toolbar">
                <div className="surface-pills" role="group" aria-label="Platter surface">
                  {BOARD_SURFACES.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      className={`surface-pill ${surface === s.id ? 'active' : ''}`}
                      onClick={() => setSurface(s.id)}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  className="deal-board-btn"
                  onClick={handleDealBoard}
                >
                  <Shuffle size={14} />
                  <span>Deal a Trio</span>
                </button>
              </div>

              <PlatterDropZone
                placed={placed}
                surface={surface}
                boardRef={boardRef}
                onRemove={handleRemove}
              />

              <div className="board-feedback-card">
                <div className="board-stats-row">
                  <div className="board-counts">
                    <div className="stat-chip">
                      <span className="stat-chip-val">{analysis.score}</span>
                      <span className="stat-chip-label">Board Score</span>
                    </div>
                    <div className="stat-chip">
                      <span className="stat-chip-val">{analysis.cheeseCount}</span>
                      <span className="stat-chip-label">
                        {analysis.cheeseCount === 1 ? 'Cheese' : 'Cheeses'}
                      </span>
                    </div>
                    <div className="stat-chip">
                      <span className="stat-chip-val">{analysis.pairingCount}</span>
                      <span className="stat-chip-label">
                        {analysis.pairingCount === 1 ? 'Pairing' : 'Pairings'}
                      </span>
                    </div>
                    <div className="stat-chip">
                      <span className="stat-chip-val">{analysis.milkCount}</span>
                      <span className="stat-chip-label">
                        {analysis.milkCount === 1 ? 'Milk' : 'Milks'}
                      </span>
                    </div>
                  </div>

                  <div className="balance-pills">
                    <span className={`balance-pill ${hasSoftOrFresh ? 'met' : ''}`}>
                      {hasSoftOrFresh ? '✓' : '○'} Soft
                    </span>
                    <span className={`balance-pill ${hasBlue ? 'met' : ''}`}>
                      {hasBlue ? '✓' : '○'} Blue
                    </span>
                    <span className={`balance-pill ${hasHardOrSemi ? 'met' : ''}`}>
                      {hasHardOrSemi ? '✓' : '○'} Hard
                    </span>
                    <span className={`balance-pill ${analysis.hasPairing ? 'met' : ''}`}>
                      {analysis.hasPairing ? '✓' : '○'} Pairing
                    </span>
                  </div>
                </div>

                {analysis.harmonies.length > 0 && (
                  <div className="harmonies-strip">
                    {analysis.harmonies.map((h) => (
                      <div key={h.title} className="harmony-chip" title={h.reason}>
                        <Sparkles size={12} />
                        <strong>{h.title}</strong>
                        <span className="harmony-reason">— {h.reason}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="board-advice">
                  <div className="board-advice-copy">
                    <div>
                      <strong>{analysis.vibeTitle}:</strong> {analysis.suggestion}
                    </div>
                    <div className="drink-match-line">
                      <Wine size={14} />
                      <span>Suggested pour: {analysis.drinkMatch}</span>
                    </div>
                  </div>
                  {placed.length > 0 && (
                    <button
                      type="button"
                      className="clear-board-btn"
                      onClick={() => setPlaced([])}
                    >
                      Clear board
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          <DragOverlay dropAnimation={null}>
            {activeOption ? (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  pointerEvents: 'none',
                  filter: 'drop-shadow(0 12px 18px rgba(30,27,22,0.22))',
                }}
              >
                <CheeseGraphic shape={activeOption.shape} size={70} />
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      </div>
    </section>
  );
}
