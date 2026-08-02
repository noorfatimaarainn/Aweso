export type Suite = {
  id: string
  name: string
  tagline: string
  description: string
  price: number
  location: string
  guests: number
  bedrooms: number
  baths: number
  size: string
  rating: number
  reviews: number
  images: string[]
  amenities: string[]
  mood: string
}

export const suites: Suite[] = [
  {
    id: 'aurora',
    name: 'The Aurora Penthouse',
    tagline: 'Skyline views from the 42nd floor',
    description:
      'Perched above the city, The Aurora wraps you in warm brass, cognac leather, and floor-to-ceiling glass. Watch the skyline ignite at dusk from a living room designed for lingering.',
    price: 150,
    location: 'Midtown, New York',
    guests: 4,
    bedrooms: 2,
    baths: 2,
    size: '1,450 sq ft',
    rating: 4.8,
    reviews: 21,
    images: ['/suites/aurora-1.png', '/suites/aurora-2.png'],
    amenities: ['Panoramic skyline views', 'Private terrace', 'Chef\u2019s kitchen', 'Sonos sound system', 'Rain shower', 'Dedicated workspace'],
    mood: 'Amber & Brass',
  },
  {
    id: 'emerald',
    name: 'The Emerald Garden Suite',
    tagline: 'A botanical hideaway in the city',
    description:
      'Deep green velvet, arched doorways, and a private garden terrace — The Emerald is a quiet exhale in the middle of everything. Morning espresso tastes better among the ferns.',
    price: 140,
    location: 'Notting Hill, London',
    guests: 2,
    bedrooms: 1,
    baths: 1,
    size: '980 sq ft',
    rating: 4.9,
    reviews: 18,
    images: ['/suites/emerald-1.png', '/suites/emerald-2.png'],
    amenities: ['Private garden terrace', 'Soaking tub', 'Record player & vinyl', 'Espresso bar', 'Blackout drapes', 'Heated floors'],
    mood: 'Botanical & Velvet',
  },
  {
    id: 'vela',
    name: 'The Vela Sky Loft',
    tagline: 'Double-height drama at blue hour',
    description:
      'A sculptural spiral staircase, double-height glass, and a black stone tub carved for twilight. The Vela is for travelers who like their evenings with a little theatre.',
    price: 180,
    location: 'Shibuya, Tokyo',
    guests: 2,
    bedrooms: 1,
    baths: 2,
    size: '1,120 sq ft',
    rating: 4.7,
    reviews: 10,
    images: ['/suites/vela-1.png', '/suites/vela-2.png'],
    amenities: ['Double-height ceilings', 'Stone soaking tub', 'Spiral staircase', 'Projector cinema', 'Cocktail bar', 'Smart glass privacy'],
    mood: 'Dusk & Stone',
  },
  {
    id: 'atelier',
    name: 'The Atelier Residence',
    tagline: 'A gallery you can sleep in',
    description:
      'Curated art, boucle cream, and herringbone oak — The Atelier feels like borrowing a collector\u2019s home for the weekend. Calm, considered, and quietly luxurious.',
    price: 110,
    location: 'Le Marais, Paris',
    guests: 4,
    bedrooms: 2,
    baths: 1,
    size: '1,050 sq ft',
    rating: 4.8,
    reviews: 23,
    images: ['/suites/atelier-1.png', '/suites/atelier-2.png'],
    amenities: ['Curated art collection', 'Reading library', 'French press & ceramics', 'Linen bedding', 'Courtyard views', 'Vintage furnishings'],
    mood: 'Gallery & Oak',
  },
]
