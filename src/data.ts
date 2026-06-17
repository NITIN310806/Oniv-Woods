import { FurniturePiece, ProjectPortfolio, TreeHouseProject, VerifiedTag } from './types';

// Import local images as modules for proper Vite asset bundling
import solidWoodDiningTableImg from './assets/images/solid_wood_dining_table_1781670284050.jpg';
import homeOfficeDeskWalnutImg from './assets/images/home_office_desk_walnut_1781673816934.jpg';
import canopyForestCabinAuthenticImg from './assets/images/canopy_forest_cabin_authentic_1781672916722.jpg';
import burmeseTeakWoodImg from './assets/images/burmese_teak_wood_1781675538441.jpg';
import alpineOakWoodImg from './assets/images/alpine_oak_wood_1781675562940.jpg';
import blackWalnutWoodImg from './assets/images/black_walnut_wood_1781675582690.jpg';
import hinokiWoodGrainImg from './assets/images/hinoki_wood_grain_1781675626430.jpg';

export const FURNITURE_COLLECTIONS: FurniturePiece[] = [
  {
    id: 'lounge-chair',
    name: 'Main Lobby Lounge Chair',
    woodType: 'Burmese Teak (High-Grade Hardwood)',
    madeByHand: 'Made using classic interlocking joints that fit together snugly without glue or metal screws.',
    sourceForest: 'Sourced from certified forests where new trees are planted to replace every tree used.',
    imageUrl: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&q=80&w=1200',
    story: 'Great for main entrances and outdoor lounge areas. The natural wood oils protect it well against damp weather.'
  },
  {
    id: 'dining-table',
    name: 'Solid Wood Dining Table',
    woodType: 'European Oak (Aged)',
    madeByHand: 'Strong planks held securely in place using hand-carved wooden locks and wedges.',
    sourceForest: 'Sourced from protected mountain areas, utilizing trees that have fallen naturally during storms.',
    imageUrl: solidWoodDiningTableImg,
    story: 'A beautiful, sturdy desk made for workspaces and dining halls. Finished with pure organic beeswax.'
  },
  {
    id: 'study-desk',
    name: 'Home Office Desk',
    woodType: 'American Black Walnut',
    madeByHand: 'Neat, hidden paths carved into the wood to keep power cords out of sight.',
    sourceForest: 'Sourced from carefully managed forests following strict environmental standards.',
    imageUrl: homeOfficeDeskWalnutImg,
    story: 'Built for home offices and workspaces. Finished with natural satin oils that bring out the rich dark wood grain.'
  },
  {
    id: 'live-edge-credenza',
    name: 'Live-Edge Sideboard Credenza',
    woodType: 'Solid Golden Acacia & Teak',
    madeByHand: 'Meticulously joined with classic tongue-and-groove sidepanels and brass alignment pins.',
    sourceForest: 'Sourced from strictly certified eco-plantations in Central Java.',
    imageUrl: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=1200',
    story: 'Designed with dual sliding panel doors and a continuous grain slab top. Creates a timeless minimalist centerpiece for hallways or entertainment chambers.'
  }
];

export const COMPLETED_PROJECTS: ProjectPortfolio[] = [
  {
    title: 'Jakarta Luxury Penthouse Design',
    place: 'Jakarta Executive Residence',
    woodUsed: 'Certified Jepara Teak & Mahogany Wood',
    description: 'Bespoke hand-carved solid panel walls, custom acoustic room partitions, and traditional joinery designed to elevate upscale tropical lifestyles.',
    imageUrl: 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&q=80&w=1600',
    acousticRating: 'Excellent Soundproofing',
    timberGrade: 'Best Grade Solid Heartwood',
    lifeGuarantee: '50-Year Warranty'
  },
  {
    title: 'Geneva Meeting Hall',
    place: 'Geneva Council Room',
    woodUsed: 'Smoked American Walnut',
    description: 'Carefully designed ceilings and seating built to keep the room quiet and help you focus.',
    imageUrl: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1600',
    acousticRating: 'Outstanding Soundproofing',
    timberGrade: 'Straight Grain Solid Wood',
    lifeGuarantee: 'Lifetime Warranty'
  },
  {
    title: 'Waterfront Resort Spa',
    place: 'Maldives Spa Resort',
    woodUsed: 'Waterproof Coastal Teak',
    description: 'Waterproof wood panels and warm loungers built to hold up perfectly in damp pool or seaside areas.',
    imageUrl: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1600',
    acousticRating: 'Water Resistant Core',
    timberGrade: 'Damp-Proof High Density Teak',
    lifeGuarantee: '25-Year Warranty'
  }
];

export const TREE_HOUSE_PROJECTS: TreeHouseProject[] = [
  {
    id: 'canopy-nest',
    title: 'The Canopy Forest Cabin',
    woodType: 'Cypress & Cedar Wood',
    elevation: 'Pre-Built Modular Cabin',
    features: 'Strong floor supports, large glass windows, and elevated wooden steps.',
    description: 'A beautiful, modern tree cabin. It hangs safely using special wooden clamps that do not harm the tree as it grows.',
    imageUrl: canopyForestCabinAuthenticImg,
    structuralHighlight: 'Clever circular clamps distribute the weight safely across the tree trunk.',
    dimensions: '100% Customizable / Built to Suit Space',
    insulationValue: 'Keeps warmth in perfectly',
    windTolerance: 'Built to withstand strong storms'
  },
  {
    id: 'observatory-deck',
    title: 'The Mountain Lookout',
    woodType: 'Charred Redwood & Solid Fir',
    elevation: 'Two-Level Wooden Cabin',
    features: 'Custom wooden ceiling supports, two viewing decks, and cozy built-in heaters.',
    description: 'A peaceful retreat cabin. The outer wood is lightly charred by hand to lock out rain, snow, and damp weather naturally.',
    imageUrl: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&q=80&w=1200',
    structuralHighlight: 'Angled wooden supports hold the weight securely without needing deep ground digging.',
    dimensions: 'Custom Scaled to Fit Your Landscape',
    insulationValue: 'Extra thick insulation for cold climates',
    windTolerance: 'Safe for heavy winter snow'
  },
  {
    id: 'riverine-cabin',
    title: 'The River Bank Lodge',
    woodType: 'Solid Pine & Coastal Teak',
    elevation: 'Waterfront Wood Cabin',
    features: 'Waterproof floor beams, solar panels, and a smart roof that sheets off rain.',
    description: 'An eco-friendly cabin that sits gracefully over running water. It is built on sturdy wood pillars anchored to solid river rocks.',
    imageUrl: 'https://images.unsplash.com/photo-1475855581690-80accde3ae2b?auto=format&fit=crop&q=80&w=1200',
    structuralHighlight: 'Heavy gravity supports direct the weight safely down to solid bedrock.',
    dimensions: 'Tailored Exactly to Your Space Requirements',
    insulationValue: 'Keeps cold damp air out',
    windTolerance: 'Built high to stay safe from rising waters'
  },
  {
    id: 'redwood-sanctuary',
    title: 'The Redwood Forest Sanctuary',
    woodType: 'Aged Coastal Redwood & Solid Cedar',
    elevation: 'A-Frame Architectural Chalet',
    features: 'Angled floor-to-ceiling glass design, dynamic floating loft, and interlocking pine wood deck.',
    description: 'An elegant A-frame woodland refuge. Nestled carefully among dense pine woods, utilizing passive solar angles to naturally illuminate the golden interior highlights.',
    imageUrl: 'https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&q=80&w=1200',
    structuralHighlight: 'High wind-deflection angled rafters joined with mortise locks block weather elements naturally.',
    dimensions: 'Custom scaled to fit sloping forest terrain',
    insulationValue: 'Equipped with natural cellulose thermal panels',
    windTolerance: 'Tested structural integrity for high-altitude gusty winds'
  }
];

export const GENUINE_BADGES: Record<string, VerifiedTag> = {
  '101': {
    code: '101',
    woodType: 'Solid Burmese Teak',
    leadCraftsman: 'Hendro Wijoyo',
    completionDate: 'April 14, 2025',
    originalOwner: 'Rosewood Hotel',
    locationAssembled: 'Jepara Main Workshop',
    geotagCoordinates: '26.9124° N, 75.7873° E'
  },
  '102': {
    code: '102',
    woodType: 'Solid Black Walnut',
    leadCraftsman: 'Hanafi Rahardjo',
    completionDate: 'October 8, 2025',
    originalOwner: 'Elena Gaviria Study',
    locationAssembled: 'Jepara Export Depot',
    geotagCoordinates: '26.2389° N, 73.0243° E'
  },
  '103': {
    code: '103',
    woodType: 'Aged Solid Oak',
    leadCraftsman: 'Budi Santoso',
    completionDate: 'January 22, 2026',
    originalOwner: 'Alpine Lodge',
    locationAssembled: 'Jepara Main Workshop',
    geotagCoordinates: '26.9124° N, 75.7873° E'
  }
};

export const TIMBER_LIBRARY_SPECIMENS = [
  {
    species: 'Burmese Teak Specimen',
    botanical: 'Tectona grandis',
    density: '650 - 750 kg/m³',
    cert: 'Sustainably Harvested',
    imageUrl: burmeseTeakWoodImg,
    description: 'Highly durable wood filled with natural protective oils. It naturally repels water and will not warp, making it perfect for outdoor decks and garden furniture.'
  },
  {
    species: 'Alpine Oak Specimen',
    botanical: 'Quercus robur',
    density: '720 - 800 kg/m³',
    cert: 'Sustainably Harvested',
    imageUrl: alpineOakWoodImg,
    description: 'Very strong wood with a beautiful deep grain. We dry it slowly in the mountains to give it a rich finish, making it great for high-use dining and entry tables.'
  },
  {
    species: 'American Black Walnut Specimen',
    botanical: 'Juglans nigra',
    density: '610 - 680 kg/m³',
    cert: 'Certified Wood Source',
    imageUrl: blackWalnutWoodImg,
    description: 'Rich dark brown and charcoal wood. It is highly resistant to dents and scratches and stays perfectly straight for panels and desks.'
  },
  {
    species: 'Japanese Hinoki Cypress Specimen',
    botanical: 'Chamaecyparis obtusa',
    density: '400 - 480 kg/m³',
    cert: 'Traditional Wood Source',
    imageUrl: hinokiWoodGrainImg,
    description: 'A soft, light wood with a fresh, clean natural fragrance. Highly valued for spa walls, bathrooms, and clean structural framing.'
  }
];
