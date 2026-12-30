export const PROFILE = {
  name: 'Sohan Reswal',
  shortName: 'Sohan',
  role: 'React Developer',
  headlineRole: 'Frontend Developer',
  company: 'The Loom',
  location: 'Delhi, India (110086)',
  email: 'rohanreswal8750@gmail.com',
  phone: '+91-9625778089',
  phoneHref: 'tel:+919625778089',
  linkedin: 'https://www.linkedin.com/in/its-dev-sohan',
  linkedinDisplay: 'linkedin.com/in/its-dev-sohan',
  github: 'https://github.com/rohanreswal',
  githubDisplay: 'github.com/rohanreswal',
  years: '4+',
  availability: 'Immediate Joiner · Open to On-site, Hybrid & Remote',
  summary:
    'Frontend Developer with 4+ years of experience building responsive, high-performance web applications with React.js, Next.js, JavaScript (ES6+) and GraphQL, including PWA e-commerce (PWA Studio) and Shopify. Skilled at turning Figma and Adobe XD designs into pixel-perfect, cross-browser, SEO-friendly interfaces with reusable components.',
};

export const SOCIALS = [
  {
    label: 'LinkedIn',
    href: PROFILE.linkedin,
    display: PROFILE.linkedinDisplay,
    external: true,
  },
  {
    label: 'GitHub',
    href: PROFILE.github,
    display: PROFILE.githubDisplay,
    external: true,
  },
  {
    label: 'Phone',
    href: PROFILE.phoneHref,
    display: PROFILE.phone,
    external: false,
  },
  {
    label: 'Email',
    href: `mailto:${PROFILE.email}`,
    display: PROFILE.email,
    external: false,
  },
];

export const HERO_PILLS = ['React.js', 'Next.js', 'GraphQL', 'PWA', '4+ yrs'];

export const EXPERIENCE = [
  {
    role: 'React Developer',
    company: 'The Loom',
    period: 'Mar 2025 – Present',
    location: 'Delhi, India',
    current: true,
    note: 'PWA ethnic fashion e-commerce · GraphQL & reusable UI architecture',
    highlights: [
      'Develop and maintain scalable, responsive React.js applications for theloom.in.',
      'Integrate GraphQL endpoints for dynamic product listing, detail, and shopping flows.',
      'Contributed to PWA features improving mobile UX and conversion rates.',
      'Build reusable components with Material UI, Tailwind CSS, and Styled Components.',
    ],
  },
  {
    role: 'Frontend Developer',
    company: 'Digilantern Pvt. Ltd.',
    period: 'Sep 2022 – Mar 2025',
    location: 'Delhi, India',
    current: false,
    note: 'Figma/XD to pixel-perfect code · Performance & SEO engineering',
    highlights: [
      'Converted Figma and Adobe XD designs into pixel-perfect, responsive web pages.',
      'Built mobile-first sites compatible across Chrome, Firefox, Safari, and Edge.',
      'Improved load speed via image optimization, minification, and removing render-blocking assets.',
      'Implemented SEO best practices including structured data, meta tags, and semantic HTML.',
    ],
  },
];

export const EDUCATION = [
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Indira Gandhi National Open University (IGNOU)',
    period: '2020 – 2023',
    detail: '',
  },
  {
    degree: 'Senior Secondary (12th), CBSE',
    institution: 'Govt. Boys Sr. Sec. School',
    period: '2018 – 2020',
    detail: 'Score: 89%',
  },
];

export const FOCUS_AREAS = [
  'React.js & Next.js',
  'PWA Studio & GraphQL',
  'Shopify Storefronts',
  'Tailwind CSS / MUI / Styled',
  'Core Web Vitals & SEO',
];

export const PROJECTS = [
  {
    id: '001',
    title: 'The Loom — Ethnic Fashion PWA',
    stack: 'React.js / GraphQL / PWA Studio / Tailwind CSS',
    description:
      'Scalable, PWA-based ethnic fashion e-commerce platform serving mobile-first shoppers. Integrated GraphQL endpoints across product listing, product detail, and shopping flows using modular, reusable React components.',
    url: 'https://theloom.in',
    domain: 'theloom.in',
    image: '/projects/the-loom.webp',
    cta: 'Live Project',
    tag: 'Current',
  },
  {
    id: '002',
    title: 'Nectar Innovations — Corporate Platform',
    stack: 'Next.js / Material UI / SEO',
    description:
      'SEO-friendly corporate website engineered with Next.js and Material UI. Crafted for crisp visual hierarchy, semantic HTML markup, fast server-rendered delivery, and responsive cross-browser layouts.',
    url: 'https://nectarinnovations.com',
    domain: 'nectarinnovations.com',
    image: '/projects/nectar-innovations.webp',
    cta: 'Live Project',
    tag: '',
  },
  {
    id: '003',
    title: 'ThinkChat — Real-Time Communication',
    stack: 'Next.js / Material UI / Interactive UI',
    description:
      'Real-time communication platform frontend built with Next.js and Material UI. Focused on smooth stateful interactions, clean visual clarity, and responsive layouts tailored for live messaging workflows.',
    url: 'https://thinkchat.io',
    domain: 'thinkchat.io',
    image: '/projects/thinkchat.webp',
    cta: 'Live Project',
    tag: '',
  },
  {
    id: '004',
    title: 'Lantern Meds — Custom Shopify Storefront',
    stack: 'Shopify / Liquid / Custom Checkout',
    description:
      'Custom Shopify e-commerce storefront designed with tailored merchandising modules and an optimized checkout flow focused on clarity, trust, and friction-free mobile conversions.',
    url: 'https://lanternmeds.com',
    domain: 'lanternmeds.com',
    image: '/projects/lantern-meds.webp',
    cta: 'Live Project',
    tag: '',
  },
  {
    id: '005',
    title: 'Cosmosheer — E-Commerce Theme Customization',
    stack: 'Shopify / Responsive Theme / CSS3',
    description:
      'Responsive Shopify theme customization delivering refined editorial presentation, seamless mobile navigation, and fast-loading product collections tuned for everyday shoppers.',
    url: 'https://cosmosheer.com',
    domain: 'cosmosheer.com',
    image: '/projects/cosmosheer.webp',
    cta: 'Live Project',
    tag: '',
  },
  {
    id: '006',
    title: 'Eternelle Aesthetics — Beauty & Wellness',
    stack: 'HTML5 / CSS3 / JavaScript / SASS',
    description:
      'Pixel-perfect beauty and wellness web experience translated from design mockups with modular SASS architecture, fluid responsiveness, and refined micro-interactions across modern browsers.',
    url: 'https://eternelleaesthetics.in',
    domain: 'eternelleaesthetics.in',
    image: '/projects/eternelle-aesthetics.webp',
    cta: 'Live Project',
    tag: '',
  },
  {
    id: '007',
    title: 'Dr. Sandhya Bala Clinic — Healthcare Web',
    stack: 'HTML5 / CSS3 / JavaScript / Performance',
    description:
      'Fast-loading, accessible healthcare website engineered with optimized images, minified assets, structured data, and semantic HTML for reliable cross-browser performance and strong SEO.',
    url: 'https://drsandhyabala.com',
    domain: 'drsandhyabala.com',
    image: '/projects/sandhya-bala-clinic.webp',
    cta: 'Live Project',
    tag: '',
  },
];

const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons';

export const SKILL_CATEGORIES = [
  {
    link: '#skills',
    text: 'Languages & Frameworks',
    items: [
      { name: 'JavaScript (ES6+)', icon: `${DEVICON}/javascript/javascript-original.svg` },
      { name: 'React.js', icon: `${DEVICON}/react/react-original.svg` },
      { name: 'Next.js', icon: `${DEVICON}/nextjs/nextjs-original.svg`, invert: true },
      { name: 'GraphQL', icon: `${DEVICON}/graphql/graphql-plain.svg` },
      { name: 'HTML5', icon: `${DEVICON}/html5/html5-original.svg` },
      { name: 'CSS3', icon: `${DEVICON}/css3/css3-original.svg` },
      { name: 'SASS / SCSS', icon: `${DEVICON}/sass/sass-original.svg` },
      { name: 'jQuery', icon: `${DEVICON}/jquery/jquery-original.svg` },
    ],
  },
  {
    link: '#skills',
    text: 'UI & Styling',
    items: [
      { name: 'Tailwind CSS', icon: `${DEVICON}/tailwindcss/tailwindcss-original.svg` },
      { name: 'Material UI', icon: `${DEVICON}/materialui/materialui-original.svg` },
      { name: 'Bootstrap', icon: `${DEVICON}/bootstrap/bootstrap-original.svg` },
      { name: 'Styled Components', icon: null, badge: 'SC' },
      { name: 'Responsive Design', icon: null, badge: 'RD' },
      { name: 'Accessibility', icon: null, badge: 'A11Y' },
    ],
  },
  {
    link: '#skills',
    text: 'E-Commerce & Performance',
    items: [
      { name: 'PWA Studio', icon: null, badge: 'PWA' },
      { name: 'Shopify', icon: null, badge: 'SHP' },
      { name: 'WordPress', icon: `${DEVICON}/wordpress/wordpress-plain.svg`, invert: true },
      { name: 'SEO & Schema', icon: null, badge: 'SEO' },
      { name: 'Cross-Browser', icon: null, badge: 'CB' },
      { name: 'Core Web Vitals', icon: null, badge: 'CWV' },
    ],
  },
  {
    link: '#skills',
    text: 'Tools & Design Handoff',
    items: [
      { name: 'Git', icon: `${DEVICON}/git/git-original.svg` },
      { name: 'GitHub', icon: `${DEVICON}/github/github-original.svg`, invert: true },
      { name: 'GitLab', icon: `${DEVICON}/gitlab/gitlab-original.svg` },
      { name: 'VS Code', icon: `${DEVICON}/vscode/vscode-original.svg` },
      { name: 'Figma', icon: `${DEVICON}/figma/figma-original.svg` },
      { name: 'Adobe XD', icon: `${DEVICON}/xd/xd-original.svg` },
      { name: 'Cursor AI', icon: null, badge: 'AI' },
    ],
  },
];

export const STATS = [
  {
    value: 4,
    suffix: '+',
    label: 'YEARS EXPERIENCE',
    description:
      'Building responsive, high-performance web applications using React.js, Next.js, JavaScript, GraphQL, PWA Studio, and Shopify.',
  },
  {
    value: 7,
    suffix: '+',
    label: 'PROJECTS DELIVERED',
    description:
      'Developing e-commerce platforms, business websites, healthcare websites, and modern web applications with a focus on performance and user experience.',
  },
  {
    value: 100,
    suffix: '%',
    label: 'PIXEL-PERFECT DEVELOPMENT',
    description:
      'Transforming Figma and Adobe XD designs into visually accurate, responsive, and user-friendly interfaces with attention to every detail.',
  },
  {
    value: 1,
    suffix: ':1',
    label: 'SUPPORT & MAINTENANCE',
    description:
      'Providing personalized post-launch support, ongoing maintenance, bug fixes, and continuous improvements to keep your applications running smoothly.',
  },
];

export const WORKFLOW_STEPS = [
  { step: 'Discover', detail: 'Figma specs & user flows' },
  { step: 'Architect', detail: 'Modular components & data' },
  { step: 'Build', detail: 'Pixel-perfect React UI' },
  { step: 'Optimize', detail: 'Speed, SEO & accessibility' },
  { step: 'Ship', detail: 'Cross-browser QA & launch' },
];

export const NOW_COLUMNS = [
  {
    no: '01',
    title: 'Currently Shipping',
    points: [
      'Scalable React.js storefronts for theloom.in',
      'GraphQL-driven PLP, PDP & cart experiences',
      'PWA improvements lifting mobile UX & conversions',
    ],
  },
  {
    no: '02',
    title: 'Core Craft',
    points: [
      'Reusable UI with Material UI, Tailwind & Styled',
      'Image, CSS/JS & render-blocking optimization',
      'Semantic HTML, structured data & WCAG hygiene',
    ],
  },
  {
    no: '03',
    title: 'Open To',
    points: [
      'Frontend / React.js / Next.js Developer roles',
      'Immediate joiner · Delhi, India (110086)',
      'On-site, Hybrid & Remote product teams',
    ],
  },
];

export const NAV_ITEMS = [
  { label: 'About', href: '#about', number: '01' },
  { label: 'Work', href: '#work', number: '02' },
  { label: 'Skills', href: '#philosophy', number: '03' },
  { label: 'Now', href: '#now', number: '04' },
  { label: 'Contact', href: '#contact', number: '05' },
];
