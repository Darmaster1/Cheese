export type CheeseCategory = 'soft' | 'blue' | 'hard' | 'semi-hard' | 'fresh';
export type MilkType = 'cow' | 'goat' | 'sheep' | 'buffalo';
export type PairingCategory = 'sweet' | 'fruit' | 'crunch' | 'brine' | 'savory' | 'vehicle';
export type BoardSurface = 'oak' | 'slate' | 'marble';

export interface CheeseOption {
  kind: 'cheese';
  id: string;
  name: string;
  origin: string;
  category: CheeseCategory;
  categoryLabel: string;
  milk: MilkType;
  notes: string;
  shape:
    | 'brie-wedge'
    | 'blue-wedge'
    | 'alpine-wedge'
    | 'goat-log'
    | 'manchego-slice'
    | 'grana-shard'
    | 'burrata-round'
    | 'washed-round'
    | 'gouda-wedge'
    | 'stilton-wedge';
}

export interface PairingOption {
  kind: 'pairing';
  id: string;
  name: string;
  category: PairingCategory;
  categoryLabel: string;
  notes: string;
  shape:
    | 'honeycomb'
    | 'figs'
    | 'walnuts'
    | 'quince'
    | 'cornichons'
    | 'crostini'
    | 'apple'
    | 'prosciutto';
}

export type BoardItemOption = CheeseOption | PairingOption;

export const BOARD_SURFACES: Array<{ id: BoardSurface; label: string }> = [
  { id: 'oak', label: 'Aged Oak' },
  { id: 'slate', label: 'Charcoal Slate' },
  { id: 'marble', label: 'Carrara Marble' },
];

export const BOARD_CHEESES: CheeseOption[] = [
  {
    kind: 'cheese',
    id: 'brie-de-meaux',
    name: 'Brie de Meaux',
    origin: 'Île-de-France',
    category: 'soft',
    categoryLabel: 'Soft / Bloomy',
    milk: 'cow',
    notes: 'Warm butter, button mushroom, velvety white rind',
    shape: 'brie-wedge',
  },
  {
    kind: 'cheese',
    id: 'epoisses',
    name: 'Époisses',
    origin: 'Burgundy',
    category: 'soft',
    categoryLabel: 'Soft / Washed',
    milk: 'cow',
    notes: 'Marc de Bourgogne-washed, custardy, savory depth',
    shape: 'washed-round',
  },
  {
    kind: 'cheese',
    id: 'roquefort',
    name: 'Roquefort',
    origin: 'Aveyron',
    category: 'blue',
    categoryLabel: 'Blue',
    milk: 'sheep',
    notes: 'Salty, peppery, emerald-blue veins in rich sheep paste',
    shape: 'blue-wedge',
  },
  {
    kind: 'cheese',
    id: 'stilton',
    name: 'Colston Bassett Stilton',
    origin: 'Nottinghamshire',
    category: 'blue',
    categoryLabel: 'Blue',
    milk: 'cow',
    notes: 'Fudge-like texture, dark chocolate & mellow mineral spice',
    shape: 'stilton-wedge',
  },
  {
    kind: 'cheese',
    id: 'comte',
    name: 'Comté 18-Month',
    origin: 'Jura Mountains',
    category: 'hard',
    categoryLabel: 'Hard / Alpine',
    milk: 'cow',
    notes: 'Browned butter, roasted hazelnut, subtle tyrosine crunch',
    shape: 'alpine-wedge',
  },
  {
    kind: 'cheese',
    id: 'parmigiano',
    name: 'Parmigiano-Reggiano',
    origin: 'Emilia-Romagna',
    category: 'hard',
    categoryLabel: 'Hard / Grana',
    milk: 'cow',
    notes: '24-month aged, crystalline snap, intense umami broth',
    shape: 'grana-shard',
  },
  {
    kind: 'cheese',
    id: 'manchego',
    name: 'Manchego Curado',
    origin: 'La Mancha',
    category: 'semi-hard',
    categoryLabel: 'Semi-Hard',
    milk: 'sheep',
    notes: 'Firm, lanolin richness, toasted almond finish',
    shape: 'manchego-slice',
  },
  {
    kind: 'cheese',
    id: 'aged-gouda',
    name: 'Beemster XO Gouda',
    origin: 'North Holland',
    category: 'semi-hard',
    categoryLabel: 'Semi-Hard',
    milk: 'cow',
    notes: 'Butterscotch caramel, crystalline crunch, warm amber paste',
    shape: 'gouda-wedge',
  },
  {
    kind: 'cheese',
    id: 'chavignol',
    name: 'Crottin de Chavignol',
    origin: 'Loire Valley',
    category: 'fresh',
    categoryLabel: 'Goat / Bloomy',
    milk: 'goat',
    notes: 'Bright citrus tang, chalky center, nutty wrinkled rind',
    shape: 'goat-log',
  },
  {
    kind: 'cheese',
    id: 'burrata',
    name: 'Burrata Pugliese',
    origin: 'Puglia',
    category: 'fresh',
    categoryLabel: 'Fresh',
    milk: 'buffalo',
    notes: 'Delicate mozzarella pouch, sweet stracciatella cream',
    shape: 'burrata-round',
  },
];

export const BOARD_PAIRINGS: PairingOption[] = [
  {
    kind: 'pairing',
    id: 'honeycomb',
    name: 'Wildflower Honeycomb',
    category: 'sweet',
    categoryLabel: 'Sweet',
    notes: 'Floral nectar that tames sharp blue & salty aged rinds',
    shape: 'honeycomb',
  },
  {
    kind: 'pairing',
    id: 'figs',
    name: 'Black Mission Figs',
    category: 'fruit',
    categoryLabel: 'Fruit',
    notes: 'Jammy seeds and honeyed skin for soft bloomy cheeses',
    shape: 'figs',
  },
  {
    kind: 'pairing',
    id: 'walnuts',
    name: 'Toasted Walnuts',
    category: 'crunch',
    categoryLabel: 'Crunch',
    notes: 'Tannic snap that echoes alpine and goat cheese',
    shape: 'walnuts',
  },
  {
    kind: 'pairing',
    id: 'quince',
    name: 'Quince Paste',
    category: 'sweet',
    categoryLabel: 'Sweet',
    notes: 'Ruby membrillo—the classic Spanish foil for Manchego',
    shape: 'quince',
  },
  {
    kind: 'pairing',
    id: 'cornichons',
    name: 'Cornichons',
    category: 'brine',
    categoryLabel: 'Brine',
    notes: 'Vinegar tang that cuts through rich washed-rind paste',
    shape: 'cornichons',
  },
  {
    kind: 'pairing',
    id: 'crostini',
    name: 'Sourdough Crostini',
    category: 'vehicle',
    categoryLabel: 'Crisp',
    notes: 'Lightly charred crunch for molten Brie or Époisses',
    shape: 'crostini',
  },
  {
    kind: 'pairing',
    id: 'apple',
    name: 'Honeycrisp Apple',
    category: 'fruit',
    categoryLabel: 'Fruit',
    notes: 'Crisp acidity that lifts nutty Gouda and Comté',
    shape: 'apple',
  },
  {
    kind: 'pairing',
    id: 'prosciutto',
    name: 'Prosciutto di Parma',
    category: 'savory',
    categoryLabel: 'Charcuterie',
    notes: 'Silky cured pork for Burrata, Parmigiano, or figs',
    shape: 'prosciutto',
  },
];

export interface HarmonyMatch {
  title: string;
  reason: string;
}

export interface BoardAnalysis {
  cheeseCount: number;
  pairingCount: number;
  milkCount: number;
  categoriesPresent: CheeseCategory[];
  hasPairing: boolean;
  isBalanced: boolean;
  score: number;
  vibeTitle: string;
  suggestion: string;
  harmonies: HarmonyMatch[];
  drinkMatch: string;
}

const HARMONY_RULES: Array<{
  a: string[];
  b: string[];
  title: string;
  reason: string;
}> = [
  {
    a: ['roquefort', 'stilton'],
    b: ['honeycomb'],
    title: 'Blue + Honeycomb',
    reason: 'Floral sweetness melts right into peppery blue veins.',
  },
  {
    a: ['manchego'],
    b: ['quince'],
    title: 'Manchego + Membrillo',
    reason: 'Spain’s iconic sweet-and-lanolin afternoon duo.',
  },
  {
    a: ['comte', 'chavignol'],
    b: ['walnuts'],
    title: 'Alpine / Goat + Walnuts',
    reason: 'Roasted nut tannins amplify browned-butter complexity.',
  },
  {
    a: ['brie-de-meaux', 'epoisses'],
    b: ['figs', 'apple'],
    title: 'Creamy + Orchard Fruit',
    reason: 'Bright fruit pectin lifts lush, buttery paste.',
  },
  {
    a: ['burrata', 'parmigiano'],
    b: ['prosciutto'],
    title: 'Emilia / Puglia + Prosciutto',
    reason: 'Delicate cured umami meets sweet dairy or 24-month crystals.',
  },
  {
    a: ['epoisses', 'comte', 'aged-gouda'],
    b: ['cornichons'],
    title: 'Rich Paste + Cornichons',
    reason: 'Sharp vinegar crunch resets the palate between bites.',
  },
  {
    a: ['aged-gouda', 'comte'],
    b: ['apple'],
    title: 'Aged Wheel + Crisp Apple',
    reason: 'Caramelized crystals sing next to cool orchard acidity.',
  },
  {
    a: ['brie-de-meaux', 'epoisses', 'burrata'],
    b: ['crostini'],
    title: 'Spoonable + Sourdough',
    reason: 'Sturdy blistered crust built for molten cheese.',
  },
];

export function analyzeBoard(items: BoardItemOption[]): BoardAnalysis {
  const cheeses = items.filter((i): i is CheeseOption => i.kind === 'cheese');
  const pairings = items.filter((i): i is PairingOption => i.kind === 'pairing');
  const ids = new Set(items.map((i) => i.id));

  if (items.length === 0) {
    return {
      cheeseCount: 0,
      pairingCount: 0,
      milkCount: 0,
      categoriesPresent: [],
      hasPairing: false,
      isBalanced: false,
      score: 0,
      vibeTitle: 'Blank Slate',
      suggestion: 'Drag cheeses and pairings onto the board—or tap Deal a Trio for instant inspiration.',
      harmonies: [],
      drinkMatch: 'Add cheeses to reveal a pairing pour.',
    };
  }

  const categories = Array.from(new Set(cheeses.map((i) => i.category)));
  const milks = new Set(cheeses.map((i) => i.milk));

  const hasSoft = categories.includes('soft') || categories.includes('fresh');
  const hasBlue = categories.includes('blue');
  const hasHard = categories.includes('hard') || categories.includes('semi-hard');

  const harmonies: HarmonyMatch[] = [];
  for (const rule of HARMONY_RULES) {
    const hasA = rule.a.some((id) => ids.has(id));
    const hasB = rule.b.some((id) => ids.has(id));
    if (hasA && hasB) {
      harmonies.push({ title: rule.title, reason: rule.reason });
    }
  }

  const missingParts: string[] = [];
  if (!hasSoft) missingParts.push('a soft or fresh cheese');
  if (!hasBlue) missingParts.push('something blue');
  if (!hasHard) missingParts.push('a hard or semi-hard aged cheese');

  // Compute score (0-100)
  let score = 0;
  if (hasSoft) score += 22;
  if (hasBlue) score += 22;
  if (hasHard) score += 22;
  score += Math.min(2, milks.size) * 7;
  score += Math.min(2, pairings.length) * 6;
  score += Math.min(2, harmonies.length) * 5;
  score = Math.min(100, score);

  let suggestion = '';
  let vibeTitle = '';
  let isBalanced = false;

  if (cheeses.length === 0) {
    vibeTitle = 'All Garnish, No Cheese';
    suggestion = 'Great accompaniments—now drop at least one cheese in the center.';
  } else if (cheeses.length < 3) {
    vibeTitle = cheeses.length === 1 ? 'Solo Tasting' : 'Opening Duo';
    if (missingParts.length > 0) {
      suggestion = `You still need ${missingParts.join(' and ')}${pairings.length === 0 ? ', plus a sweet or crunchy pairing' : ''}.`;
    } else {
      suggestion = 'Add a pairing from the Pairings tab to spark a flavor harmony.';
    }
  } else if (missingParts.length > 0) {
    vibeTitle = 'Needs Contrast';
    suggestion =
      missingParts.length === 1
        ? `Almost balanced—add ${missingParts[0]} to complete the texture spectrum.`
        : `You need ${missingParts[0]} and ${missingParts[1]}.`;
  } else if (milks.size < 2) {
    vibeTitle = 'Single-Herd Lineup';
    suggestion = `Every cheese is ${Array.from(milks)[0]}’s milk—swap in goat or sheep’s milk for brightness.`;
  } else if (pairings.length === 0) {
    vibeTitle = 'Purist Cheese Flight';
    suggestion = 'Textures and milks are spot on! Switch to the Pairings tab and drop honeycomb, figs, or walnuts.';
    isBalanced = true;
  } else {
    isBalanced = true;
    if (harmonies.length >= 2) {
      vibeTitle = 'Fromager’s Masterpiece';
      suggestion = 'Every texture, multiple milks, and multiple classic flavor sparks locked in.';
    } else {
      vibeTitle = 'Balanced Composition';
      suggestion = 'Creamy richness, aged crystals, sharp blue, and well-chosen accompaniments.';
    }
  }

  let drinkMatch = 'Dry sparkling Crémant or crisp cider';
  if (hasBlue && ids.has('honeycomb')) {
    drinkMatch = 'Chilled Sauternes, late-harvest Riesling, or Tawny Port';
  } else if (ids.has('manchego') && ids.has('quince')) {
    drinkMatch = 'Oloroso Sherry or medium-bodied Rioja Crianza';
  } else if (ids.has('comte') || ids.has('epoisses')) {
    drinkMatch = 'Mineral Jura Chardonnay or dry Normandy Cidre';
  } else if (ids.has('burrata') || ids.has('parmigiano')) {
    drinkMatch = 'Chilled Lambrusco or crisp Franciacorta';
  } else if (ids.has('chavignol')) {
    drinkMatch = 'Zesty Sancerre (Loire Sauvignon Blanc)';
  }

  return {
    cheeseCount: cheeses.length,
    pairingCount: pairings.length,
    milkCount: milks.size,
    categoriesPresent: categories,
    hasPairing: pairings.length > 0,
    isBalanced,
    score,
    vibeTitle,
    suggestion,
    harmonies,
    drinkMatch,
  };
}
