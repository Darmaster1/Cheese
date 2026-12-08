export interface TimelineMilestone {
  id: string;
  year: string;
  place: string;
  title: string;
  body: string;
  artifact: 'sieve' | 'jar' | 'amphora' | 'cave' | 'press' | 'factory' | 'wheel';
}

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    id: 'kujawy',
    year: 'c. 5500 BCE',
    place: 'Kujawy, Poland',
    title: 'Perforated Ceramic Sieves',
    body: 'Neolithic farmers discovered that storing milk in clay pots naturally soured and separated it. Archaeologists recovered terracotta vessels pierced with tiny holes—prehistoric cheese strainers still holding dairy lipid residues after seven millennia.',
    artifact: 'sieve',
  },
  {
    id: 'mesopotamia',
    year: 'c. 3000 BCE',
    place: 'Sumer & Ancient Egypt',
    title: 'Temple Friezes & Alabaster Jars',
    body: 'On the famous Dairy Frieze of Tell al-Ubaid, Sumerian priests strain and press curds into tall jars. Centuries later, sealed alabaster vessels buried inside the tomb of Ptahmes at Saqqara preserved traces of solid white sheep and goat cheese.',
    artifact: 'jar',
  },
  {
    id: 'rome',
    year: 'c. 60 CE',
    place: 'Roman Empire',
    title: 'The Roman Caseale',
    body: 'Every patrician villa maintained a dedicated cheesemaking room—the caseale—while Roman soldiers carried salted sheep’s cheese as compact field rations. Agronomist Columella wrote the first surviving technical manual on renneting, pressing, and smoke-curing.',
    artifact: 'amphora',
  },
  {
    id: 'monasteries',
    year: 'c. 1100 CE',
    place: 'European Abbeys & Caves',
    title: 'Monastic Terroir & Cave Aging',
    body: 'Cistercian and Benedictine monks turned dairy surpluses into durable regional icons—Roquefort in limestone fissures, Gruyère in alpine chalets, Époisses in damp stone cellars—codifying centuries of microbial mastery.',
    artifact: 'cave',
  },
  {
    id: 'harding',
    year: '1797',
    place: 'Somerset, England',
    title: 'Thermometers & Cheddarization',
    body: 'Joseph Harding replaced guesswork with hygiene, curd knives, and the mercury thermometer, establishing standardized “cheddaring” that spread from English farmhouses across the Atlantic and Antipodes.',
    artifact: 'press',
  },
  {
    id: 'oneida',
    year: '1851',
    place: 'Rome, New York',
    title: 'The First Cooperative Creamery',
    body: 'Dairy farmer Jesse Williams began pooling milk from neighboring farms into a central factory, birthing industrial cheesemaking—uniform wheels shipped by rail and steamship to growing cities.',
    artifact: 'factory',
  },
  {
    id: 'revival',
    year: 'Today',
    place: 'Global Micro-Creameries',
    title: 'The Artisanal & Raw-Milk Revival',
    body: 'Independent affineurs and pasture-based creameries are reclaiming single-herd milk, native cave cultures, and heritage breeds—treating every wheel like a vintage record of grass, season, and stone.',
    artifact: 'wheel',
  },
];
