// ──────────────────────────────────────────────────────────────────────────────
// INAMIGOS FOUNDATION — SITE DATA (Single Source of Truth)
// ──────────────────────────────────────────────────────────────────────────────

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Causes', href: '#causes' },
  { label: 'Volunteers', href: '#volunteers' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Stories', href: '#stories' },
  { label: 'Events', href: '#events' },
  { label: 'Contact', href: '#contact' },
];

export const HERO_STATS = [
  { target: 5000, suffix: '+', label: 'Children Educated' },
  { target: 12000, suffix: '+', label: 'Trees Planted' },
  { target: 250, suffix: '+', label: 'Active Volunteers' },
];

export const CAUSES = [
  {
    id: 'education',
    image: '/images/1743051485.jpg',
    tag: 'Education',
    title: 'BachpanSala — Free Child Education',
    desc: 'Providing foundational literacy, learning kits, and mentorship to underprivileged children across rural centers.',
    raised: 39000,
    goal: 50000,
    percent: 78,
    cta: 'Sponsor a Child',
    causeName: 'BachpanSala Education Drive',
  },
  {
    id: 'environment',
    image: '/images/1740818641.jpg',
    tag: 'Environment',
    title: 'Udaan & Green Earth Initiative',
    desc: 'Urban and rural afforestation drives targeting 15,000 native tree saplings for ecological balance.',
    raised: 31000,
    goal: 50000,
    percent: 62,
    cta: 'Plant Saplings',
    causeName: 'Green Earth Afforestation Initiative',
  },
  {
    id: 'relief',
    image: '/images/1738236598.jpg',
    tag: 'Relief',
    title: 'Community Food & Warmth Drive',
    desc: 'Distributing warm clothing, blankets, and essential nutrition kits to homeless families during harsh weather.',
    raised: 42500,
    goal: 50000,
    percent: 85,
    cta: 'Support Relief',
    causeName: 'Community Relief Drive',
  },
  {
    id: 'healthcare',
    image: '/images/1738238698.jpg',
    tag: 'Healthcare',
    title: 'Voluntary Blood Donation & Medical Camp',
    desc: 'Organizing voluntary blood donation drives and free health checkup camps in rural villages.',
    raised: 45000,
    goal: 50000,
    percent: 90,
    cta: 'Sponsor Camp',
    causeName: 'Blood Donation & Medical Camp',
  },
];

export const ABOUT_FEATURES = [
  {
    title: 'BachpanSala Schools',
    desc: 'Free learning centers giving street children a path to formal schooling.',
  },
  {
    title: 'Government Verified',
    desc: 'NITI Aayog DARPAN registered with transparent financial audits.',
  },
];

export const VOLUNTEERS = [
  {
    name: 'Shanya Sharma',
    role: 'Education Drive Lead',
    image: '/images/1738237675.jpg',
    category: 'education',
    linkedin: 'https://linkedin.com',
  },
  {
    name: 'Aarav Mehta',
    role: 'Tree Plantation Lead',
    image: '/images/1738237853.jpg',
    category: 'environment',
    linkedin: 'https://linkedin.com',
  },
  {
    name: 'Priya Verma',
    role: 'Event Coordinator',
    image: '/images/1738237659.jpeg',
    category: 'operations',
    linkedin: 'https://linkedin.com',
  },
  {
    name: 'Rohan Gupta',
    role: 'Mentorship Volunteer',
    image: '/images/1738237839.jpeg',
    category: 'education',
    linkedin: 'https://linkedin.com',
  },
  {
    name: 'Ananya Singh',
    role: 'Eco-Drive Lead',
    image: '/images/1738237744.jpg',
    category: 'environment',
    linkedin: 'https://linkedin.com',
  },
  {
    name: 'Kabir Das',
    role: 'Field Logistics',
    image: '/images/1738237965.jpg',
    category: 'operations',
    linkedin: 'https://linkedin.com',
  },
];

export const GALLERY_ITEMS = [
  { image: '/images/1743051485.jpg', title: 'BachpanSala Class Drive', desc: 'Teaching foundational reading & math to street children.' },
  { image: '/images/1740818641.jpg', title: 'Tree Plantation Drive', desc: 'Planting 500 native saplings in urban park zones.' },
  { image: '/images/1738236598.jpg', title: 'Humanitarian Relief', desc: 'Distributing warm meals & ration kits to homeless families.' },
  { image: '/images/1738238698.jpg', title: 'Blood Donation Camp', desc: 'Collecting 120+ units of blood for local hospital blood banks.' },
  { image: '/images/1738238755.JPG', title: 'Winter Clothes Drive', desc: 'Providing sweaters & blankets to children in chilly weather.' },
  { image: '/images/1738299164.jpg', title: 'Save Birds Campaign', desc: 'Installing earthen water pots for urban birds during summer.' },
  { image: '/images/1738054440.jpg', title: 'Youth Mentorship', desc: 'Career guidance & soft skills training for volunteers.' },
  { image: '/images/1738054458.jpg', title: 'Stationery Kit Drive', desc: 'Distributing school bags, notebooks, and pens to students.' },
  { image: '/images/1738054473.jpg', title: 'Free Health Checkup', desc: 'Doctor consultations and free basic health screening.' },
];

export const STORIES = [
  {
    image: '/images/1738238698.jpg',
    title: 'Why Education Breaks the Poverty Cycle',
    desc: 'How early literacy programs in BachpanSala centers help children transition into government formal schools.',
  },
  {
    image: '/images/1738299164.jpg',
    title: 'Save Birds Summer Water Drive 2025',
    desc: 'Over 500 earthen water pots installed across balconies and tree branches to save urban avian wildlife.',
  },
  {
    image: '/images/1740818641.jpg',
    title: 'Afforestation Drive: 12,000 Trees Planted',
    desc: 'A deep dive into how our youth volunteer network monitors sapling survival rates over 24 months.',
  },
];

export const EVENTS = [
  {
    image: '/images/1738236598.jpg',
    day: '22',
    month: 'MAR',
    year: '2026',
    title: 'World Water Conservation Rally',
    desc: 'Clean water distribution awareness drive and rain harvest installation workshop.',
    causeName: 'Register for Water Rally',
  },
  {
    image: '/images/1740818641.jpg',
    day: '15',
    month: 'APR',
    year: '2026',
    title: 'Mega Blood & Health Camp 2026',
    desc: 'Free health checkup camp and voluntary blood donation drive in partnership with local hospitals.',
    causeName: 'Register for Blood Donation Camp',
  },
];

export const CONTACT_INFO = {
  address: 'InAmigos Foundation, Main Road, Gwalior, Madhya Pradesh - 474001, India',
  phone: '+91 7999800164',
  phoneHours: 'Mon – Sat, 9:00 AM – 6:00 PM',
  email: 'inamigosfoundation@gmail.com',
};

export const SOCIAL_LINKS = [
  { platform: 'Twitter', url: 'https://twitter.com/inamigos_ngo', icon: 'x-twitter' },
  { platform: 'LinkedIn', url: 'https://linkedin.com/company/inamigos-foundation', icon: 'linkedin' },
  { platform: 'Instagram', url: 'https://instagram.com/inamigos_foundation', icon: 'instagram' },
  { platform: 'Facebook', url: 'https://facebook.com/inamigosfoundation', icon: 'facebook' },
];

export const FOOTER_QUICK_LINKS = [
  { label: 'About Us', href: '#about' },
  { label: 'Active Causes', href: '#causes' },
  { label: 'Volunteer Team', href: '#volunteers' },
  { label: 'Ground Gallery', href: '#gallery' },
  { label: 'Contact Us', href: '#contact' },
];

export const FOOTER_LEGAL_LINKS = [
  { label: 'Privacy Policy', href: '#' },
  { label: 'Terms & Conditions', href: '#' },
  { label: '80G Tax Exemption Cert', href: '#' },
  { label: 'Annual Audit Reports', href: '#' },
  { label: 'DARPAN Registration', href: '#' },
];
