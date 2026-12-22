export type CategorySlug = 'manhattan' | 'canyon-water' | 'navajo-tapestry';

export interface CategoryInfo {
  slug: CategorySlug;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
}

export interface Artwork {
  id: string;
  title: string;
  category: CategorySlug;
  categoryLabel: string;
  medium: string;
  dimensions: string;
  year: string;
  price: number | null;
  featured: boolean;
  status?: 'available' | 'reserved' | 'sold';
  image: string;
  story: string;
}

export interface JournalPost {
  id: string;
  tag: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  paragraphs: string[];
}

export interface ExhibitionItem {
  id: string;
  statusType: 'live' | 'upcoming' | 'archive';
  statusBadge: string;
  dates: string;
  title: string;
  location: string;
  note: string;
  ctaLabel: string;
  ctaAction: 'shop' | 'email' | 'contact';
}

export const CATEGORIES: CategoryInfo[] = [
  {
    slug: 'manhattan',
    name: 'Manhattan Series',
    shortName: 'Manhattan Series',
    tagline: 'City, River & Shared Lenape Terrain',
    description:
      'Paintings born from April’s daily walks along the rivers of New York — weaving urban skylines, water reflections, and traditional Navajo cross motifs across shared ancestral ground.'
  },
  {
    slug: 'canyon-water',
    name: 'Canyon & Water Series',
    shortName: 'Canyon & Water',
    tagline: 'Red Rock Geology & Living Waters',
    description:
      'Bold Southwestern canyon walls, flowing rivers, and vibrant mineral skies celebrating the enduring topography of the American Southwest and the artist’s New Mexico roots.'
  },
  {
    slug: 'navajo-tapestry',
    name: 'Navajo Tapestry & Spirit',
    shortName: 'Tapestry & Spirit',
    tagline: 'Woven Geometry & Dimensional Transcendence',
    description:
      'Meditative compositions incorporating traditional Diné rug designs, sacred cross motifs, and ethereal spirit forms connecting parallel realms of heritage and modern life.'
  }
];

export const ARTWORKS: Artwork[] = [
  {
    id: 'at-the-water-in-manhattan',
    title: 'At the Water in Manhattan',
    category: 'manhattan',
    categoryLabel: 'Manhattan Series',
    medium: 'Acrylic on Canvas',
    dimensions: 'Original Canvas',
    year: '2025',
    price: 600,
    featured: true,
    image: '/assets/artworks/at-the-water-in-manhattan.jpg',
    story:
      'Where the New York skyline meets turquoise river light beneath a woven Navajo cross band — bridging Diné textile geometry with Manhattan’s waterfront horizon.'
  },
  {
    id: 'manhattan-with-the-wind',
    title: 'Manhattan with the Wind',
    category: 'manhattan',
    categoryLabel: 'Manhattan Series',
    medium: 'Acrylic on Canvas',
    dimensions: '20" × 16" × 1.5"',
    year: '2025',
    price: 500,
    featured: false,
    image: '/assets/artworks/manhattan-with-the-wind.jpg',
    story:
      'Sweeping sky-blue atmosphere and geometric blue squares drift above towering canyon-like buildings and reflective waterfront waters.'
  },
  {
    id: 'grey-morning',
    title: 'Grey Morning',
    category: 'navajo-tapestry',
    categoryLabel: 'Navajo Tapestry & Spirit',
    medium: 'Acrylic on Canvas',
    dimensions: '40" × 30" × 1.5"',
    year: '2026',
    price: 1500,
    featured: true,
    image: '/assets/artworks/grey-morning.jpg',
    story:
      'A monumental 40 × 30 inch composition uniting horizontal Navajo weaving bands, deep cochineal maroon stripes, luminous gold crosses, and floating spirit circles across weathered dawn greys.'
  },
  {
    id: 'grey-will',
    title: 'Grey',
    category: 'navajo-tapestry',
    categoryLabel: 'Navajo Tapestry & Spirit',
    medium: 'Acrylic on Canvas',
    dimensions: '40" × 30" × 1.5"',
    year: '2026',
    price: 1500,
    featured: true,
    image: '/assets/artworks/grey-will.jpg',
    story:
      'Vertical warp columns framed in deep maroon and smoky mineral grey, carrying gold directional crosses and an organic central current symbolizing spiritual transcendence.'
  },
  {
    id: 'where-water-runs-through-rocks',
    title: 'Where Water Runs Through Rocks',
    category: 'canyon-water',
    categoryLabel: 'Canyon & Water Series',
    medium: 'Acrylic on Canvas',
    dimensions: '20" × 24" × 1.5"',
    year: '2025',
    price: 800,
    featured: false,
    image: '/assets/artworks/where-water-runs-through-rocks.jpg',
    story:
      'Warm terracotta and burnt sienna rock walls part for a white-and-emerald river channel winding toward glowing canyon light.'
  },
  {
    id: 'where-the-water-runs-through-the-rocks-ii',
    title: 'Where the Water Runs Through the Rocks II',
    category: 'canyon-water',
    categoryLabel: 'Canyon & Water Series',
    medium: 'Acrylic on Canvas',
    dimensions: '24" × 30" × 1.5"',
    year: '2025',
    price: 800,
    featured: false,
    image: '/assets/artworks/where-the-water-runs-through-the-rocks-ii.jpg',
    story:
      'Layered architectural rock blocks in ochre, slate, and crimson frame a luminous turquoise current surging toward a vibrant red sky.'
  },
  {
    id: 'valley-cut-by-water',
    title: 'Valley Cut by Water',
    category: 'canyon-water',
    categoryLabel: 'Canyon & Water Series',
    medium: 'Acrylic on Canvas',
    dimensions: '24" × 30" × 1.5"',
    year: '2025',
    price: 800,
    featured: true,
    image: '/assets/artworks/valley-cut-by-water.jpg',
    story:
      'Fiery red canyon walls carved through time by a vibrant turquoise-blue river under rose twilight clouds — capturing motion, resilience, and desert stillness.'
  },
  {
    id: 'valley-cut-in-rock-by-river',
    title: 'Valley Cut in Rock by River',
    category: 'canyon-water',
    categoryLabel: 'Canyon & Water Series',
    medium: 'Acrylic on Canvas',
    dimensions: '24" × 30" × 1.5"',
    year: '2025',
    price: 800,
    featured: false,
    image: '/assets/artworks/valley-cut-in-rock-by-river.jpg',
    story:
      'Stepped red sandstone cliffs illuminated against a golden-ochre sky while cold white-and-blue river rapids rush past dark river boulders.'
  },
  {
    id: 'red-rock',
    title: 'Red Rock',
    category: 'canyon-water',
    categoryLabel: 'Canyon & Water Series',
    medium: 'Acrylic on Canvas',
    dimensions: '24" × 20" × 1.5"',
    year: '2025',
    price: 800,
    featured: false,
    image: '/assets/artworks/red-rock.jpg',
    story:
      'Monumental red sandstone mesas rise beneath a soft desert rose sky as a bright stream winds through deep earth shadows.'
  },
  {
    id: 'coming-to-the-city',
    title: 'Coming to the City',
    category: 'manhattan',
    categoryLabel: 'Manhattan Series',
    medium: 'Manhattan Series · Acrylic on Canvas',
    dimensions: '18" × 24" × 1.5"',
    year: '2025',
    price: 400,
    featured: false,
    image: '/assets/artworks/coming-to-the-city.jpg',
    story:
      'Expressive emerald, charcoal, and turquoise strokes capture the threshold moment of entering the city across moving river light.'
  },
  {
    id: 'leaving-the-city',
    title: 'Leaving the City',
    category: 'manhattan',
    categoryLabel: 'Manhattan Series',
    medium: 'Manhattan Series · Acrylic on Canvas',
    dimensions: '18" × 24" × 1.5"',
    year: '2025',
    price: 400,
    featured: false,
    image: '/assets/artworks/leaving-the-city.jpg',
    story:
      'Deep cobalt, violet, and glowing cyan reflections capture the quiet emotional pull of departing Manhattan and returning to open horizon.'
  },
  {
    id: 'big-knife',
    title: 'Big Knife',
    category: 'manhattan',
    categoryLabel: 'Manhattan Series',
    medium: 'Acrylic on Canvas',
    dimensions: '20" × 16" × 1.5"',
    year: '2025',
    price: 400,
    featured: false,
    image: '/assets/artworks/big-knife.jpg',
    story:
      'Framed between dark architectural silhouettes, golden light breaks above city towers and shimmering blue river reflections.'
  },
  {
    id: 'red-sky-at-morning',
    title: 'Red Sky at Morning',
    category: 'manhattan',
    categoryLabel: 'Manhattan Series',
    medium: 'Acrylic on Canvas',
    dimensions: '30" × 24" × 1.5"',
    year: '2025',
    price: 800,
    featured: true,
    image: '/assets/artworks/red-sky-at-morning.jpg',
    story:
      'An electric vermilion and crimson sky blazes above a blue-and-slate Manhattan skyline reflected in shimmering river currents.'
  },
  {
    id: 'blue',
    title: 'Blue',
    category: 'manhattan',
    categoryLabel: 'Manhattan Series',
    medium: 'Acrylic on Canvas',
    dimensions: '24" × 30" × 1.5"',
    year: '2025',
    price: 900,
    featured: false,
    image: '/assets/artworks/blue.jpg',
    story:
      'Towering clouds in lavender, cerulean, and warm sunlight hover above a luminous blue-water skyline — a meditation on sky, water, and scale.'
  },
  {
    id: 'journey-with-beautiful-intention-and-strength',
    title: 'Journey with Beautiful Intention and Strength',
    category: 'navajo-tapestry',
    categoryLabel: 'Navajo Tapestry & Spirit',
    medium: 'Acrylic on Canvas',
    dimensions: "2' × 4' × 1.5\"",
    year: '2025',
    price: 1100,
    featured: true,
    image: '/assets/artworks/journey-with-beautiful-intention-and-strength.jpg',
    story:
      'Four luminous spirit horses journey across warm desert horizons beneath a turquoise Navajo cross border — embodying resilience, intention, and ancestral strength.'
  },
  {
    id: 'pony',
    title: 'Pony',
    category: 'navajo-tapestry',
    categoryLabel: 'Navajo Tapestry & Spirit',
    medium: 'Acrylic on Canvas',
    dimensions: 'Original Canvas',
    year: '2025',
    price: null,
    featured: false,
    image: '/assets/artworks/pony.jpg',
    story:
      'Ethereal spirit horses glide above a distant city skyline beneath a turquoise Navajo cross border — uniting Navajo ranchlands with contemporary urban life.'
  },
  {
    id: 'canyon',
    title: 'Canyon',
    category: 'canyon-water',
    categoryLabel: 'Canyon & Water Series',
    medium: 'Acrylic on Canvas',
    dimensions: 'Original Canvas',
    year: '2025',
    price: null,
    featured: false,
    image: '/assets/artworks/canyon.jpg',
    story:
      'Bold impasto strokes of crimson canyon walls, turquoise sky, and golden earth celebrate the raw tactile energy of Southwestern rock formations.'
  }
];

export const JOURNAL_POSTS: JournalPost[] = [
  {
    id: 'post-1',
    tag: 'Artist Statement 2026',
    date: '2026 Studio Notes',
    readTime: '3 min read',
    title: 'Walking Lenape Footprints: From New Mexico to New York',
    excerpt:
      'How daily walks along New York’s rivers connect my Diné (Navajo) heritage with the ancestry of the land beneath my feet.',
    paragraphs: [
      'My most recent series of work has evolved from my time spent here in New York as a Diné (Navajo) artist. Originally from New Mexico, I have been painting for over 20 years and have drawn heavily on my Native American culture and background as the foundation of my artwork.',
      'Since moving to New York, I have come to love daily walks along the rivers, thinking about the Lenape footprints that I walk in. I walk on the same earth they have walked upon, and see the terrain we share — relating to the Lenape as fellow Native Americans and recognizing their origin and ancestry.',
      'This personal connection gives me a sense of peace and familiarity, even though we stretch across the continent in place and time. It is this familiarity that comes to the surface in my tiny studio: I paint myself here, bringing my culture, heritage, and personal history directly to the canvas.'
    ]
  },
  {
    id: 'post-2',
    tag: 'Woven Realities',
    date: '2026 Studio Notes',
    readTime: '4 min read',
    title: 'Incorporating Traditional Navajo Rug Designs Into Contemporary Canvas',
    excerpt:
      'How stepped borders, crosses, and woven bands literally and figuratively weave together different dimensions of identity.',
    paragraphs: [
      'Themes across my body of work focus on transcendence: the evolution of the spirit and the soul. Ethereal shapes and directional movement of the paint illustrate the fluidity of how we can see evolution, connection, and movement across dimensions.',
      'To connect these different dimensions, I incorporate traditional Navajo rug designs into my paintings to literally and figuratively weave together different realms of realities — extending that metaphor to describe living as a Native American woman artist in New York, painting known and unknown realities.',
      'The tapestries we weave with our lives are the culmination of piecing ourselves together.'
    ]
  },
  {
    id: 'post-3',
    tag: 'Collector Provenance',
    date: 'Studio Practice',
    readTime: '2 min read',
    title: 'Strictly One of One: Why Originals Are Never Duplicated',
    excerpt:
      'Every painting and ceramic piece leaves the studio as a singular original — never printed, reproduced, or repeated.',
    paragraphs: [
      'When you acquire a painting from April Kristine Nona Tsosie, you are acquiring the only one in existence. Just as traditional hand-woven textiles hold the exact rhythm of a single moment at the loom, each acrylic canvas is never duplicated into prints or editions.',
      'Every piece ships insured with a hand-signed Certificate of Authenticity & Non-Duplication directly from the artist’s studio.'
    ]
  }
];

export const EXHIBITIONS: ExhibitionItem[] = [
  {
    id: 'ex-1',
    statusType: 'live',
    statusBadge: '2026 Showcase',
    dates: 'Current Series',
    title: 'Woven Realities: Manhattan Rivers & New Mexico Horizons',
    location: 'New York & New Mexico Studio Collections',
    note: 'Featuring the 2025–2026 Manhattan Series, Canyon & Water Series, and 40" × 30" Grey Tapestry works.',
    ctaLabel: 'View Works in Shop',
    ctaAction: 'shop'
  },
  {
    id: 'ex-2',
    statusType: 'upcoming',
    statusBadge: 'Upcoming',
    dates: 'Spring 2026',
    title: 'Generations of Light: Contemporary Native Abstraction',
    location: 'Santa Fe & Gallup Regional Showcase · New Mexico',
    note: 'Join the collector email list for opening reception dates and early preview links.',
    ctaLabel: 'Get Opening Invite',
    ctaAction: 'email'
  },
  {
    id: 'ex-3',
    statusType: 'archive',
    statusBadge: 'Selected Archive',
    dates: 'Past Group Shows',
    title: 'Code Talker Descendants & Contemporary Indigenous Exhibitions',
    location: 'Michael Gorman Gallery (Taos) · Denver Art Museum Projects · NoMAA Gallery (NYC)',
    note: 'Two decades of painting rooted in Diné culture, land, and transcendence.',
    ctaLabel: 'Curatorial Inquiry →',
    ctaAction: 'contact'
  }
];

export function formatUSD(amount: number | null | undefined): string {
  if (amount === null || amount === undefined) return 'Price on Request';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(amount);
}

export function getWorkById(id: string | null | undefined): Artwork {
  return ARTWORKS.find((item) => item.id === id) || ARTWORKS[0];
}

export function getCategoryBySlug(slug: string | null | undefined): CategoryInfo {
  return CATEGORIES.find((c) => c.slug === slug) || CATEGORIES[0];
}
