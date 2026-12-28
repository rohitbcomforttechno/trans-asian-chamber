export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  backdrop: string;
}

export interface Pillar {
  id: string;
  index: string;
  title: string;
  description: string;
  icon: 'compass' | 'users' | 'globe';
}

export interface Commandment {
  number: string;
  title: string;
  detail: string;
}

export interface VipEntry {
  id: string;
  image: string;
  category: 'diplomatic' | 'civic' | 'culture';
  name: string;
  role: string;
  caption: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  image: string;
  highlights: string[];
  description: string;
}

export interface MilestoneItem {
  number: string;
  title: string;
  description: string;
}

export interface CertificationItem {
  id: string;
  image: string;
  code: string;
  title: string;
  issuer: string;
  year: string;
}

export interface TradeHub {
  name: string;
  country: string;
  lat: number;
  lon: number;
  region: string;
  isPrimary?: boolean;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'innovation',
    eyebrow: 'Est. 24 February 1999 · Mumbai',
    title: 'Where Innovation Meets Opportunity.',
    description:
      'From local startups to international ventures, TACCI supports every stage of enterprise evolution. Through expert guidance, trade facilitation, and diplomatic connections, we unlock potential beyond borders.',
    ctaLabel: 'Become A Member',
    backdrop: '/assets/images/hero/banner3.jpg',
  },
  {
    id: 'partnerships',
    eyebrow: '70+ Countries · One Global Family',
    title: 'Empowering Global Business Partnerships.',
    description:
      'Our network spans 70+ countries, creating bridges between entrepreneurs, corporations, and diplomatic missions. We foster sustainable, cross-border collaboration built on trust, integrity, and shared growth.',
    ctaLabel: 'Become A Member',
    backdrop: '/assets/images/hero/banner.jpg',
  },
  {
    id: 'vision',
    eyebrow: 'Business Through Friendship',
    title: 'Strength in Network, Purpose in Vision.',
    description:
      'Driven by a commitment to fair commerce and lasting progress, TACCI unites diverse industries and cultures under one banner. We shape tomorrow’s trade leaders through strategic alliances.',
    ctaLabel: 'Become A Member',
    backdrop: '/assets/images/hero/banner1.jpg',
  },
];

export const PILLARS: Pillar[] = [
  {
    id: 'agile',
    index: '01',
    title: 'Agile Business Solutions',
    description:
      'We help businesses pivot and grow through strategic, real-time solutions tailored to evolving global markets and cross-border challenges.',
    icon: 'compass',
  },
  {
    id: 'member-first',
    index: '02',
    title: 'Member-First Engagement',
    description:
      'Our dedicated team provides hands-on support and personalized guidance to every member—ensuring impactful, long-term commercial success.',
    icon: 'users',
  },
  {
    id: 'global-reach',
    index: '03',
    title: 'Global Reach & Partnerships',
    description:
      'Tap into an extensive chamber network across 70+ countries to discover new markets, build diplomatic relationships, and drive international growth.',
    icon: 'globe',
  },
];

export const TEN_COMMANDMENTS: Commandment[] = [
  {
    number: '01',
    title: 'Expand Global Exports & Imports',
    detail:
      'To promote exports and imports from Hindustan, all over the world, particularly in emerging and untapped international markets.',
  },
  {
    number: '02',
    title: 'Encourage Market Discovery',
    detail:
      'To encourage Hindustanis to travel to new countries to explore trade corridors and seek sustainable new markets.',
  },
  {
    number: '03',
    title: 'Safeguard Fair Business Practices',
    detail:
      'To monitor fair business practices in transactions between developed and developing countries to prevent unethical financial exploitation.',
  },
  {
    number: '04',
    title: 'Pragmatic Environmental Action',
    detail:
      'To take up environmental issues in developing countries with a pragmatic, solution-oriented approach.',
  },
  {
    number: '05',
    title: 'Promote Ecological Awareness',
    detail:
      'To promote awareness toward ecology and environment among professionals and industrialists in developing countries with active global support.',
  },
  {
    number: '06',
    title: 'Champion Quality Standards',
    detail:
      'To promote a quality-conscious attitude among manufacturers and industrialists across developing economies.',
  },
  {
    number: '07',
    title: 'Cultivate Progressive Work Culture',
    detail:
      'To promote disciplined, ethical work culture among manufacturers and industrialists in developing nations.',
  },
  {
    number: '08',
    title: 'Honor Research & Innovation Talent',
    detail:
      'To acknowledge talents in Research & Development across eco-sciences, industrial growth, and public welfare, offering them support and a global platform.',
  },
  {
    number: '09',
    title: 'Advance Development Finance',
    detail:
      'To promote a Trans Asian Bank for development projects in developing countries under the guidelines of the World Bank and IMF.',
  },
  {
    number: '10',
    title: 'Support Public Health Priorities',
    detail:
      'To promote population balance in Hindustan and other developing countries alongside essential public health priorities.',
  },
];

export const TRADE_HUBS: TradeHub[] = [
  { name: 'Mumbai', country: 'Hindustan (India)', lat: 19.076, lon: 72.8777, region: 'Global Headquarters', isPrimary: true },
  { name: 'Lisbon', country: 'Portugal', lat: 38.7223, lon: -9.1393, region: 'Europe' },
  { name: 'London', country: 'United Kingdom', lat: 51.5072, lon: -0.1276, region: 'Europe' },
  { name: 'Istanbul', country: 'Turkiye', lat: 41.0082, lon: 28.9784, region: 'Eurasia' },
  { name: 'Muscat', country: 'Sultanate of Oman', lat: 23.588, lon: 58.3829, region: 'Middle East' },
  { name: 'Dubai', country: 'UAE', lat: 25.2048, lon: 55.2708, region: 'Middle East' },
  { name: 'Cairo', country: 'Egypt (Misr)', lat: 30.0444, lon: 31.2357, region: 'North Africa' },
  { name: 'Addis Ababa', country: 'Ethiopia', lat: 9.03, lon: 38.74, region: 'East Africa' },
  { name: 'Pretoria', country: 'South Africa', lat: -25.7479, lon: 28.2293, region: 'Southern Africa' },
  { name: 'Buenos Aires', country: 'Argentina', lat: -34.6037, lon: -58.3816, region: 'South America' },
  { name: 'Singapore', country: 'Singapore', lat: 1.3521, lon: 103.8198, region: 'Southeast Asia' },
  { name: 'Ulaanbaatar', country: 'Mongolia', lat: 47.8864, lon: 106.9057, region: 'East Asia' },
  { name: 'Seoul', country: 'South Korea', lat: 37.5665, lon: 126.978, region: 'East Asia' },
  { name: 'Tokyo', country: 'Japan', lat: 35.6762, lon: 139.6503, region: 'East Asia' },
];

export const VIPS: VipEntry[] = [
  {
    id: 'portugal',
    image: '/assets/images/vips/vip_WhatsApp_Image_2025-07-31_at_3.50.55_PM_20251005_153042.jpg',
    category: 'diplomatic',
    name: 'H.E. Shri. João Ribeiro de Almeida',
    role: 'Ambassador of Portugal',
    caption: 'With H.E. Shri. João Ribeiro de Almeida, Ambassador of Portugal.',
  },
  {
    id: 'oman',
    image: '/assets/images/vips/vip_WhatsApp_Image_2025-07-31_at_3.46.15_PM_20251005_153025.jpg',
    category: 'diplomatic',
    name: 'Shri. Jamil Al-Balushi',
    role: 'Consul General of Sultanate of Oman',
    caption: 'With Shri. Jamil Al-Balushi, Consul General of Sultanate of Oman.',
  },
  {
    id: 'argentina',
    image: '/assets/images/vips/vip_WhatsApp_Image_2025-07-31_at_3.28.39_PM_20251005_152927.jpg',
    category: 'diplomatic',
    name: 'H.E. Shri. Mariano Agustin Caucino',
    role: 'Ambassador of Argentina',
    caption: 'With H.E. Shri. Mariano Agustin Caucino, Ambassador of Argentina.',
  },
  {
    id: 'south-africa',
    image: '/assets/images/vips/vip_WhatsApp_Image_2025-07-31_at_4.06.02_PM_20251005_153101.jpg',
    category: 'diplomatic',
    name: 'H.E. Prof. Anil Sooklaal',
    role: 'High Commissioner of South Africa',
    caption: 'With H.E. Prof. Anil Sooklaal, High Commissioner of South Africa.',
  },
  {
    id: 'ethiopia-egypt',
    image: '/assets/images/vips/vip_WhatsApp_Image_2025-07-31_at_3.20.27_PM_20251005_152827.jpg',
    category: 'diplomatic',
    name: 'Ambassadors of Ethiopia & Egypt',
    role: 'H.E. Fesseva Shawel Gebre & H.E. Kamaal Z. Galaal',
    caption: 'With H.E. Shri. Fesseva Shawel Gebre, Ambassador of Ethiopia, and H.E. Shri. Kamaal Z. Galaal, Ambassador of Misr-Egypt.',
  },
  {
    id: 'turkiye',
    image: '/assets/images/vips/vip_WhatsApp_Image_2025-07-31_at_5.18.04_PM_20251005_153223.jpg',
    category: 'diplomatic',
    name: 'Shri. Kemalettin Eriygur',
    role: 'Consul General of Turkiye',
    caption: 'With Shri. Kemalettin Eriygur, Consul General of Turkiye, and Dr. Sonchaaphaa-Waishaalee Bhide.',
  },
  {
    id: 'raahul-naarwekar',
    image: '/assets/images/vips/vip_WhatsApp_Image_2025-07-31_at_3.26.57_PM_20251005_152908.jpg',
    category: 'civic',
    name: 'Shri. Raahul Naarwekar',
    role: 'Speaker, Vidhan Sabha, Maharashtra',
    caption: 'With Shri. Raahul Naarwekar, Chairman of Vidhan Sabha of Maharashtra Government, and Dr. Sonchaaphaa-Waishaalee Bhide.',
  },
  {
    id: 'bhooshan-gagraanee',
    image: '/assets/images/vips/vip_WhatsApp_Image_2025-07-31_at_4.09.52_PM_20251005_153118.jpg',
    category: 'civic',
    name: 'Shri. Bhooshan Gagraanee, IAS',
    role: 'Commissioner of Mumbai',
    caption: 'With Shri. Bhooshan Gagraanee, IAS, Commissioner of Mumbai, and Dr. Sonchaaphaa-Waishaalee Bhide.',
  },
  {
    id: 'graham-london',
    image: '/assets/images/vips/vip_WhatsApp_Image_2025-07-31_at_3.38.36_PM_20251005_152940.jpg',
    category: 'diplomatic',
    name: 'Shri. Graham London & Shri. Prakaash Baal Joshee',
    role: 'International President (UK) & Visual Arts Chair',
    caption: 'Inaugurating an Art Exhibition at Jehangir Art Gallery with Graphic Designer Shri. Graham London (UK), International President of TACCI, and Artist Shri. Prakaash Baal Joshee.',
  },
  {
    id: 'ganapati-yaadaw',
    image: '/assets/images/vips/vip_WhatsApp_Image_2025-07-31_at_4.35.30_PM_20251005_153138.jpg',
    category: 'civic',
    name: 'Dr. Ganapati Yaadaw, Padmashree',
    role: 'Environmental Club of India, Pune',
    caption: 'Symbolically felicitated by Padmashree Dr. Ganapati Yaadaw at the Environmental Club of India event in Pune, with Shri. Ganpatraaw Appaasaajeb Paateel.',
  },
  {
    id: 'ajit-maraatthe',
    image: '/assets/images/vips/vip_WhatsApp_Image_2025-07-31_at_3.24.52_PM_20251005_152839.jpg',
    category: 'civic',
    name: 'Dr. Ajit Maraatthe',
    role: 'Global Entrepreneurs’ Forum Award',
    caption: 'Receiving the Award for Promoting International Trade, Commerce & Industry from Global Entrepreneurs’ Forum in the hands of Dr. Ajit Maraatthe.',
  },
  {
    id: 'rawikiran-paraadkar',
    image: '/assets/images/vips/vip_WhatsApp_Image_2025-07-31_at_5.13.56_PM_20251005_153211.jpg',
    category: 'civic',
    name: 'Shri. Rawikiran Paraadkar',
    role: 'Retired Assistant Commissioner of Police',
    caption: 'With retired Assistant Commissioner of Police Shri. Rawikiran Paraadkar and Dr. Sonchaaphaa-Waishaalee Bhide.',
  },
  {
    id: 'purushottam-berde',
    image: '/assets/images/vips/vip_WhatsApp_Image_2025-07-31_at_5.10.46_PM_20251005_153154.jpg',
    category: 'culture',
    name: 'Shri. Purushottam Berde',
    role: 'Stage, Film & Television Personality',
    caption: 'With renowned Stage, Film & TV personality Shri. Purushottam Berde and Dr. Sonchaaphaa-Waishaalee Bhide.',
  },
  {
    id: 'ajit-deswandikar',
    image: '/assets/images/vips/vip_WhatsApp_Image_2025-07-31_at_3.41.13_PM_20251005_152959.jpg',
    category: 'culture',
    name: 'Shri. Ajit Deswandikar',
    role: 'Renowned Visual Artist',
    caption: 'Being felicitated by well-known artist Shri. Ajit Deswandikar at his solo art exhibition.',
  },
  {
    id: 'meeraa-limaye',
    image: '/assets/images/vips/vip_WhatsApp_Image_2025-07-31_at_3.17.41_PM_20251005_152735.jpg',
    category: 'culture',
    name: 'Dr. (Smt.) Meeraa Limaye & Pt. Bharat Balwallee',
    role: 'Academic & Classical Music Felicitation',
    caption: 'With Pandit Bharat Balwallee felicitating Dr. (Smt.) Meeraa Limaye on earning her Ph.D. at age 72 alongside painter Shri. Prakaash Baal Joshee.',
  },
  {
    id: 'somnaath-parab',
    image: '/assets/images/vips/vip_WhatsApp_Image_2025-07-31_at_5.21.54_PM_20251005_153236.jpg',
    category: 'culture',
    name: 'Shri. Somnaath Parab',
    role: 'Folk Singer & Cultural Tribute',
    caption: 'With folk singer Shri. Somnaath Parab at the remembrance ceremony of patriotic music director late Shri. Wasant Desaai.',
  },
  {
    id: 'neelaa-rawindr-bhide',
    image: '/assets/images/vips/vip_WhatsApp_Image_2025-07-31_at_5.25.37_PM_20251005_153248.jpg',
    category: 'culture',
    name: 'Sou. Neelaa & Shri. Rawindr Bhide',
    role: 'Renowned Singer & Community Gathering',
    caption: 'At the Bhide Community get-together with Sou. Neelaa, a well-known singer, and Shri. Rawindr Bhide.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'business-assistance',
    index: '01',
    title: 'Business Assistance',
    subtitle: 'Strategic Consulting',
    image: '/assets/images/services/business_assistance.jpg',
    description: 'Actionable advisory helping emerging and established enterprises streamline operations and scale with confidence.',
    highlights: ['Operational efficiency consulting', 'SME advisory services'],
  },
  {
    id: 'exports-imports',
    index: '02',
    title: 'Exports & Imports Promotion',
    subtitle: 'International Market Advisory',
    image: '/assets/images/services/exports_import.jpg',
    description: 'End-to-end facilitation across documentation, trade compliance, and verified diplomatic partner sourcing.',
    highlights: ['Trade documentation & compliance support', 'Market entry strategy & partner sourcing'],
  },
  {
    id: 'joint-ventures',
    index: '03',
    title: 'Joint Ventures & Collaborations',
    subtitle: 'Alliance & Partnership Development',
    image: '/assets/images/services/joint_collaboration.jpg',
    description: 'Connecting capital, expertise, and industrial capabilities across borders to structure durable partnerships.',
    highlights: ['Structuring cross-border collaborations & M&A', 'Facilitating joint ventures for global expansion'],
  },
  {
    id: 'technology-transfers',
    index: '04',
    title: 'Technology Transfers',
    subtitle: 'Smart Technology Integration',
    image: '/assets/images/services/transform_technology.jpg',
    description: 'Enabling sustainable industrial modernization through cross-border technology sourcing and IP licensing.',
    highlights: ['Tech sourcing & seamless system integration', 'IP licensing advisory'],
  },
];

export const PERSONALITIES_GALLERY = Array.from({ length: 15 }, (_, idx) => ({
  id: `person-${idx + 1}`,
  image: `/assets/images/placeholder/person-${idx + 1}.jpg`,
  title: `Distinguished Felicitation ${String(idx + 1).padStart(2, '0')}`,
  subtitle: 'TACCI Honour & Diplomatic Ceremony',
}));

export const FUTURE_MILESTONES: MilestoneItem[] = [
  {
    number: '01',
    title: 'Global Expansion',
    description: 'Establish presence in new countries and regions to broaden our international network and trade reach.',
  },
  {
    number: '02',
    title: 'Membership Growth',
    description: 'Expand our member base by attracting visionary businesses across diverse industries and geographies.',
  },
  {
    number: '03',
    title: 'Trade Facilitation',
    description: 'Facilitate international trade agreements and partnerships that unlock cross-border commercial opportunities.',
  },
  {
    number: '04',
    title: 'Technology Integration',
    description: 'Deploy advanced digital platforms to enhance member communication, collaboration, and advisory services.',
  },
  {
    number: '05',
    title: 'Policy Advocacy',
    description: 'Advocate constructively for policies that foster international trade, economic growth, and fair commerce.',
  },
  {
    number: '06',
    title: 'Innovation Hub',
    description: 'Build an innovation platform encouraging research, development, and collaboration among member enterprises.',
  },
  {
    number: '07',
    title: 'Educational Training Programs',
    description: 'Expand structured executive education equipping members with essential global business capabilities.',
  },
  {
    number: '08',
    title: 'Cross-Cultural Training Programs',
    description: 'Offer cross-cultural advisory helping businesses navigate international negotiations with respect and clarity.',
  },
  {
    number: '09',
    title: 'International Events',
    description: 'Host international conferences, trade fairs, and diplomatic summits to showcase members and attract investment.',
  },
];

export const METRICS = [
  { value: 26, suffix: '+', label: 'Years Experience' },
  { value: 70, suffix: '+', label: 'Countries Connected' },
  { value: 1200, suffix: '+', label: 'Members Worldwide' },
  { value: 30, suffix: '+', label: 'Global Delegations' },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cfbp',
    image: '/assets/images/certifications/mission-vision.jpeg',
    code: 'CFBP · L-A-044',
    title: 'Council For Fair Business Practices',
    issuer: 'Life Membership Certificate',
    year: '2003',
  },
  {
    id: 'gatis',
    image: '/assets/images/certifications/transService.jpeg',
    code: 'GATIS · No.3',
    title: 'Global Alliance for Trade in Services',
    issuer: 'Official Acceptance Letter',
    year: '2022',
  },
  {
    id: 'tiranga',
    image: '/assets/images/certifications/hargartiranga.jpeg',
    code: 'MOI · AZADI',
    title: 'Har Ghar Tiranga Appreciation',
    issuer: 'Presented to Dr. Sanjay Bhide',
    year: '2022',
  },
  {
    id: 'ieee',
    image: '/assets/images/certifications/IEEE.jpeg',
    code: 'IEEE · BOMBAY',
    title: 'E-Waste Conclave Guest of Honour',
    issuer: 'IEEE Bombay Section Plaque',
    year: '2024',
  },
];

export const BENEFITS: string[] = [
  'Genuine partnerships for Export, Import, and Technology Transfers',
  'Establishing enduring international executive connections',
  'Legitimate overseas business trade inquiries facilitated by diplomatic offices worldwide',
  'Delegations from various nations actively advocating for trade prospects',
  'Curated outbound chamber delegations exploring trade opportunities across global markets',
];

export const CONTACT_INFO = {
  organization: 'Trans Asian Chamber of Commerce & Industry',
  shortName: 'TACCI',
  address: '301, Hind Service Industrial Estate, Jaambhekar Maharaj Path, Dadar Chowpatty, Mumbai - 400028, Maharashtra, Hindustaan.',
  phones: ['+91 9967064687', '+91 9820964687'],
  emails: ['info@transasianchamber.org', 'transasian.hindustaan@gmail.com'],
  socials: [
    { name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=100064381461389' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/company/transasianchamber/?viewAsMember=true' },
    { name: 'WhatsApp', url: 'https://wa.me/919820964687' },
    { name: 'Instagram', url: 'https://www.instagram.com/transasianchamber/' },
    { name: 'X', url: 'https://x.com/TransAsianCC' },
    { name: 'YouTube', url: 'https://www.youtube.com/@transasianchamberofcommerc5038' },
  ],
};
