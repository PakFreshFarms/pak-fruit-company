/**
 * THE WALTER METHOD: SITE CONTENT
 * ------------------------------------------------------------------
 * All editable business content lives in this file: contact details,
 * services, testimonials, credentials and navigation.
 * Anything marked PLACEHOLDER needs real information before launch.
 */
import type { ImageMetadata } from 'astro';

import heroSuperyacht from '@/images/hero-superyacht.jpg';
import yachtDeck from '@/images/yacht-deck.jpg';
import privateGym from '@/images/private-gym.jpg';
import estateGym from '@/images/estate-gym.jpg';
import alpineHiking from '@/images/alpine-hiking.jpg';
import coastalCycling from '@/images/coastal-cycling.jpg';
import trailRunning from '@/images/trail-running.jpg';
import spaInterior from '@/images/spa-interior.jpg';
import recoverySuite from '@/images/recovery-suite.jpg';
import p1 from '@/images/portfolio-01.jpg';
import p2 from '@/images/portfolio-02.jpg';
import p3 from '@/images/portfolio-03.jpg';
import p4 from '@/images/portfolio-04.jpg';
import p5 from '@/images/portfolio-05.jpg';
import p6 from '@/images/portfolio-06.jpg';

export const site = {
  name: 'The Walter Method',
  founder: 'Ben Walter',
  url: 'https://thewaltermethod.co.uk',
  tagline: 'Private Wellness Consultancy',
  description:
    'A private wellness consultancy built for those who demand the highest standards. Discreet, bespoke, and available wherever in the world you are.',
  experience: '10+ years',
  email: 'ben@thewaltermethod.co.uk',
  location: 'Based London, UK · Available globally',
  city: 'London',
  country: 'GB',
  // SAMPLE: Ofcom fictional number. Replace with Ben's WhatsApp number, digits only (e.g. 447700900000)
  whatsapp: '447700900123',
  // SAMPLE: opens an email titled "Discovery call". Replace with Ben's Calendly (or similar) booking link
  calendly: 'mailto:ben@thewaltermethod.co.uk?subject=Discovery%20call%20request',
  social: {
    linkedin: 'https://www.linkedin.com/in/ben-walter-15a97993/',
    instagram: 'https://www.instagram.com/the.waltermethod/',
  },
  analytics: {
    // PLACEHOLDER: set ONE of these to enable analytics. Leave empty to disable.
    plausibleDomain: '', // e.g. 'thewaltermethod.co.uk'
    ga4Id: '', // e.g. 'G-XXXXXXXXXX'
  },
} as const;

export const nav = [
  { label: 'The Method', href: '/the-method/' },
  { label: 'Services', href: '/services/' },
  { label: 'About', href: '/about/' },
  { label: 'Client Stories', href: '/client-stories/' },
  { label: 'Journal', href: '/journal/' },
];

export const marqueeKeywords = [
  'Residential Coaching',
  'Private Estate',
  'Superyacht',
  'Family Office',
  'Principal Service',
  'Strength & Conditioning',
  'Global Travel',
  'Nutrition',
  'Recovery',
  'Wellness Design',
];

export const stats = [
  { value: '10+', label: 'Years coaching' },
  { value: 'Private', label: 'Clients only' },
  { value: 'Global', label: 'Availability' },
];

export const principles = [
  {
    title: 'Discretion',
    text: 'Your privacy is non-negotiable. Absolute confidentiality, always, with every client, in every setting.',
  },
  {
    title: 'Precision',
    text: 'No templates. Every programme is built from the ground up around your physiology, schedule, and goals.',
  },
  {
    title: 'Adaptability',
    text: 'From a fully equipped private gym to a yacht at anchor, world-class coaching in any environment.',
  },
  {
    title: 'Results',
    text: 'Measurable, sustainable progress. Reviewed regularly, adjusted quietly, and built to last well beyond the next season.',
  },
];

export const processSteps = [
  {
    title: 'Private Consultation',
    text: 'A confidential conversation about your goals, your routine and the places you spend your time.',
  },
  {
    title: 'Assessment',
    text: 'A thorough look at movement, strength, conditioning and recovery, so every decision is grounded in your physiology.',
  },
  {
    title: 'Bespoke Programme',
    text: 'A plan written for you alone, shaped around your schedule, your residences and the equipment available.',
  },
  {
    title: 'Ongoing Support',
    text: 'Continual refinement, in person and remotely, wherever you are in the world.',
  },
];

export interface Service {
  slug: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  summary: string;
  intro: string;
  metaTitle: string;
  metaDescription: string;
  image: ImageMetadata;
  imageAlt: string;
  whoFor: string[];
  included: string[];
  how: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
}

export const services: Service[] = [
  {
    slug: 'residential-coaching',
    title: 'Residential & Retained Coaching',
    shortTitle: 'Residential Coaching',
    eyebrow: 'Private homes & estates',
    summary:
      'Dedicated in-person coaching at your private home or estate, available on a retained basis for principals and family offices.',
    intro:
      'A residential personal trainer who works around your household rather than the other way round. Sessions take place in your own gym or estate, on your schedule, with the same coach every time and complete confidentiality throughout.',
    metaTitle: 'Residential Personal Trainer London & Worldwide | The Walter Method',
    metaDescription:
      'Private, retained personal training at your home or estate. A discreet residential personal trainer for principals, families and family offices, in London and worldwide.',
    image: estateGym,
    imageAlt: 'A quiet private estate gym with natural light falling across the training floor',
    whoFor: [
      'Principals who want a dedicated coach without the disruption of public gyms',
      'Family offices arranging wellness support for a household or wider family',
      'Families who would like every member, from parents to children, looked after by one trusted coach',
      'Clients who move between residences and need continuity from one home to the next',
    ],
    included: [
      'Bespoke weekly programme',
      'In-home or estate gym sessions',
      'Priority access and scheduling',
      'Full household and family coverage',
      'Absolute confidentiality',
    ],
    how: [
      { title: 'Introduction', text: 'A private conversation with you or your office to understand the household, the residences and what you would like to achieve.' },
      { title: 'Assessment', text: 'An in-person assessment for each person being coached, alongside a review of the training space and equipment.' },
      { title: 'Retained schedule', text: 'A regular rhythm of sessions agreed around your diary, with priority access when plans change.' },
      { title: 'Review', text: 'Progress is reviewed together at regular intervals and the programme refined accordingly.' },
    ],
    faqs: [
      { q: 'What does a retained arrangement involve?', a: 'A retained arrangement reserves Ben\'s time for your household on an ongoing basis, with priority scheduling and the flexibility to follow you between residences. The exact structure is agreed privately during the first consultation.' },
      { q: 'Do you work with family offices directly?', a: 'Yes. Many arrangements are made through a family office, private office or PA. Ben is comfortable working within existing household procedures and signing NDAs where required.' },
      { q: 'Can you coach more than one member of the family?', a: 'Yes. Full household coverage is part of the service, and each person receives a programme written for them.' },
      { q: 'Is the service available outside London?', a: 'Yes. Ben is based in London and available globally, including country estates and international residences.' },
    ],
  },
  {
    slug: 'yacht-and-travel',
    title: 'Yacht & Travel',
    shortTitle: 'Yacht & Travel',
    eyebrow: 'At sea & abroad',
    summary:
      'The same uncompromising standard at sea or abroad, experienced across private and charter superyachts on the world\'s major cruising grounds.',
    intro:
      'Several years as a fleet personal trainer aboard private and charter superyachts mean Ben understands life on board: limited space, changing conditions, guest schedules and the discretion expected of crew. Your training continues properly, wherever the season takes you.',
    metaTitle: 'Superyacht Personal Trainer | Yacht & Travel Coaching | The Walter Method',
    metaDescription:
      'An experienced superyacht personal trainer for owners, guests and charter. Space-adaptive programming, equipment sourcing and coaching on extended voyages worldwide.',
    image: yachtDeck,
    imageAlt: 'The open aft deck of a superyacht at anchor with calm water beyond',
    whoFor: [
      'Yacht owners who want consistent coaching on board through the season',
      'Charter guests looking for a trainer for the duration of a trip',
      'Captains and management companies seeking an experienced wellness coach for owners and guests',
      'Principals travelling between residences who want their routine to travel with them',
    ],
    included: [
      'Space-adaptive programming',
      'Equipment sourcing and setup',
      'Availability for extended voyages',
      'Global availability',
    ],
    how: [
      { title: 'Brief', text: 'A conversation with you, your captain or your office about the itinerary, the guests and the space available on board.' },
      { title: 'Preparation', text: 'Equipment is specified and sourced in advance, and programmes are written to suit deck, gym and shore conditions.' },
      { title: 'On board', text: 'Coaching continues through the voyage, adapting to weather, schedules and time ashore.' },
      { title: 'Continuity', text: 'When you disembark, the programme carries on remotely or at your next residence.' },
    ],
    faqs: [
      { q: 'Have you worked on superyachts before?', a: 'Yes. Ben spent several years as a fleet personal trainer across multiple private and charter superyachts, so he is familiar with crew protocol, guest privacy and training in confined or moving spaces.' },
      { q: 'What if the yacht has no gym?', a: 'Programmes are built around whatever space exists, from a sun deck to a beach club. Where useful, Ben can recommend and source compact equipment that stows easily.' },
      { q: 'Can you join for a full season?', a: 'Extended voyages and full seasons can be discussed. Availability is limited and arranged privately.' },
      { q: 'Do you travel for land-based trips too?', a: 'Yes. The same service applies to travel between residences, hotels and private retreats anywhere in the world.' },
    ],
  },
  {
    slug: 'wellness-space-design',
    title: 'Gym & Wellness Space Design',
    shortTitle: 'Wellness Space Design',
    eyebrow: 'Residences, yachts & hospitality',
    summary:
      'Design and specification of private wellness spaces, gyms, spas and recovery suites for residences, yachts and hospitality, built around how you train, recover and live.',
    intro:
      'Private gym design that starts with the person using the room. Ben brings a coach\'s understanding of training and recovery to the planning stage, so every piece of equipment earns its place and the space works as well in ten years as it does on the day it opens.',
    metaTitle: 'Private Gym Design & Wellness Space Specification | The Walter Method',
    metaDescription:
      'Private gym design, spa and recovery suite specification for residences, superyachts and hospitality. Concept to completion, built around how you train and recover.',
    image: spaInterior,
    imageAlt: 'A calm private spa interior with soft stone finishes and arched alcoves',
    whoFor: [
      'Owners building or refurbishing a residence with a dedicated gym or spa',
      'Yacht owners and shipyards planning a new build or refit wellness area',
      'Architects and interior designers who want specialist input on training and recovery spaces',
      'Hospitality projects creating a private wellness offer for guests',
    ],
    included: [
      'Private gym and spa design',
      'Equipment specification and supply',
      'Residences, yachts and hospitality',
      'Concept to completion',
    ],
    how: [
      { title: 'Discovery', text: 'Understanding how the space will be used, by whom, and how it fits into the wider property or vessel.' },
      { title: 'Concept', text: 'A layout and equipment concept developed with your architect, designer or shipyard.' },
      { title: 'Specification', text: 'Detailed specification and supply of equipment, flooring, recovery technology and finishes.' },
      { title: 'Completion', text: 'Oversight through installation and a handover session so the space is ready to use from day one.' },
    ],
    faqs: [
      { q: 'Do you work alongside architects and interior designers?', a: 'Yes. Ben works as part of the wider project team, contributing specialist knowledge of training and recovery while respecting the overall design direction.' },
      { q: 'Can you design wellness spaces on yachts?', a: 'Yes. Yacht gyms need careful thought about weight, motion, stowage and ventilation, and Ben\'s time on board informs every recommendation.' },
      { q: 'Do you supply equipment?', a: 'Equipment can be specified and supplied as part of the service, chosen on suitability rather than brand loyalty.' },
      { q: 'How early should you be involved?', a: 'As early as possible. Input at concept stage avoids costly changes later, though Ben can also help refine an existing plan.' },
    ],
  },
  {
    slug: 'wellness-retreats',
    title: 'Wellness Retreats',
    shortTitle: 'Wellness Retreats',
    eyebrow: 'Active escapes',
    summary:
      'Bespoke active retreats designed around your goals, from multi-day hiking expeditions and cycling tours to running escapes in extraordinary landscapes.',
    intro:
      'Luxury wellness retreats built around movement. Each one is designed privately for you, your family or a small group, with routes, pacing, recovery and logistics planned in full so that all you need to do is arrive.',
    metaTitle: 'Luxury Wellness Retreats: Hiking, Cycling & Running | The Walter Method',
    metaDescription:
      'Private luxury wellness retreats: guided hiking expeditions, cycling tours and running escapes in extraordinary landscapes. Fully planned around your goals.',
    image: alpineHiking,
    imageAlt: 'A high alpine trail leading towards snow-capped peaks',
    whoFor: [
      'Individuals who want a restorative, active break with expert guidance',
      'Families looking for a shared challenge in a remarkable setting',
      'Small private groups and family offices arranging an annual retreat',
      'Clients preparing for a personal goal such as a marathon, sportive or trek',
    ],
    included: [
      'Hiking and trekking expeditions',
      'Cycling tours and road routes',
      'Running and trail escapes',
      'Fully planned and guided',
    ],
    how: [
      { title: 'Conversation', text: 'Your goals, preferred landscapes, dates and the level of challenge you want.' },
      { title: 'Design', text: 'A private itinerary with routes, pacing, recovery, nutrition and accommodation considered together.' },
      { title: 'Preparation', text: 'A build-up programme in the weeks before you travel so you arrive ready to enjoy it.' },
      { title: 'Guided retreat', text: 'Ben leads and coaches throughout, adjusting each day to how you feel.' },
    ],
    faqs: [
      { q: 'Do I need to be very fit?', a: 'No. Each retreat is designed around your current level and goals, with a preparation programme beforehand.' },
      { q: 'Where do retreats take place?', a: 'Anywhere suited to your goals, from mountain ranges to coastal roads. Destinations are chosen with you.' },
      { q: 'Can the whole family come?', a: 'Yes. Routes can be planned with options so that everyone is challenged appropriately.' },
      { q: 'Is accommodation included?', a: 'Retreats are fully planned, and accommodation and logistics can be arranged to your standards or coordinated with your own travel team.' },
    ],
  },
];

export const portfolio = [
  // SAMPLE projects: replace titles, locations and images with real (and client-approved) work.
  { title: 'Private residence gym', location: 'Townhouse, Mayfair', type: 'Residence', image: p1 },
  { title: 'Spa and recovery suite', location: 'Country estate, Surrey', type: 'Residence', image: p2 },
  { title: 'Sun deck training area', location: '60m motor yacht, Mediterranean', type: 'Yacht', image: p3 },
  { title: 'Cold plunge and sauna', location: 'Private chalet, Verbier', type: 'Residence', image: p4 },
  { title: 'Guest wellness studio', location: 'Boutique hotel, Lake Como', type: 'Hospitality', image: p5 },
  { title: 'Owner\'s gym refit', location: '45m sailing yacht, Caribbean', type: 'Yacht', image: p6 },
];

export const itineraries = [
  // SAMPLE itineraries: illustrative only, adjust to the retreats Ben actually offers.
  { title: 'High Alpine Trek', duration: '5 days', place: 'Sample · The Alps', text: 'Hut-to-hut walking at altitude, with daily mobility, recovery and mountain kitchen nutrition.', image: alpineHiking, alt: 'Alpine trail with mountains in the distance' },
  { title: 'Coastal Road Tour', duration: '4 days', place: 'Sample · Mediterranean coast', text: 'Quiet coastal roads and climbs, a support vehicle throughout and recovery sessions each evening.', image: coastalCycling, alt: 'A road curving along a coastline above the sea' },
  { title: 'Trail Running Escape', duration: '3 days', place: 'Sample · Highlands', text: 'Guided trail runs over wild terrain, technique coaching and restorative sessions in between.', image: trailRunning, alt: 'Open high ground with a running trail across it' },
];

export const testimonials = [
  {
    quote:
      'Ben brings a rare combination of technical excellence and genuine care. He doesn\'t just build a programme and hand it over, he stays invested in your progress. Whether things go smoothly or challenges arise, his response is always thoughtful and adaptive. That consistency is what sets him apart.',
    author: 'Private client',
    location: 'LA',
  },
  {
    quote:
      'Ben\'s approach extends well beyond one-on-one coaching. When my son needed support with his performance, Ben stepped in and travelled alongside us, ensuring every goal was met. That level of commitment and follow-through is rare. He\'s become a trusted part of our family\'s approach to performance and wellbeing.',
    author: 'Private client',
    location: 'London',
  },
];

export const caseStudies = [
  // SAMPLE: illustrative case studies for the preview. Ben to replace with real, anonymised and client-approved work.
  { label: 'Family office · Residential', title: 'Retained coaching for a London household', challenge: 'A family of five with busy, changing diaries wanted one trusted coach for every generation, across a London townhouse and a country estate.', approach: 'A retained schedule with individual programmes for each family member, sessions in both home gyms and a single point of contact through the family office.', outcome: 'Consistent training through the year, with each programme adapted as school terms, travel and work commitments changed.', image: estateGym },
  { label: 'Owner · Superyacht', title: 'A Mediterranean season on board', challenge: 'An owner wanted to keep training properly through a summer at sea, with guests on board and a compact gym below deck.', approach: 'Space-adaptive programming using the sun deck and beach club, compact equipment sourced before departure and sessions planned around the itinerary.', outcome: 'Training continued without interruption through the season and carried on remotely once the owner returned ashore.', image: yachtDeck },
  { label: 'Residence · Design', title: 'A private gym and recovery suite', challenge: 'A new-build residence needed a training space and recovery suite that would suit two very different users.', approach: 'Layout and equipment concept developed with the architect, then full specification of gym equipment, sauna, cold plunge and finishes.', outcome: 'A calm, practical space handed over ready to use, with an induction session for the household.', image: recoverySuite },
];

export const credentials = [
  { icon: 'diploma', title: 'Level 3 Diploma in Personal Training', text: 'Nationally recognised qualification in personal training.' },
  { icon: 'shield', title: 'CIMSPA Registered', text: 'Registered with the Chartered Institute for the Management of Sport and Physical Activity.' },
  { icon: 'anchor', title: 'Yacht Fleet Wellness Coach', text: 'Private and charter superyachts, multiple vessels.' },
  { icon: 'key', title: 'HNW Private Clientele', text: 'CEOs, entrepreneurs, celebrities and high net worth principals.' },
  { icon: 'compass', title: 'WSC Wellness Consultant', text: 'Design and specification of private wellness spaces for residences, yachts and hospitality.' },
];

export const enquiryOptions = {
  services: [...services.map((s) => s.title), 'Not sure yet'],
  timeframes: ['As soon as possible', 'Within 1 month', '1 to 3 months', '3 to 6 months', 'Just exploring'],
  householdSizes: ['Just me', '2 people', '3 to 5 people', '6 or more'],
  referral: ['Recommendation', 'Family office or PA', 'Yacht captain or crew', 'Instagram', 'LinkedIn', 'Search engine', 'Other'],
};

export { heroSuperyacht, privateGym, recoverySuite, coastalCycling };
