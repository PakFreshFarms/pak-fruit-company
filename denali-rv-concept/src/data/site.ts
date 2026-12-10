// Real business details for Denali RV Park & Motel.
// Facts marked "brochure" come from the park's own guest brochure (about-us.pdf) and park map.

export const BOOKING_URL = 'https://secure.webrez.com/hotel/3246'

export const site = {
  name: 'Denali RV Park & Motel',
  tagline: 'Your gateway to Denali National Park',
  address: 'Mile 245.1 Parks Highway',
  city: 'Healy, AK 99743',
  phone: '(907) 683-1500',
  phoneHref: 'tel:+19076831500',
  phoneNote: 'Season May to September',
  email: 'stay@denalirvpark.com',
  established: 1994,
  gps: { lat: 63.82151, lng: -148.98866 },
  mapsLink: 'https://www.google.com/maps/search/?api=1&query=Denali+RV+Park+%26+Motel+Healy+AK',
  mapEmbed: 'https://www.google.com/maps?q=Denali+RV+Park+%26+Motel,+Mile+245.1+Parks+Hwy,+Healy,+AK+99743&z=11&output=embed',
  // Original map PDF stays on the current site so we don't ship 16 MB with the concept.
  parkMapPdf: 'https://denalirvpark.com/wp-content/uploads/2025/05/DenaliRVParkMap.pdf',
  social: {
    facebook: 'https://www.facebook.com/DenaliRVPark',
    instagram: 'https://www.instagram.com/denali_rvpark_and_motel/',
    tripadvisor:
      'https://www.tripadvisor.com/Hotel_Review-g143022-d1806927-Reviews-Denali_RV_Park_Motel-Denali_National_Park_and_Preserve_Alaska.html',
  },
}

export const nav = [
  { to: '/rv-park', label: 'RV Park' },
  { to: '/motel-rooms', label: 'Motel Rooms' },
  { to: '/experience-denali', label: 'Experience Denali' },
  { to: '/about', label: 'About' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
]

/* ---------------------------------------------------------------- RV sites */

export type RvSite = {
  name: string
  short: string
  length: string
  hookups: string[]
  pullThrough: boolean
  count: number
  image: string
  alt: string
  rate: string
  bookingUrl: string
}

export const rvSites: RvSite[] = [
  {
    name: '30 Amp Electric/Water',
    short: 'Back-in · Water & electric',
    length: 'Up to 42 ft',
    hookups: ['30 amp electric', 'Water'],
    pullThrough: false,
    count: 5,
    image: 'rv-site-trees',
    alt: 'Travel trailer and pickup parked at a tree-lined gravel RV site',
    rate: '$XX', // TODO: real rate
    bookingUrl: BOOKING_URL,
  },
  {
    name: 'Pull Through 30 Amp Electric/Water',
    short: 'Pull-through · Water & electric',
    length: 'Up to 60 ft',
    hookups: ['30 amp electric', 'Water'],
    pullThrough: true,
    count: 2,
    image: 'rv-picnic-trail',
    alt: 'Spacious gravel RV site with picnic tables and spruce forest behind',
    rate: '$XX', // TODO: real rate
    bookingUrl: `${BOOKING_URL}/?invtype_id=46155`,
  },
  {
    name: '30 Amp Electric/Water/Sewer',
    short: 'Back-in · Full hookup',
    length: '28 to 60 ft',
    hookups: ['30 amp electric', 'Water', 'Sewer'],
    pullThrough: false,
    count: 67,
    image: 'rv-row',
    alt: 'Row of RVs on full hookup sites under a clear blue Alaska sky',
    rate: '$XX', // TODO: real rate
    bookingUrl: BOOKING_URL,
  },
  {
    name: 'Pull Through 30 Amp Electric/Water/Sewer',
    short: 'Pull-through · Full hookup',
    length: 'Up to 60 ft',
    hookups: ['30 amp electric', 'Water', 'Sewer'],
    pullThrough: true,
    count: 8,
    image: 'rv-mountains',
    alt: 'Big rig motorhome and Jeep parked at a pull-through site with mountains behind',
    rate: '$XX', // TODO: real rate
    bookingUrl: BOOKING_URL,
  },
]

/* ---------------------------------------------------------------- Rooms */

export type Room = {
  slug: string
  name: string
  summary: string
  description: string
  guests: number
  beds: string
  bedCount: number
  features: string[]
  price: number | null
  images: { name: string; alt: string }[]
  bookingUrl: string
  badge?: string
}

// TODO: confirm prices with owner (prices on the current site are inconsistent)
export const rooms: Room[] = [
  {
    slug: 'mountain-suite',
    name: 'Mountain Suite',
    summary: 'Two bedrooms, full kitchen, room for six.',
    description:
      'Our newest suite, made for families and friends travelling together. Two bedrooms, a fully stocked kitchen, a full bathroom and a bright living and dining area to gather in after a long day in the park.',
    guests: 6,
    beds: '5 beds incl. bunks',
    bedCount: 5,
    features: ['2 bedrooms', 'Full kitchen', 'Full bathroom', 'Living & dining area'],
    price: 104,
    badge: 'Newest',
    images: [
      { name: 'mountain-suite-living', alt: 'Mountain Suite living room with navy feature wall, sofa and smart TV' },
      { name: 'mountain-suite-kitchen', alt: 'Mountain Suite kitchen with breakfast bar, stools and stainless fridge' },
      { name: 'mountain-suite-bedroom', alt: 'Mountain Suite bedroom with crisp white bedding and a bear pillow' },
      { name: 'mountain-suite-bunks', alt: 'Bunk beds in the Mountain Suite second bedroom' },
    ],
    bookingUrl: `${BOOKING_URL}/?invtype_id=46152`,
  },
  {
    slug: 'family-suite',
    name: 'Family Suite',
    summary: 'One bedroom, full kitchen, sleeps six.',
    description:
      'A roomy, rustic suite with wood panelling, two double beds and two twins, plus a full kitchen so you can cook breakfast before the early park bus.',
    guests: 6,
    beds: '2 doubles + 2 twins',
    bedCount: 4,
    features: ['1 bedroom', 'Full kitchen', '2 double beds', '2 twin beds'],
    price: 171,
    images: [
      { name: 'family-suite-room', alt: 'Family Suite with three beds, wood panelled walls and an Alaska map' },
      { name: 'family-suite-kitchen', alt: 'Family Suite kitchen with stove, fridge and dining table' },
      { name: 'family-suite-twins', alt: 'Family Suite beds with plaid quilts in afternoon light' },
      { name: 'family-suite-bedroom', alt: 'Family Suite bedroom with a quilted double bed and lamp' },
      { name: 'family-suite-bath', alt: 'Family Suite private bathroom with forest shower curtain' },
    ],
    bookingUrl: `${BOOKING_URL}/?invtype_id=46144`,
  },
  {
    slug: 'two-double',
    name: 'Two Double',
    summary: 'One bedroom, full kitchen, up to four.',
    description:
      'Two comfortable double beds and a full kitchen in a quiet one bedroom room. A good fit for a small family or two friends who like a little space.',
    guests: 4,
    beds: '2 double beds',
    bedCount: 2,
    features: ['1 bedroom', 'Full kitchen', 'Private bathroom'],
    price: 186,
    images: [
      { name: 'two-double', alt: 'Two Double room with two quilted double beds and a reading lamp' },
      { name: 'room-bath', alt: 'Private motel bathroom with shower, sink and toilet' },
    ],
    bookingUrl: `${BOOKING_URL}/?invtype_id=46153`,
  },
  {
    slug: 'one-double',
    name: 'One Double',
    summary: 'A private room for two.',
    description:
      'A simple, cozy private room with one full size bed. Everything you need for a good night of sleep before an early start.',
    guests: 2,
    beds: '1 double bed',
    bedCount: 1,
    features: ['Private room', 'Private bathroom'],
    price: 178,
    images: [
      { name: 'one-double', alt: 'One Double room with a quilted bed, wood panelling and bright window' },
      { name: 'room-bath', alt: 'Private motel bathroom with shower, sink and toilet' },
    ],
    bookingUrl: `${BOOKING_URL}/?invtype_id=46151`,
  },
  {
    slug: 'two-singles',
    name: 'Two Singles',
    summary: 'Two twin beds, private bathroom.',
    description:
      'A rustic room with two twin beds and its own bathroom. Great value for solo travellers, friends, or anyone who just needs a warm bed near the park.',
    guests: 2,
    beds: '2 twin beds',
    bedCount: 2,
    features: ['Private bathroom', '2 twin beds'],
    price: 94,
    badge: 'Best value',
    images: [
      { name: 'two-singles', alt: 'Two Singles room with two twin beds and wood panelled walls' },
      { name: 'room-bath', alt: 'Private motel bathroom with shower, sink and toilet' },
    ],
    bookingUrl: `${BOOKING_URL}/?invtype_id=46146`,
  },
  {
    slug: 'one-double-one-twin',
    name: 'One Double and One Twin',
    summary: 'Double plus twin, private bath and TV.',
    description:
      'A quaint room with one double and one twin bed, a private bathroom and a TV. Small, warm and comfortable, the way a classic Alaska motor lodge should be.',
    guests: 2,
    beds: '1 double + 1 twin',
    bedCount: 2,
    features: ['Private bathroom', 'TV', 'Double + twin bed'],
    price: null,
    images: [
      { name: 'double-twin', alt: 'Room with a quilted double bed and twin bed, framed Alaska art on the walls' },
      { name: 'double-twin-alt', alt: 'Bright room with a moose print double bed and a twin bed' },
    ],
    bookingUrl: `${BOOKING_URL}/?invtype_id=46149`,
  },
]

export const roomAmenities = [
  'Blackout curtains',
  'Smart TV',
  'Private bathroom with shower',
  'Heater and fan',
  'Desk',
  'Fridge and microwave in select rooms',
]

/* ---------------------------------------------------------------- Reviews */

// TODO: confirm star ratings for each review with the owner (Dana's Hotels.com review was 10/10)
export const reviews = [
  {
    title: 'Very knowledgeable and helpful',
    body: 'Denali RV Park staff know what to see, where to go, and who to call to doggie sit! The RV park has a beautiful trail which can be used to wander up the mountains and the sights from it are spectacular!',
    name: 'Bil Jines',
    from: 'United States',
    rating: 5,
  },
  {
    title: 'The staff were very pleasant and helpful',
    body: 'This little hotel and RV park is really rather cool... The room was small and cozy... The staff were very pleasant and helpful. Comfortable, great price and location.',
    name: 'Dana',
    from: 'Hotels.com · 10 out of 10',
    rating: 5,
  },
  {
    title: 'Lots of Pros',
    body: "The price is very reasonable, and we got a full hookup that included cable tv. Our site was level and clean and we had shade and a picnic table. Nice dog walk as well. Cleanest showers and bathrooms we've seen. The gift shop and staff were A+.",
    name: 'Skull76',
    from: 'United States',
    rating: 5,
  },
]
