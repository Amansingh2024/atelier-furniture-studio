export type FurnitureCategory = 'All' | 'Seating' | 'Tables' | 'Dining';

export interface FurnitureSwatch {
  name: string;
  hex: string;
  image: string;
  materialNote: string;
}

export interface FurniturePiece {
  id: string;
  name: string;
  collection: string;
  category: Exclude<FurnitureCategory, 'All'>;
  dimensions: string;
  materials: string;
  leadTime: string;
  designer: string;
  editionNote: string;
  description: string;
  detailImage: string;
  swatches: FurnitureSwatch[];
}

export const FURNITURE_PIECES: FurniturePiece[] = [
  {
    id: 'kanso-lounge-chair',
    name: 'Kanso Lounge Chair',
    collection: 'Edition 01 · Sculpted Seating',
    category: 'Seating',
    dimensions: 'W 78 × D 84 × H 72 cm · Seat H 39 cm',
    materials: 'Steam-bent European hardwood, virgin wool bouclé',
    leadTime: '6–8 weeks · Made to order',
    designer: 'Kenji Takahashi & Atelier Studio',
    editionNote: 'Numbered brass plate beneath frame',
    description:
      'Low-slung architectural repose anchored by a continuous steam-bent timber ribbon. Plush cushions float within the sculpted cradle for effortless lumbar poise.',
    detailImage: '/images/approach-thumb.jpg',
    swatches: [
      {
        name: 'Chalk Bouclé / Smoked Oak',
        hex: '#EBE6DC',
        image: '/images/piece-kanso-chair.jpg',
        materialNote: 'Unbleached Belgian bouclé over kiln-smoked oak',
      },
      {
        name: 'Sage Bouclé / White Oak',
        hex: '#98A694',
        image: '/images/variants/kanso-sage-oak.jpg',
        materialNote: 'Mineral-dyed sage wool on oiled white oak',
      },
      {
        name: 'Charcoal Wool / Ebonized Ash',
        hex: '#3A3B3E',
        image: '/images/variants/kanso-charcoal-ash.jpg',
        materialNote: 'Dense slate bouclé paired with hand-ebonized ash',
      },
    ],
  },
  {
    id: 'sora-modular-sofa',
    name: 'Sora Modular Sofa',
    collection: 'Edition 02 · Living Architecture',
    category: 'Seating',
    dimensions: 'W 256 × D 104 × H 74 cm · Seat H 41 cm',
    materials: 'Kiln-dried timber plinth, heavyweight Belgian textile',
    leadTime: '8–10 weeks · White-glove delivery',
    designer: 'Elena Rossi · Milan Studio',
    editionNote: 'Modular concealed brass locking brackets',
    description:
      'A sweeping arc of tailored upholstery suspended over a recessed timber plinth. Designed to anchor open gallery living spaces without visual weight.',
    detailImage: '/images/story-bg.jpg',
    swatches: [
      {
        name: 'Oatmeal Linen / Walnut',
        hex: '#C8B9A3',
        image: '/images/piece-sora-sofa.jpg',
        materialNote: 'Raw Belgian flax weave over American walnut',
      },
      {
        name: 'Warm Chalk / Pale Oak',
        hex: '#EDE9E0',
        image: '/images/variants/sora-chalk-oak.jpg',
        materialNote: 'Chalk brushed wool over bleached European oak',
      },
      {
        name: 'Moss Mohair / Smoked Oak',
        hex: '#58644E',
        image: '/images/variants/sora-moss-oak.jpg',
        materialNote: 'Velvet-pile botanical moss mohair on dark oak',
      },
    ],
  },
  {
    id: 'monolith-travertine-table',
    name: 'Monolith Travertine Table',
    collection: 'Edition 03 · Mineral Forms',
    category: 'Tables',
    dimensions: 'W 145 × D 76 × H 33 cm',
    materials: 'Solid honed Italian limestone, hand-carved fluted columns',
    leadTime: '5–7 weeks · Quarried in Tivoli',
    designer: 'Atelier Material Lab',
    editionNote: 'Each slab carries unique mineral veining',
    description:
      'Carved from open-pore stone and honed to a velvety matte surface. Twin fluted cylindrical piers support a gently bevelled monolithic slab.',
    detailImage: '/images/story-thumb.jpg',
    swatches: [
      {
        name: 'Honed Ivory Travertine',
        hex: '#DFD6C7',
        image: '/images/piece-monolith-table.jpg',
        materialNote: 'Classic Tivoli ivory travertine, open-pore matte',
      },
      {
        name: 'Warm Sand Ochre Stone',
        hex: '#C6986C',
        image: '/images/variants/monolith-sand.jpg',
        materialNote: 'Sun-baked Roman sandstone with ochre strata',
      },
      {
        name: 'Pietra Grey Honed',
        hex: '#6A6B6A',
        image: '/images/variants/monolith-grey.jpg',
        materialNote: 'Architectural charcoal limestone, matte honed',
      },
    ],
  },
  {
    id: 'vespera-dining-chair',
    name: 'Vespera Dining Chair',
    collection: 'Edition 04 · Joinery Series',
    category: 'Dining',
    dimensions: 'W 54 × D 51 × H 77 cm · Seat H 46 cm',
    materials: 'FSC-certified solid timber, vegetable-tanned saddle hide',
    leadTime: '4–6 weeks · Ships assembled',
    designer: 'Lukas Lindqvist · Copenhagen',
    editionNote: 'Finger-jointed crescent backrest',
    description:
      'A quiet study in tactile balance: a hand-shaped crescent crest rail flows seamlessly into tapered legs via concealed mortise-and-tenon joinery.',
    detailImage: '/images/team-thumb.jpg',
    swatches: [
      {
        name: 'Natural Oak / Cognac Hide',
        hex: '#A8673A',
        image: '/images/piece-vespera-chair.jpg',
        materialNote: 'Oiled white oak with Tuscan cognac leather',
      },
      {
        name: 'Bleached Ash / Olive Hide',
        hex: '#848E7A',
        image: '/images/variants/vespera-sage-ash.jpg',
        materialNote: 'Soap-treated pale ash with sage-olive saddle hide',
      },
      {
        name: 'Smoked Oak / Espresso Hide',
        hex: '#46352B',
        image: '/images/variants/vespera-espresso-oak.jpg',
        materialNote: 'Deep roasted oak with dark espresso hide',
      },
    ],
  },
  {
    id: 'atelier-gallery-lounge',
    name: 'Atelier Limestone Lounge',
    collection: 'Edition 05 · Collector Series',
    category: 'Seating',
    dimensions: 'W 84 × D 88 × H 75 cm · Seat H 38 cm',
    materials: 'Hardwood internal armature, hand-tufted raw wool bouclé',
    leadTime: '8 weeks · Signed studio edition',
    designer: 'Atelier Studio',
    editionNote: 'Limited seasonal batch of 40 pieces',
    description:
      'Conceived for contemplative corners and sunlit galleries, the Atelier Lounge pairs enveloping organic curvature with whisper-quiet proportions.',
    detailImage: '/images/technology-thumb.jpg',
    swatches: [
      {
        name: 'Gallery Ivory Bouclé',
        hex: '#EAE6DD',
        image: '/images/approach-bg.jpg',
        materialNote: 'Soft chalk-ivory virgin wool bouclé',
      },
      {
        name: 'Terracotta Clay Wool',
        hex: '#B86E52',
        image: '/images/variants/atelier-terracotta.jpg',
        materialNote: 'Earth-pigmented Sienna terracotta bouclé',
      },
    ],
  },
  {
    id: 'arcadia-dining-table',
    name: 'Arcadia Dining Table',
    collection: 'Edition 06 · Gathering Forms',
    category: 'Tables',
    dimensions: 'W 240 × D 100 × H 75 cm',
    materials: 'Quarter-sawn European oak, brushed brass butterfly keys',
    leadTime: '7–9 weeks · Custom lengths available',
    designer: 'Elena Rossi & Lukas Lindqvist',
    editionNote: 'Hand-rubbed plant oil matte finish',
    description:
      'A serene architectural gathering table milled from wide-plank oak. Softly radiused edges invite touch while twin sculpted trestles anchor the room.',
    detailImage: '/images/technology-bg.jpg',
    swatches: [
      {
        name: 'Pale Oiled White Oak',
        hex: '#D5C3A5',
        image: '/images/team-bg.jpg',
        materialNote: 'Natural soap-oiled European white oak',
      },
      {
        name: 'Warm Smoked Walnut',
        hex: '#5D4838',
        image: '/images/variants/arcadia-smoked.jpg',
        materialNote: 'Thermal-smoked walnut tone with matte oil',
      },
    ],
  },
];

export interface MaterialPillar {
  id: string;
  eyebrow: string;
  title: string;
  summary: string;
  origin: string;
  specs: string[];
  image: string;
}

export const MATERIAL_PILLARS: MaterialPillar[] = [
  {
    id: 'timber',
    eyebrow: '01 · Bentwood & Joinery',
    title: 'Steam-Bent Solid Hardwoods',
    summary:
      'Every curved rail and structural spline is steam-bent from kiln-dried European white oak and American walnut, allowing wood fibers to follow the silhouette without breaking grain continuity.',
    origin: 'FSC-certified forests · Austria & Oregon',
    specs: ['Zero-VOC plant oil finish', 'Concealed mortise & tenon', '25-year structural guarantee'],
    image: '/images/technology-thumb.jpg',
  },
  {
    id: 'textiles',
    eyebrow: '02 · Tactile Upholstery',
    title: 'Belgian Linen & Raw Bouclé',
    summary:
      'We weave exclusively with unbleached Belgian flax, organic virgin wool bouclé, and vegetable-tanned Tuscan saddle hides that develop a warm patina over decades of daily use.',
    origin: 'Family mills · Flanders & Tuscany',
    specs: ['80,000+ Martindale rub rating', 'Natural breathability', 'Removable tailored covers'],
    image: '/images/approach-thumb.jpg',
  },
  {
    id: 'stone',
    eyebrow: '03 · Mineral & Scale',
    title: 'Honed Roman Travertine',
    summary:
      'Quarried in Tivoli and honed by hand rather than high-gloss polished, our stone slabs preserve the tactile warmth, subtle veining, and quiet light absorption of raw limestone.',
    origin: 'Tivoli quarries · Lazio, Italy',
    specs: ['Open-pore matte sealing', 'Hand-chamfered edges', 'Precision-milled brass anchors'],
    image: '/images/story-thumb.jpg',
  },
];

export interface ArchitecturalSpace {
  id: string;
  label: string;
  title: string;
  location: string;
  narrative: string;
  lightingNote: string;
  image: string;
  featuredPieceIds: string[];
}

export const ARCHITECTURAL_SPACES: ArchitecturalSpace[] = [
  {
    id: 'living-gallery',
    label: 'Living Gallery',
    title: 'Residence in Brera, Milan',
    location: '110 m² Open Plan · Lime Plaster & Pale Oak',
    narrative:
      'Anchored by the sweeping curvature of the Sora Modular Sofa and paired with low mineral massing, the living space balances acoustic softness with generous circulation.',
    lightingNote: 'Indirect afternoon north light across honed travertine',
    image: '/images/story-bg.jpg',
    featuredPieceIds: ['sora-modular-sofa', 'monolith-travertine-table'],
  },
  {
    id: 'dining-pavilion',
    label: 'Dining Pavilion',
    title: 'Courtyard House, Kyoto',
    location: '64 m² Pavilion · Skylight & Cedar Beams',
    narrative:
      'Twelve Vespera chairs gather effortlessly around the quarter-sawn Arcadia Table, letting courtyard greenery and diffused overhead daylight define the rhythm of daily meals.',
    lightingNote: 'Diffused central skylight over raw oiled oak',
    image: '/images/team-bg.jpg',
    featuredPieceIds: ['arcadia-dining-table', 'vespera-dining-chair'],
  },
  {
    id: 'reading-alcove',
    label: 'Reading Alcove',
    title: 'Private Study, Zurich',
    location: '38 m² Gallery Wing · Limestone Plinth',
    narrative:
      'A singular Atelier Limestone Lounge sits against a warm plaster aperture, proving that one deeply considered sculptural form can hold an entire architectural volume.',
    lightingNote: 'Low morning sun casting soft architectural mullions',
    image: '/images/approach-bg.jpg',
    featuredPieceIds: ['atelier-gallery-lounge', 'kanso-lounge-chair'],
  },
  {
    id: 'prototyping-atelier',
    label: 'Craft Studio',
    title: 'Atelier Joinery Lab',
    location: 'Workshop & Steam-Bending Press',
    narrative:
      'Before any edition enters production, frames are tested in raw unfinished oak to validate torsion, lumbar pitch, and visual lightness from every approach angle.',
    lightingNote: 'Clear north-facing studio clerestory',
    image: '/images/technology-bg.jpg',
    featuredPieceIds: ['kanso-lounge-chair', 'vespera-dining-chair'],
  },
];

export const CRAFT_PROCESS_STEPS = [
  {
    step: '01',
    title: 'Sketch & 1:5 Maquette',
    detail:
      'Every piece begins as pencil studies on cotton rag paper, translated into hand-carved walnut scale models to judge silhouette and shadow before full-scale tooling.',
  },
  {
    step: '02',
    title: 'Steam-Bending & Milling',
    detail:
      'Kiln-seasoned timber planks are steamed in cedar chambers and bent over solid steel forms, preserving unbroken wood grain around tight organic radii.',
  },
  {
    step: '03',
    title: 'Hand-Rubbed Oil & Upholstery',
    detail:
      'Frames receive three coats of zero-VOC botanical oil sanded between passes. Cushions are layered with natural latex cores, down wraps, and hand-stitched bouclé.',
  },
  {
    step: '04',
    title: 'Numbered Plate & Placement',
    detail:
      'Each piece is inspected under raking gallery light, fitted with a stamped brass edition plate, and delivered in custom timber crates by our white-glove partners.',
  },
];

export const STUDIO_FAQS = [
  {
    q: 'Can pieces be commissioned in custom dimensions or COM textiles?',
    a: 'Yes. Dining tables, modular sofas, and credenza lengths can be tailored in 10 cm increments. Trade architects may also supply Customer’s Own Material (COM/COL) with swatch approval from our Milan or Kyoto workshops.',
  },
  {
    q: 'Do you provide 2D/3D CAD, Revit, and BIM files for architects?',
    a: 'All Atelier editions include clean DWG, STEP, OBJ, and Revit families along with physical timber, stone, and textile sample boxes dispatched within 48 hours of request.',
  },
  {
    q: 'How are stone and solid timber pieces shipped internationally?',
    a: 'Every piece travels in bespoke ISPM-15 fumigated timber crating with suspension-mounted interior bracing, delivered room-of-choice with full assembly and packaging removal.',
  },
  {
    q: 'How should honed travertine and oiled oak be cared for?',
    a: 'Both timber and travertine are sealed with breathable natural waxes and matte mineral protectants. A dry linen cloth and periodic botanical oil renewal keep surfaces rich for decades.',
  },
];

export const SHOWROOMS = [
  {
    city: 'Milan · Brera',
    director: 'Elena Rossi · Creative Director',
    address: 'Via Solferino 18, 20121 Milano, Italy',
    hours: 'Tue–Sat · 10:00 – 19:00 CET',
    phone: '+39 02 8941 2240',
    email: 'milan@atelier-studio.com',
  },
  {
    city: 'Kyoto · Nakagyo',
    director: 'Kenji Takahashi · Head of Joinery',
    address: '412 Yanaginobanba, Nakagyo Ward, Kyoto 604-8122',
    hours: 'Wed–Sun · 11:00 – 18:30 JST',
    phone: '+81 75 221 9044',
    email: 'kyoto@atelier-studio.com',
  },
  {
    city: 'New York · SoHo',
    director: 'Claire Vance · North America Trade',
    address: '88 Mercer Street, 3rd Floor, New York, NY 10012',
    hours: 'Mon–Sat · By Private Appointment',
    phone: '+1 212 555 0194',
    email: 'ny@atelier-studio.com',
  },
];
