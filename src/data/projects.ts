import type { Project } from './types.ts';

export const projects: Project[] = [
  {
    id: 'dval',
    image: { src: '/images/projects/dval.png', alt: 'Three illustrated eyes in contrasting color palettes', width: 736, height: 1237 },
    title: 'DVAL: Dynamic Visual Accessibility Layer',
    kind: 'Team project',
    status: 'Ongoing',
    period: 'Ongoing',
    summary:
      'A team of five is developing a real-time, personalized color correction tool for people with Color Vision Deficiency (CVD), under faculty supervision.',
    highlights: [
      'Developed the DeepCVD frontend: an interactive dashboard using HTML and JavaScript with a Flask API.',
      'The dashboard includes an Ishihara color-vision test and a real-time recoloring studio.',
    ],
    stack: ['HTML', 'JavaScript', 'Flask API'],
    links: [
      { label: 'Live', href: 'https://cvd-result-ui.vercel.app' },
      { label: 'Code', href: 'https://github.com/hsanjida/CVD-Result-UI' },
    ],
  },
  {
    id: 'wcc',
    image: { src: '/images/projects/wcc.png', alt: 'We Can Change homepage in Bangla with an event photograph and community statistics', width: 1902, height: 937 },
    title: 'We Can Change: NGO Volunteer Platform',
    kind: 'Community platform',
    status: 'In development',
    period: 'In development',
    summary:
      'A community and volunteer platform for an NGO, organized into five wings: Education, Health, Sports, Culture and Heritage.',
    highlights: [
      'Volunteer sign-up and attendance tracking.',
      'Admin panel and community issue reporting.',
    ],
    stack: ['Next.js'],
    links: [
      { label: 'Live', href: 'https://wcc-web-chi.vercel.app' },
      { label: 'Code', href: 'https://github.com/hsanjida/WCC_Web' },
    ],
  },
  {
    id: 'devstack',
    image: { src: '/images/projects/devstack.png', alt: 'Dev Stack Builder technology catalog and stack selection panel', width: 1738, height: 944 },
    title: 'Dev Stack Builder',
    kind: 'Interactive web app',
    status: 'Completed',
    period: 'Live',
    summary:
      'An interactive React app for browsing technologies and assembling a personalized development stack.',
    highlights: [
      'Built with React, Vite and Tailwind CSS.',
    ],
    stack: ['React', 'Vite', 'Tailwind CSS'],
    links: [
      {
        label: 'Live',
        href: 'https://agent-6aa7a0f8c5c59a2b84dc1--dulcet-chaja-4a7ada.netlify.app',
      },
      { label: 'Code', href: 'https://github.com/hsanjida/DevStack' },
    ],
  },
  {
    id: 'pizza-hub',
    title: 'PizzaHub',
    kind: 'Food discovery platform',
    summary: 'A frontend for discovering neighborhood pizzerias and browsing pizza menus in Dhaka.',
    highlights: [
      'Browse menu categories including classic pizzas, vegetarian pizzas, and sides.',
      'Explore featured menu items from local kitchens.',
    ],
    stack: [],
    links: [
      { label: 'Live', href: 'https://pizza-hub-client-mu.vercel.app/' },
      { label: 'Code', href: 'https://github.com/hsanjida/pizza-hub-client' },
    ],
    image: {
      src: '/images/projects/pizza-hub.png',
      alt: 'PizzaHub homepage with a pizza photo, menu categories, and a featured menu section',
      width: 1303,
      height: 917,
    },
  },
  {
    id: 'proyash',
    title: 'Proyash',
    kind: 'Community volunteering platform',
    summary: 'A frontend for finding community service drives and hosting neighborhood initiatives across Bangladesh.',
    highlights: [
      'Discover upcoming drives by category, including donation, plantation, clean-up, healthcare, and education.',
      'View event details and RSVP or host a new initiative.',
    ],
    stack: [],
    links: [
      { label: 'Live', href: 'https://proyash-client.vercel.app/' },
      { label: 'Code', href: 'https://github.com/hsanjida/proyash-client' },
    ],
    image: {
      src: '/images/projects/proyash.png',
      alt: 'Proyash homepage showing community drive categories and a featured tree plantation event',
      width: 1435,
      height: 776,
    },
  },
];
