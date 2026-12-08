export interface CheeseFact {
  id: number;
  category: string;
  stat: string;
  fact: string;
  detail: string;
}

export const SECRET_EASTER_EGG_FACT: CheeseFact = {
  id: 999,
  category: 'Secret Signal',
  stat: 'classified',
  fact: 'Hiiii srinidhi I see youu 😯',
  detail:
    'You found the hidden note tucked behind the aging racks. Now keep rolling—there is plenty more cheese lore below.',
};

export const CHEESE_FACTS: CheeseFact[] = [
  {
    id: 1,
    category: 'Rarity & Economics',
    stat: '~25 L milk / kg',
    fact: 'The world’s most expensive cheese is made from donkey milk.',
    detail:
      'Called Pule and produced in Serbia’s Zasavica nature reserve, it takes roughly 25 liters of Balkan donkey milk to make a single kilogram—which sells for over €1,000.',
  },
  {
    id: 2,
    category: 'Banking',
    stat: '300,000+ wheels',
    fact: 'An Italian bank accepts Parmigiano-Reggiano wheels as loan collateral.',
    detail:
      'Credito Emiliano keeps climate-controlled vaults holding hundreds of thousands of aging wheels so local cheesemakers can finance production while waiting up to 36 months for maturation.',
  },
  {
    id: 3,
    category: 'Microbiology',
    stat: '500+ years',
    fact: 'Roquefort’s blue veins were historically seeded using moldy rye bread.',
    detail:
      'Cheesemakers baked loaves of rye bread, left them in the damp Combalou caves of southern France for weeks, and dried the blue-dusted crumb into spores of Penicillium roqueforti.',
  },
  {
    id: 4,
    category: 'Archaeology',
    stat: '~5500 BCE',
    fact: 'Prehistoric Polish potters built specialized sieves just to separate curds from whey.',
    detail:
      'Perforated ceramic fragments excavated in Kujawy still hold milk-fat molecules in their pores, marking the earliest direct chemical evidence of cheesemaking.',
  },
  {
    id: 5,
    category: 'Physics & Sport',
    stat: 'Up to 70 mph',
    fact: 'A 9-pound wheel of Double Gloucester regularly outruns sprinters down a hill.',
    detail:
      'Every spring at Cooper’s Hill in Gloucestershire, competitors chase a rolling cheese down a 200-yard slope so steep that the wheel reaches speeds near 70 mph.',
  },
  {
    id: 6,
    category: 'Rind Ecology',
    stat: 'Acarus siro',
    fact: 'Tiny live cheese mites are intentionally brushed onto Mimolette to sculpt its rind.',
    detail:
      'As the mites nibble microscopic tunnels across the cannonball-shaped wheel, they aerate the paste and give aged Mimolette its signature dusty, moon-cratered crust.',
  },
  {
    id: 7,
    category: 'Quality Control',
    stat: 'Min. 12 months',
    fact: 'Every wheel of authentic Parmigiano-Reggiano must pass a silver-hammer tap test.',
    detail:
      'Consorzio inspectors strike each wheel across its rind and listen for hollow echoes caused by internal gas pockets; flawed wheels are stripped of their dotted rind markings.',
  },
  {
    id: 8,
    category: 'Alpine Botany',
    stat: '1,500+ m elevation',
    fact: 'Mountain cheeses taste noticeably different in July than they do in December.',
    detail:
      'Summer grazing on wild alpine herbs—including mountain thyme and yarrow—transfers volatile terpene compounds directly into the butterfat of Gruyère d’Alpage and Beaufort.',
  },
  {
    id: 9,
    category: 'Microbiology',
    stat: 'CO₂ pockets',
    fact: 'The holes in Swiss Emmental are actually bacterial exhalations.',
    detail:
      'During warm-room aging, Propionibacterium freudenreichii consumes lactic acid and releases tiny bubbles of carbon dioxide gas trapped inside the elastic curd.',
  },
  {
    id: 10,
    category: 'Thermal Chemistry',
    stat: 'pH & Whey',
    fact: 'Halloumi refuses to melt on a hot grill because its curds are poached in whey.',
    detail:
      'Cooking the pressed curd in hot whey before salting tightens and stabilizes its protein matrix, allowing slices to sear golden-brown without slumping into a puddle.',
  },
  {
    id: 11,
    category: 'Retail Crime',
    stat: '~4% shrinkage',
    fact: 'Cheese is consistently the single most shoplifted food item in the world.',
    detail:
      'High value per ounce and easy resale make aged cheddar and Parmigiano prime targets—prompting some supermarkets to fit blocks with electronic security tags.',
  },
  {
    id: 12,
    category: 'Digestive Science',
    stat: '<0.1% lactose',
    fact: 'Many lactose-intolerant people can eat 24-month Parmigiano without trouble.',
    detail:
      'Most lactose drains away in the whey on day one, and starter bacteria ferment almost every remaining trace into lactic acid during the first few weeks of aging.',
  },
  {
    id: 13,
    category: 'Spaceflight',
    stat: 'Dec 2010',
    fact: 'A secret wheel of Wisconsin-made Le Brouère cheese orbited Earth on SpaceX Dragon.',
    detail:
      'As a tribute to Monty Python’s Cheese Shop sketch, SpaceX tucked an unannounced wheel inside a bolted canister for the spacecraft’s maiden orbital test flight.',
  },
  {
    id: 14,
    category: 'Craft Terminology',
    stat: '16th century',
    fact: '“Cheddaring” is a physical verb, not just a town in Somerset.',
    detail:
      'To make true Cheddar, cheesemakers slice slabs of fresh curd, stack them, and repeatedly turn them by hand so gravity squeezes out moisture and builds a fibrous texture.',
  },
  {
    id: 15,
    category: 'Ancient Rations',
    stat: '27 g / day',
    fact: 'Roman legionaries marched across Europe fueled by salted sheep’s cheese.',
    detail:
      'Alongside hardtack bread, olive oil, and sour wine vinegar, dense aged caseus provided portable protein and salt that survived weeks in a soldier’s pack.',
  },
  {
    id: 16,
    category: 'Royal History',
    stat: '1,235 lbs',
    fact: 'Queen Victoria was gifted a half-ton wheel of Cheddar for her 1840 wedding.',
    detail:
      'Dairy farmers in West Pennard pooled milk from 780 cows to press a monumental 9-foot-circumference wheel—though they promptly exhibited it on tour before delivering it.',
  },
  {
    id: 17,
    category: 'Naval History',
    stat: '1841 battle',
    fact: 'An Uruguayan naval captain once fired rounds of stale Edam cheese as cannonballs.',
    detail:
      'Running low on iron shot against Argentine forces, Commodore John Coe allegedly loaded hardened spherical Dutch cheeses into his cannons, shattering enemy rigging.',
  },
  {
    id: 18,
    category: 'Color Chemistry',
    stat: 'Bixa orellana',
    fact: 'Bright orange cheddar gets its hue from a tropical Amazonian tree seed.',
    detail:
      'English cheesemakers originally added marigold petals or carrot juice to mimic rich spring-grass butterfat; today, annatto seed extract gives Red Leicester and cheddar their sunset tint.',
  },
  {
    id: 19,
    category: 'Sensory Science',
    stat: 'Tyrosine crystals',
    fact: 'The crunchy specks inside aged Gouda and Comté are not salt—they’re amino acids.',
    detail:
      'Over months of aging, enzymes break milk proteins down into tyrosine, which crystallizes into crisp, savory mineral flecks across the paste.',
  },
  {
    id: 20,
    category: 'Legal Protection',
    stat: '1411 charter',
    fact: 'Roquefort became the world’s first legally protected cheese more than 600 years ago.',
    detail:
      'King Charles VI of France granted the villagers of Roquefort-sur-Soulzon a royal monopoly to age sheep’s-milk blue cheese exclusively in their natural caves.',
  },
  {
    id: 21,
    category: 'Botanical Rennet',
    stat: 'Cynara cardunculus',
    fact: 'Portuguese Serra da Estrela cheese is coagulated with wild thistle flowers instead of animal rennet.',
    detail:
      'Proteases inside dried purple cardoon blossoms curdle raw sheep’s milk into a spoonable custard with an unmistakable floral-herbal edge.',
  },
  {
    id: 22,
    category: 'White House Lore',
    stat: '1,400 lbs',
    fact: 'Andrew Jackson once hosted a public White House reception to eat a 1,400-pound cheddar.',
    detail:
      'After letting the giant wheel sit in the foyer for over a year, Jackson invited the public in 1837—thousands of citizens demolished it in two hours, leaving carpets smelling for weeks.',
  },
  {
    id: 23,
    category: 'Acoustics',
    stat: '2019 study',
    fact: 'Wheels of Emmental exposed to hip-hop music developed a measurably fruitier flavor.',
    detail:
      'Swiss researchers and cheesemakers in Burgdorf played constant low-frequency beats by A Tribe Called Quest to aging wheels, noting subtle shifts in aroma compared to quiet controls.',
  },
  {
    id: 24,
    category: 'Squeak Physics',
    stat: 'Fresh curds',
    fact: 'Fresh cheddar curds squeak against your teeth because their protein lattice is still springy.',
    detail:
      'Elastic calcium-linked casein strands vibrate when bitten; within days, acid and aging break those bonds down and the squeak disappears forever.',
  },
  {
    id: 25,
    category: 'Alpine Scale',
    stat: '400+ L milk',
    fact: 'A single wheel of Gruyère uses the daily milk output of roughly two dozen cows.',
    detail:
      'Around 400 liters of raw milk are heated in a massive copper vat to yield one 35-kilogram wheel.',
  },
  {
    id: 26,
    category: 'Smoked Tradition',
    stat: 'Spruce & Juniper',
    fact: 'Polish Oscypek is pressed in carved wooden spindle molds and smoked over mountain pine.',
    detail:
      'Shepherds in the Tatra Mountains shape salted sheep curds by hand into embossed spindles, then cure them for days in the rafters of smoky wooden huts.',
  },
  {
    id: 27,
    category: 'Fossil Record',
    stat: '3,200 years old',
    fact: 'Archaeologists found the oldest intact solid cheese inside an Egyptian tomb in 2018.',
    detail:
      'Proteomic analysis of a solidified white mass discovered in the tomb of Ptahmes at Saqqara revealed fermented sheep and goat milk proteins—dating to the 13th century BCE.',
  },
  {
    id: 28,
    category: 'Norwegian Caramel',
    stat: 'Whey reduction',
    fact: 'Norwegian Brunost isn’t technically cheese—it’s caramelized whey fudge.',
    detail:
      'Cheesemakers boil leftover whey and cream for hours until the milk sugars Maillard-brown into a sweet, salty brown block sliced paper-thin onto waffles.',
  },
  {
    id: 29,
    category: 'Ash & Rind',
    stat: 'Charred vine',
    fact: 'The black stripe down the middle of Morbier began as an accidental layer of hearth soot.',
    detail:
      'Jura farmers who lacked enough morning milk to fill a mold dusted the half-wheel with charcoal ash to protect it from insects before pouring the evening curd on top.',
  },
  {
    id: 30,
    category: 'Microbial Rivalry',
    stat: 'Brevibacterium linens',
    fact: 'The bacteria behind pungent washed-rind cheeses is a cousin of foot-odor microbes.',
    detail:
      'Brevibacterium linens thrives in salty, brined conditions on Limburger and Époisses, creating fiery aromas that mask an unexpectedly mild, silky interior.',
  },
  {
    id: 31,
    category: 'Ice & Snow',
    stat: '50+ years',
    fact: 'An Arctic expedition’s forgotten crate of cheddar was found still recognizable decades later.',
    detail:
      'Sub-zero Antarctic and Arctic dry air acted as a natural deep-freeze on early polar rations, preserving butter and pressed cheeses left behind in supply huts.',
  },
  {
    id: 32,
    category: 'Vocabulary',
    stat: 'Turophile',
    fact: 'A devoted lover of cheese is officially called a “turophile.”',
    detail:
      'Coined from the ancient Greek tyros (cheese) and philos (loving), the word entered English print in the early 20th century.',
  },
];
