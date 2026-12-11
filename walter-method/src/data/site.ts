/**
 * All editable site content lives here: contact details, services,
 * testimonials, credentials and navigation. Edit this file, rebuild, done.
 *
 * Anything marked PLACEHOLDER must be replaced before launch
 * (see the checklist in README.md).
 */
import type { ImageMetadata } from 'astro';

import serviceResidential from '@/assets/images/service-residential.jpg';
import serviceYacht from '@/assets/images/service-yacht.jpg';
import serviceDesign from '@/assets/images/service-design.jpg';
import serviceRetreats from '@/assets/images/service-retreats.jpg';
import portfolio1 from '@/assets/images/portfolio-1.jpg';
import portfolio2 from '@/assets/images/portfolio-2.jpg';
import portfolio3 from '@/assets/images/portfolio-3.jpg';
import portfolio4 from '@/assets/images/portfolio-4.jpg';
import portfolio5 from '@/assets/images/portfolio-5.jpg';
import portfolio6 from '@/assets/images/portfolio-6.jpg';
import retreatHiking from '@/assets/images/retreat-hiking.jpg';
import retreatCycling from '@/assets/images/retreat-cycling.jpg';
import retreatRunning from '@/assets/images/retreat-running.jpg';

export const site = {
  name: 'The Walter Method',
  founder: 'Ben Walter',
  url: 'https://thewaltermethod.co.uk',
  tagline:
    'A private wellness consultancy built for those who demand the highest standards. Discreet, bespoke, and available wherever in the world you are.',
  description:
    'Private personal training, superyacht coaching, private gym design and luxury wellness retreats for principals, families and family offices. Based in London, available globally.',
  location: 'Based London, UK · Available globally',
  email: 'ben@thewaltermethod.co.uk',
  // PLACEHOLDER: replace with Ben's WhatsApp number in international format, digits only.
  whatsapp: '440000000000',
  // PLACEHOLDER: replace with the real Calendly (or similar) booking link.
  calendly: 'https://calendly.com/the-walter-method/discovery-call',
  social: {
    linkedin: 'https://www.linkedin.com/in/ben-walter-15a97993/',
    instagram: 'https://www.instagram.com/the.waltermethod/',
  },
  /**
   * Analytics. Leave both empty to load nothing.
   * Plausible: set the domain, e.g. 'thewaltermethod.co.uk'.
   * GA4: set the measurement id, e.g. 'G-XXXXXXX'.
   * A form submission fires 'Enquiry' (Plausible) / 'generate_lead' (GA4).
   */
  analytics: {
    plausibleDomain: '', // PLACEHOLDER
    ga4Id: '', // PLACEHOLDER
  },
  ogImage: '/og/default.jpg',
} as const;

export const nav = [
  { label: 'The Method', href: '/the-method' },
  { label: 'Services', href: '/services' },
  { label: 'About Ben', href: '/about' },
  { label: 'Client Stories', href: '/client-stories' },
  { label: 'Journal', href: '/journal' },
] as const;

export const marquee = [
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
    text: 'Measurable, sustainable progress. Clear markers agreed at the outset and reviewed quietly as the work unfolds.',
  },
];

export const process = [
  {
    title: 'Private Consultation',
    text: 'A confidential conversation with Ben, by phone or in person, to understand your goals, your household and the way you live.',
  },
  {
    title: 'Assessment',
    text: 'A thorough review of movement, strength, conditioning, recovery and lifestyle, so the work starts from an accurate picture.',
  },
  {
    title: 'Bespoke Programme',
    text: 'A programme written for you alone, shaped around your calendar, your residences and wherever you happen to be.',
  },
  {
    title: 'Ongoing Support',
    text: 'Continuous refinement, in person and remotely, with the same standard of care whether you are at home, at sea or abroad.',
  },
];

export type Faq = { q: string; a: string };

export type Service = {
  slug: string;
  title: string;
  short: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  image: ImageMetadata;
  imageAlt: string;
  whoFor: string[];
  included: string[];
  howItWorks: { title: string; text: string }[];
  faqs: Faq[];
};

export const services: Service[] = [
  {
    slug: 'residential-coaching',
    title: 'Residential & Retained Coaching',
    short:
      'Dedicated in-person coaching at your private home or estate, available on a retained basis for principals and family offices.',
    metaTitle: 'Residential Personal Trainer London | Retained Coaching',
    metaDescription:
      'Private, residential personal training at your home or estate. Retained coaching for principals, families and family offices in London and worldwide.',
    intro:
      'Coaching that lives where you do. Ben works in person at your private residence or estate, on a schedule built around yours, with the discretion a private household expects.',
    image: serviceResidential,
    imageAlt: 'A quiet private gym with tall windows and natural light falling across the floor',
    whoFor: [
      'Principals who want a dedicated coach without leaving home',
      'Families who would like every member of the household looked after',
      'Family offices arranging wellbeing support for a principal and their household',
      'Clients moving between residences who need continuity of care',
    ],
    included: [
      'Bespoke weekly programme',
      'In-home or estate gym sessions',
      'Priority access and scheduling',
      'Full household and family coverage',
      'Absolute confidentiality',
    ],
    howItWorks: [
      { title: 'Introduction', text: 'A private conversation to understand the household, the residences and what matters most.' },
      { title: 'Arrangement', text: 'An agreed rhythm of sessions, whether several times a week or on a retained, on-call basis.' },
      { title: 'Coaching', text: 'Sessions at your home or estate gym, with programmes adapted for each member of the family.' },
      { title: 'Review', text: 'Regular, quiet check-ins on progress, with adjustments as your calendar and goals change.' },
    ],
    faqs: [
      {
        q: 'What does a retained arrangement mean?',
        a: 'A retained arrangement reserves Ben’s time for your household. You receive priority scheduling, availability around travel and a single point of contact for every member of the family.',
      },
      {
        q: 'Do you work with staff and family offices directly?',
        a: 'Yes. Many arrangements are made through a private office, estate manager or PA. Ben is used to working within a household team and its protocols.',
      },
      {
        q: 'Do we need a fully equipped gym?',
        a: 'No. Ben can work with whatever space you have, and if you would like to create or improve a private gym he can design and specify it as part of the work.',
      },
      {
        q: 'Will you sign a non-disclosure agreement?',
        a: 'Yes, and as a matter of course. Confidentiality is part of every engagement whether or not an NDA is in place.',
      },
    ],
  },
  {
    slug: 'yacht-travel',
    title: 'Yacht & Travel',
    short:
      'The same uncompromising standard at sea or abroad, experienced across private and charter superyachts on the world’s major cruising grounds.',
    metaTitle: 'Superyacht Personal Trainer | Yacht & Travel Coaching',
    metaDescription:
      'An experienced superyacht personal trainer for private and charter yachts. Space-adaptive programming, equipment setup and coaching for extended voyages worldwide.',
    intro:
      'Ben spent several years as a fleet personal trainer aboard some of the world’s largest private and charter superyachts. He understands life on board, the rhythm of a season and how to keep standards high in limited space.',
    image: serviceYacht,
    imageAlt: 'The teak aft deck of a superyacht looking out to a calm sea',
    whoFor: [
      'Owners and guests on private superyachts',
      'Charter guests who want coaching for the length of their trip',
      'Captains and management companies looking after a principal’s wellbeing',
      'Principals travelling between residences, events and time zones',
    ],
    included: [
      'Space-adaptive programming',
      'Equipment sourcing and setup',
      'Availability for extended voyages',
      'Global availability',
    ],
    howItWorks: [
      { title: 'Briefing', text: 'A conversation with the principal, captain or management company about the vessel, itinerary and guests.' },
      { title: 'Preparation', text: 'An assessment of the available space and, where needed, sourcing and installing the right equipment.' },
      { title: 'On board', text: 'Coaching on deck, in the gym or ashore, fitted around guests, crew routines and the itinerary.' },
      { title: 'Continuity', text: 'A programme that carries on after disembarkation, so progress made at sea is not lost on land.' },
    ],
    faqs: [
      {
        q: 'Have you worked on board before?',
        a: 'Yes. Ben worked for several years as a fleet personal trainer across multiple private and charter superyachts, so he is familiar with life on board, crew protocols and the discretion expected of a yacht team.',
      },
      {
        q: 'Can you train guests on a yacht without a gym?',
        a: 'Yes. Programmes are written for the space available, from the sun deck to a tender beach club, and a compact equipment package can be specified and set up before departure.',
      },
      {
        q: 'Are you available for a full season or a single charter?',
        a: 'Both. Ben can join for a short charter, a set number of weeks or an extended voyage, depending on availability.',
      },
      {
        q: 'Do you travel with clients on land as well?',
        a: 'Yes. Ben regularly travels with principals and families between residences, events and competitions.',
      },
    ],
  },
  {
    slug: 'wellness-space-design',
    title: 'Gym & Wellness Space Design',
    short:
      'Design and specification of private wellness spaces, gyms, spas and recovery suites for residences, yachts and hospitality.',
    metaTitle: 'Private Gym Design & Wellness Space Specification',
    metaDescription:
      'Private gym design, spa and recovery suite specification for residences, superyachts and hospitality. From concept to completion, built around how you train and live.',
    intro:
      'A private gym should be built around how you train, recover and live, not around a catalogue. Ben designs and specifies wellness spaces as a coach first, so every piece earns its place.',
    image: serviceDesign,
    imageAlt: 'A calm recovery suite with arched alcoves reflected in still water',
    whoFor: [
      'Owners building or renovating a private residence',
      'Shipyards, designers and owners’ teams planning a yacht gym or spa',
      'Architects and interior designers who want a specialist on the team',
      'Hotels, members’ clubs and private hospitality projects',
    ],
    included: [
      'Private gym and spa design',
      'Equipment specification and supply',
      'Residences, yachts and hospitality',
      'Concept to completion',
    ],
    howItWorks: [
      { title: 'Brief', text: 'Understanding who will use the space, how they train and recover, and the character of the property.' },
      { title: 'Concept', text: 'Layout, flow and a considered equipment list, prepared alongside your architect or designer.' },
      { title: 'Specification', text: 'Detailed specification, supplier liaison and procurement, with finishes chosen to suit the interior.' },
      { title: 'Completion', text: 'Installation oversight and a handover session, so the space is ready to use from the first day.' },
    ],
    faqs: [
      {
        q: 'Do you work with our architect and interior designer?',
        a: 'Yes. Ben usually joins an existing project team, contributing the training and recovery expertise while your designers lead on the interior.',
      },
      {
        q: 'Can you design a gym for a yacht?',
        a: 'Yes. Yacht gyms bring their own constraints of weight, motion, ventilation and space, which Ben knows well from his years at sea.',
      },
      {
        q: 'Do you supply the equipment?',
        a: 'Ben specifies and sources equipment from trusted suppliers and can manage procurement and installation on your behalf.',
      },
      {
        q: 'How early should we involve you?',
        a: 'As early as possible. Decisions about floor loading, ceiling height, ventilation and water are far easier to make at the drawing stage.',
      },
    ],
  },
  {
    slug: 'wellness-retreats',
    title: 'Wellness Retreats',
    short:
      'Bespoke active retreats designed around your goals, from multi-day hiking expeditions and cycling tours to running escapes in extraordinary landscapes.',
    metaTitle: 'Luxury Wellness Retreats | Private Active Retreats',
    metaDescription:
      'Bespoke luxury wellness retreats: private hiking expeditions, cycling tours and running escapes, fully planned and guided for individuals, families and small groups.',
    intro:
      'Time away, used well. Ben designs private retreats that combine purposeful training with remarkable places, planned in every detail and guided from start to finish.',
    image: serviceRetreats,
    imageAlt: 'Alpine ridges under a pale sky, the setting for a private hiking retreat',
    whoFor: [
      'Individuals who want a focused reset in an inspiring setting',
      'Families looking for an active holiday with real purpose',
      'Small private groups and executive teams',
      'Clients preparing for a marathon, triathlon or sportive',
    ],
    included: [
      'Hiking and trekking expeditions',
      'Cycling tours and road routes',
      'Running and trail escapes',
      'Fully planned and guided',
    ],
    howItWorks: [
      { title: 'Intention', text: 'Agreeing what the retreat is for, whether that is rest, a challenge or preparation for an event.' },
      { title: 'Design', text: 'Choosing the landscape, route, pace and accommodation to suit the group.' },
      { title: 'Preparation', text: 'A short training block beforehand so everyone arrives ready to enjoy it.' },
      { title: 'The retreat', text: 'Fully guided days with coaching, recovery and nutrition looked after throughout.' },
    ],
    faqs: [
      {
        q: 'Where do retreats take place?',
        a: 'Anywhere that suits the goal. Mountain ranges, coastal roads and long-distance trails are all possible, and each route is planned from scratch.',
      },
      {
        q: 'Do I need to be very fit to join?',
        a: 'No. Retreats are designed around the people taking part, and a preparation block beforehand makes sure everyone arrives ready.',
      },
      {
        q: 'Who looks after logistics?',
        a: 'Ben plans the retreat and works with trusted local partners on accommodation, transfers and support, so you only need to arrive.',
      },
      {
        q: 'Can a retreat be combined with a yacht charter?',
        a: 'Yes. Coastal rides, island hikes and trail runs fit naturally around a charter itinerary.',
      },
    ],
  },
];

/** PLACEHOLDER projects for the design portfolio. Replace titles, notes and images with real work. */
export const portfolio = [
  { title: 'Private residence gym', place: 'PLACEHOLDER location', note: 'Strength and conditioning studio', image: portfolio1 },
  { title: 'Recovery suite', place: 'PLACEHOLDER location', note: 'Sauna, cold plunge and treatment room', image: portfolio2 },
  { title: 'Superyacht deck gym', place: 'PLACEHOLDER vessel', note: 'Open-air training area', image: portfolio3 },
  { title: 'Country estate studio', place: 'PLACEHOLDER location', note: 'Pilates and mobility room', image: portfolio4 },
  { title: 'Penthouse training room', place: 'PLACEHOLDER location', note: 'Compact performance gym', image: portfolio5 },
  { title: 'Hotel spa concept', place: 'PLACEHOLDER location', note: 'Hospitality wellness floor', image: portfolio6 },
];

/** Sample itineraries. Replace with real routes as they are finalised. */
export const itineraries = [
  {
    title: 'Alpine Traverse',
    kind: 'Hiking',
    duration: '5 days',
    text: 'Hut to hut through high mountain passes, with strength sessions at dawn and recovery each evening.',
    image: retreatHiking,
  },
  {
    title: 'Coastal Road Ride',
    kind: 'Cycling',
    duration: '4 days',
    text: 'Quiet coastal roads and long climbs, with support vehicle, mechanic and coaching on every stage.',
    image: retreatCycling,
  },
  {
    title: 'Forest Trail Escape',
    kind: 'Running',
    duration: '3 days',
    text: 'Trail running through ancient woodland, paired with mobility work, good food and proper rest.',
    image: retreatRunning,
  },
];

export const testimonials = [
  {
    quote:
      'Ben brings a rare combination of technical excellence and genuine care. He doesn’t just build a programme and hand it over, he stays invested in your progress. Whether things go smoothly or challenges arise, his response is always thoughtful and adaptive. That consistency is what sets him apart.',
    author: 'Private client',
    location: 'LA',
  },
  {
    quote:
      'Ben’s approach extends well beyond one-on-one coaching. When my son needed support with his performance, Ben stepped in and travelled alongside us, ensuring every goal was met. That level of commitment and follow-through is rare. He’s become a trusted part of our family’s approach to performance and wellbeing.',
    author: 'Private client',
    location: 'London',
  },
];

/** PLACEHOLDER case studies. Ben to replace with anonymised, approved stories. */
export const caseStudies = [
  {
    label: 'Family office · Residential',
    title: 'PLACEHOLDER: A retained household programme',
    text: 'PLACEHOLDER. Describe the brief, the approach and the outcome in two or three sentences. Keep the client anonymous and avoid any detail that could identify them.',
  },
  {
    label: 'Superyacht · Season',
    title: 'PLACEHOLDER: Coaching through a Mediterranean season',
    text: 'PLACEHOLDER. Describe the vessel type (not the name), the guests and how the programme adapted to life on board.',
  },
  {
    label: 'Design · Residence',
    title: 'PLACEHOLDER: A private gym and recovery suite',
    text: 'PLACEHOLDER. Describe the property type, the space and what the finished gym made possible for the household.',
  },
];

export const credentials = [
  { icon: 'diploma', title: 'Level 3 Diploma in Personal Training', text: 'Fully qualified personal trainer.' },
  { icon: 'shield', title: 'CIMSPA Registered', text: 'Registered with the Chartered Institute for the Management of Sport and Physical Activity.' },
  { icon: 'anchor', title: 'Yacht Fleet Wellness Coach', text: 'Private and charter superyachts, multiple vessels.' },
  { icon: 'key', title: 'HNW Private Clientele', text: 'CEOs, entrepreneurs, celebrities and high net worth principals.' },
  { icon: 'compass', title: 'WSC Wellness Consultant', text: 'Design and specification of private wellness spaces for residences, yachts and hospitality.' },
] as const;

export const enquiryOptions = {
  services: [
    ...services.map((s) => s.title),
    'Not sure yet',
  ],
  timeframes: ['As soon as possible', 'Within 1 month', '1 to 3 months', '3 to 6 months', 'Just exploring'],
  householdSizes: ['Just me', '2 people', '3 to 4 people', '5 or more', 'Not applicable'],
  heardFrom: ['Recommendation', 'Family office or PA', 'Yacht captain or crew', 'Instagram', 'LinkedIn', 'Search engine', 'Other'],
};
